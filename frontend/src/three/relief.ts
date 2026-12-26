import {
  AdditiveBlending, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide, Float32BufferAttribute, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RingGeometry, ShaderMaterial, TubeGeometry, Vector3,
} from 'three'
import type { LibraryPlace } from '@/data/libraries'
import { createStage } from './stage'
import type { StageOptions, View } from './stage'

const bounds = { west: 60, east: 80.5, south: 22.8, north: 37.8 }
const middle = { lon: 70.2, lat: 30.2 }
const STRETCH = 0.866
const HEIGHT = 2.05
const toX = (lon: number) => (lon - middle.lon) * STRETCH
const toZ = (lat: number) => middle.lat - lat

// A soft pool of light over the land. It follows no border: the scene shows
// terrain, rivers and libraries, and deliberately draws no boundary.
const pools = [[62.6, 27.6, 3.1], [65.6, 28.6, 3.6], [67, 26, 2.9], [69.2, 26, 3], [70, 29.2, 3.4], [72.4, 31.6, 3.1], [71.4, 34, 3], [73.8, 34.6, 3.2], [75.8, 35.2, 3], [77.4, 34.2, 2.7], [75, 33, 2.6]] as const
const presence = (lon: number, lat: number) => {
  let sum = 0
  for (const [x, y, r] of pools) sum += Math.exp(-2.1 * (((lon - x) * STRETCH) ** 2 + (lat - y) ** 2) / (r * r))
  return Math.min(1, Math.max(0, (sum - 0.16) / 0.42))
}
const metres = (value: number) => (value < 8 ? 0 : ((value - 8) / 247) ** 2 * 8000)
const ramp = ([[0, '#12804f'], [250, '#1b9259'], [900, '#5c9a4c'], [1900, '#d9a83a'], [3300, '#f6d98d'], [4700, '#ffffff'], [8000, '#ffffff']] as const).map(([h, c]) => [h, new Color(c)] as const)
const sea = new Color('#0a4650')
function tint(height: number, colour: Color) {
  if (height <= 0) return colour.copy(sea)
  const i = Math.max(1, ramp.findIndex(([h]) => h >= height))
  const [h0, c0] = ramp[i - 1]
  const [h1, c1] = ramp[i]
  return colour.lerpColors(c0, c1, (height - h0) / (h1 - h0))
}

async function readHeights(url: string) {
  const image = new Image()
  image.src = url
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = image.width
  canvas.height = image.height
  const pen = canvas.getContext('2d', { willReadFrequently: true })!
  pen.drawImage(image, 0, 0)
  const { data, width, height } = pen.getImageData(0, 0, image.width, image.height)
  return (lon: number, lat: number) => {
    const u = Math.min(width - 1.001, Math.max(0, ((lon - bounds.west) / (bounds.east - bounds.west)) * (width - 1)))
    const v = Math.min(height - 1.001, Math.max(0, ((bounds.north - lat) / (bounds.north - bounds.south)) * (height - 1)))
    const x = Math.floor(u), y = Math.floor(v)
    const at = (i: number, j: number) => data[(j * width + i) * 4]
    const top = at(x, y) * (1 - (u - x)) + at(x + 1, y) * (u - x)
    const bottom = at(x, y + 1) * (1 - (u - x)) + at(x + 1, y + 1) * (u - x)
    return metres(top * (1 - (v - y)) + bottom * (v - y))
  }
}

export async function createRelief(host: HTMLElement, options: StageOptions, places: readonly LibraryPlace[], base: string) {
  const [heightAt, rivers] = await Promise.all([
    readHeights(base + 'data/relief.png'),
    fetch(base + 'data/rivers.json').then((response) => response.json() as Promise<[number, number][][]>),
  ])
  const home: View = { position: [-1.5, 12.8, 11.9], target: [-0.75, 0, 0.35] }
  const stage = createStage(host, options, home, 40)
  const { scene, controls, camera } = stage
  controls.minAzimuthAngle = -0.7
  controls.maxAzimuthAngle = 0.7
  controls.minPolarAngle = 0.25
  controls.maxPolarAngle = 1.2
  const lift = (lon: number, lat: number) => (heightAt(lon, lat) / 8000) * HEIGHT
  const point = (lon: number, lat: number, up = 0) => new Vector3(toX(lon), lift(lon, lat) + up, toZ(lat))

  const columns = options.light ? 190 : 340
  const lines = options.light ? 160 : 290
  const land = new PlaneGeometry(1, 1, columns, lines)
  const position = land.attributes.position
  const colours: number[] = []
  const fades: number[] = []
  const colour = new Color()
  for (let i = 0; i < position.count; i += 1) {
    const lon = bounds.west + (position.getX(i) + 0.5) * (bounds.east - bounds.west)
    const lat = bounds.south + (position.getY(i) + 0.5) * (bounds.north - bounds.south)
    const height = heightAt(lon, lat)
    position.setXYZ(i, toX(lon), (height / 8000) * HEIGHT, toZ(lat))
    tint(height, colour).toArray(colours, i * 3)
    fades.push(presence(lon, lat))
  }
  land.setAttribute('color', new Float32BufferAttribute(colours, 3))
  land.setAttribute('fade', new Float32BufferAttribute(fades, 1))
  land.computeVertexNormals()
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, transparent: true, side: DoubleSide })
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float fade;\nvarying float vFade;\nvarying float vLift;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFade = fade;\nvLift = position.y;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vFade;\nvarying float vLift;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float band = vLift * 13.0;
        float edge = abs(fract(band - 0.5) - 0.5) / max(fwidth(band), 0.0001);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.97, 0.86), (1.0 - min(edge, 1.0)) * 0.34 * step(0.03, vLift));
        diffuseColor.a *= smoothstep(0.02, 0.75, vFade);`,
      )
  }
  scene.add(new Mesh(land, material))

  const flow = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader:
      'uniform float time; varying vec2 vUv; void main(){ float pulse = smoothstep(0.86, 1.0, fract(vUv.x * 3.0 - time * 0.16)); vec3 c = mix(vec3(0.62, 0.93, 0.84), vec3(1.0, 0.95, 0.72), pulse); gl_FragColor = vec4(c, 0.8 + pulse * 0.2); }',
  })
  for (const river of rivers) {
    const inside = river.filter(([lon, lat]) => presence(lon, lat) > 0.6)
    if (inside.length < 4) continue
    const curve = new CatmullRomCurve3(inside.map(([lon, lat]) => point(lon, lat, 0.07)))
    scene.add(new Mesh(new TubeGeometry(curve, inside.length * 5, 0.032, 6), flow))
  }

  const beacons = new Map<string, Group>()
  const glow = (strength: number, tone: string) =>
    new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
      uniforms: { tone: { value: new Color(tone) }, strength: { value: strength } },
      vertexShader: 'varying float v; void main(){ v = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 tone; uniform float strength; varying float v; void main(){ gl_FragColor = vec4(tone, pow(1.0 - v, 1.6) * strength); }',
    })
  for (const place of places) {
    const nation = place.id === 'islamabad'
    const beacon = new Group()
    beacon.position.copy(point(...place.at))
    const tall = nation ? 2.5 : 1.45
    const beam = new Mesh(new CylinderGeometry(0.012, nation ? 0.13 : 0.075, tall, 16, 1, true), glow(nation ? 0.95 : 0.75, nation ? '#ffc43d' : '#fff1c4'))
    beam.position.y = tall / 2
    const pin = new Mesh(new ConeGeometry(nation ? 0.17 : 0.11, nation ? 0.36 : 0.24, 4), new MeshStandardMaterial({ color: nation ? '#f7b21a' : '#ffffff', roughness: 0.35, emissive: nation ? '#a85f00' : '#4d6b57' }))
    pin.rotation.x = Math.PI
    pin.position.y = nation ? 0.36 : 0.26
    const ring = new Mesh(new RingGeometry(0.16, 0.2, 40), new MeshBasicMaterial({ color: nation ? '#ffc43d' : '#ffffff', transparent: true, depthWrite: false, side: DoubleSide }))
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 0.06
    beacon.add(beam, pin, ring)
    beacon.userData = { ring, pin, base: pin.position.y }
    scene.add(beacon)
    beacons.set(place.id, beacon)
  }
  scene.add(new HemisphereLight('#eafff2', '#0a3325', 1.15))
  const sun = new DirectionalLight('#fff0cf', 3.3)
  sun.position.set(-9, 7, -4)
  scene.add(sun)

  let selected = ''
  const labels = new Map(places.map((place) => [place.id, host.querySelector<HTMLElement>(`[data-place="${place.id}"]`)]))
  const spot = new Vector3()
  stage.onFrame((time) => {
    flow.uniforms.time.value = options.still ? 0 : time
    if (!options.still && !stage.isTouched() && !selected) scene.rotation.y = Math.sin(time * 0.18) * 0.09
    for (const [id, beacon] of beacons) {
      const { ring, pin, base: rest } = beacon.userData as { ring: Mesh; pin: Mesh; base: number }
      const beat = options.still ? 0.35 : (time * 0.55 + beacon.position.x) % 1
      ring.scale.setScalar(1 + beat * (id === selected ? 4.5 : 2.4))
      ;(ring.material as MeshBasicMaterial).opacity = 1 - beat
      if (!options.still) {
        pin.rotation.y = time * 1.1
        pin.position.y = rest + Math.sin(time * 2 + beacon.position.x) * 0.03
      }
      const label = labels.get(id)
      if (!label) continue
      beacon.getWorldPosition(spot)
      spot.y += id === 'islamabad' ? 0.2 : id === 'muzaffarabad' ? 0.75 : 0.44
      spot.project(camera)
      label.style.transform = `translate(${(((spot.x + 1) / 2) * host.clientWidth).toFixed(1)}px, ${(((1 - spot.y) / 2) * host.clientHeight).toFixed(1)}px)`
    }
  })
  return {
    dispose: stage.dispose,
    select(id: string) {
      selected = id
      scene.rotation.y = 0
      const beacon = beacons.get(id)
      if (!beacon) return stage.fly(home)
      const { x, y, z } = beacon.position
      stage.fly({ position: [x - 0.6, y + 5.4, z + 6.6], target: [x, y + 0.4, z] })
    },
  }
}
