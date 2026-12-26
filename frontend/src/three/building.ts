import {
  BoxGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry, Group,
  HemisphereLight, IcosahedronGeometry, InstancedMesh, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path,
  PlaneGeometry, Shape, SpotLight, SRGBColorSpace,
} from 'three'
import type { BufferGeometry, Material } from 'three'
import { createStage } from './stage'
import type { StageOptions, View } from './stage'

/** Measured from the front elevation: 1 unit is 100 pixels of a 1,800-pixel drawing. */
const X = (pixels: number) => (pixels - 900) / 100
const Y = (pixels: number) => (548 - pixels) / 100
const windowPairs = [[188, 244], [443, 505], [541, 608], [825, 895], [921, 991], [1213, 1286], [1317, 1388], [1613, 1684]] as const
const DEPTH = 7
const arch = { x: X(894), rx: 5.84, ry: 1.83 }
const archTop = (x: number) => arch.ry * Math.sqrt(Math.max(0, 1 - ((x - arch.x) / arch.rx) ** 2))

export const buildingViews = {
  front: { position: [4.6, 3.3, 21.5], target: [0, 2.05, 0] },
  arch: { position: [-4.2, 1.15, 9.4], target: [0.6, 1.45, 2.4] },
  above: { position: [11, 12.5, 16], target: [0, 1, 0] },
} satisfies Record<string, View>
export type BuildingView = keyof typeof buildingViews

function lettering(lines: readonly string[], font: string, width: number, height: number, align: CanvasTextAlign, ratio = 0.62) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = Math.round((1024 * height) / width)
  const pen = canvas.getContext('2d')!
  const step = canvas.height / lines.length
  pen.fillStyle = '#10201a'
  pen.font = font.replace('SIZE', String(Math.round(step * ratio)))
  pen.textAlign = align
  pen.textBaseline = 'middle'
  const x = align === 'center' ? 512 : align === 'right' ? 1010 : 14
  lines.forEach((line, i) => pen.fillText(line, x, step * (i + 0.5), 996))
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture, transparent: true }))
}

export async function createBuilding(host: HTMLElement, options: StageOptions) {
  const stage = createStage(host, options, buildingViews.front)
  const { scene, controls } = stage
  controls.minAzimuthAngle = -1.25
  controls.maxAzimuthAngle = 1.25
  controls.minPolarAngle = 0.75
  controls.maxPolarAngle = 1.52

  const marble = new MeshStandardMaterial({ color: '#fbfaf5', roughness: 0.7 })
  const shade = new MeshStandardMaterial({ color: '#e3e2da', roughness: 0.85 })
  const glass = new MeshStandardMaterial({ color: '#1c2b27', roughness: 0.18, metalness: 0.35, emissive: '#ffb937', emissiveIntensity: 0 })
  const frameMaterial = new MeshStandardMaterial({ color: '#3b2a1b', roughness: 0.6 })
  const lawn = new MeshStandardMaterial({ color: '#3f8a4b', roughness: 1 })
  const paving = new MeshStandardMaterial({ color: '#dfddd3', roughness: 0.95 })
  const leaf = new MeshStandardMaterial({ color: '#2f7a3f', roughness: 0.9, flatShading: true })
  const bark = new MeshStandardMaterial({ color: '#6b4a2f', roughness: 1 })

  const building = new Group()
  const add = (geometry: BufferGeometry, material: Material, x: number, y: number, z: number, parent = building) => {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, material: Material) =>
    add(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0), material, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
  const rectangle = (x0: number, x1: number, y0: number, y1: number) => {
    const path = new Path()
    path.moveTo(x0, y0).lineTo(x1, y0).lineTo(x1, y1).lineTo(x0, y1).closePath()
    return path
  }
  const front = DEPTH / 2

  // Ground and first floors: one white wall, opened by the arch and the windows.
  const wall = new Shape()
  wall.moveTo(X(228), 0).lineTo(arch.x - arch.rx, 0)
  wall.absellipse(arch.x, 0, arch.rx, arch.ry, Math.PI, 0, true, 0)
  wall.lineTo(X(1618), 0).lineTo(X(1618), 3.5).lineTo(X(228), 3.5).closePath()
  const inner = windowPairs.slice(1, -1)
  for (const [a, b] of inner) wall.holes.push(rectangle(X(a - 5), X(b - 10), Y(305), Y(235)))
  add(new ExtrudeGeometry(wall, { depth: 0.55, bevelEnabled: false, curveSegments: 64 }), marble, 0, 0, front - 0.55)
  box(X(228), X(1618), 0, 3.5, -front, front - 1.7, shade)
  box(X(130), X(228), Y(306), 3.5, -front, front, marble)
  box(X(1618), X(1716), Y(306), 3.5, -front, front, marble)
  for (const x of [[130, 164], [1682, 1716]] as const)
    for (const z of [front - 0.35, 0.6, -2]) box(X(x[0]), X(x[1]), 0, Y(306), z - 0.35, z, marble)
  for (const [a, b] of [windowPairs[0], windowPairs[7]] as const) box(X(a - 8), X(b - 14), Y(305), Y(235), front, front + 0.02, glass)
  for (const [a, b] of inner) {
    box(X(a - 5), X(b - 10), Y(305), Y(235), front - 0.62, front - 0.5, glass)
    box((X(a - 5) + X(b - 10)) / 2 - 0.015, (X(a - 5) + X(b - 10)) / 2 + 0.015, Y(305), Y(235), front - 0.5, front - 0.46, frameMaterial)
  }

  // Behind the arch, white fins stand between tall windows.
  const bays = 13
  for (let i = 0; i < bays; i += 1) {
    const x = arch.x - arch.rx + ((i + 0.5) * arch.rx * 2) / bays
    const height = archTop(x) - 0.03
    if (height < 0.25) continue
    box(x - 0.2, x + 0.2, 0.05, height, front - 1.62, front - 1.52, glass)
    box(x - 0.012, x + 0.012, 0.05, height, front - 1.52, front - 1.48, frameMaterial)
    for (let y = 0.4; y < height; y += 0.38) box(x - 0.2, x + 0.2, y, y + 0.02, front - 1.52, front - 1.48, frameMaterial)
  }
  for (let i = 1; i < bays; i += 1) {
    const x = arch.x - arch.rx + (i * arch.rx * 2) / bays
    const height = archTop(x) + 0.05
    const fin = new Shape()
    fin.moveTo(-0.24, 0).lineTo(0.24, 0).lineTo(0.07, 0.95).lineTo(-0.07, 0.95).closePath()
    const mesh = add(new ExtrudeGeometry(fin, { depth: height, bevelEnabled: false }), marble, x, 0, front - 1.55)
    mesh.rotation.x = -Math.PI / 2
    mesh.scale.y = -1
    ;(mesh.material as MeshStandardMaterial).side = DoubleSide
  }
  box(arch.x - arch.rx, arch.x + arch.rx, 0, 0.05, front - 1.6, front, paving)

  // The deep canopy. Its fascia rises and is scooped out above each window pair.
  box(X(22), X(1784), 3.5, 3.78, -front - 0.4, front, marble)
  const fascia = new Shape()
  fascia.moveTo(X(22), 3.5)
  for (const [a, b] of windowPairs) {
    const x = (X(a) + X(b)) / 2
    fascia.lineTo(x - 0.58, 3.5).lineTo(x - 0.58, 3.4).lineTo(x - 0.44, 3.4)
    fascia.absarc(x, 3.4, 0.44, Math.PI, 0, true)
    fascia.lineTo(x + 0.58, 3.4).lineTo(x + 0.58, 3.5)
  }
  fascia.lineTo(X(1784), 3.5).lineTo(X(1784), 3.78)
  for (const [a, b] of [...windowPairs].reverse()) {
    const x = (X(a) + X(b)) / 2
    fascia.lineTo(x + 0.58, 3.78).lineTo(x + 0.58, 3.95).lineTo(x - 0.58, 3.95).lineTo(x - 0.58, 3.78)
  }
  fascia.lineTo(X(22), 3.78).closePath()
  add(new ExtrudeGeometry(fascia, { depth: 1.35, bevelEnabled: false, curveSegments: 20 }), marble, 0, 0, front)
  for (let x = X(70); x < X(1760); x += 0.62)
    if (!windowPairs.some(([a, b]) => Math.abs(x - (X(a) + X(b)) / 2) < 0.62)) box(x - 0.045, x + 0.045, 3.32, 3.5, front, front + 1.28, marble)

  // Second floor, set above the canopy.
  const top = new Shape()
  top.moveTo(X(152), 3.8).lineTo(X(1724), 3.8).lineTo(X(1724), 4.78).lineTo(X(152), 4.78).closePath()
  for (const [a, b] of windowPairs) top.holes.push(rectangle(X(a), X(b), Y(166), Y(114)))
  add(new ExtrudeGeometry(top, { depth: 0.5, bevelEnabled: false }), marble, 0, 0, front - 0.7)
  box(X(152), X(1724), 3.8, 4.7, -front, front - 1.1, shade)
  for (const [a, b] of windowPairs) box(X(a), X(b), Y(166), Y(114), front - 0.78, front - 0.66, glass)
  for (const px of [440, 505, 822, 895, 1212, 1288, 1392, 245, 1614]) box(X(px) - 0.06, X(px) + 0.06, 3.8, 4.82, front - 0.2, front - 0.02, marble)

  await Promise.allSettled([document.fonts.load('700 40px "Noto Nastaliq Urdu Variable"', 'نیشنل')])
  const title = lettering(['NATIONAL LIBRARY OF PAKISTAN'], '700 SIZEpx Georgia, "Times New Roman", serif', 6.2, 0.42, 'center')
  title.position.set(X(930), Y(336), front + 0.012)
  const urdu = lettering(['نیشنل لائبریری', 'آف پاکستان'], '700 SIZEpx "Noto Nastaliq Urdu Variable", serif', 2.3, 1.35, 'right', 0.36)
  urdu.position.set(X(1462), Y(345), front + 0.012)
  building.add(title, urdu)

  // Steps, lawn, hedge and trees.
  for (let i = 0; i < 4; i += 1) box(X(228) - i * 0.12, X(1618) + i * 0.12, -0.08 * (i + 1), -0.08 * i, -front, front + 0.35 * (i + 1), paving)
  building.position.y = 0.32
  scene.add(building)
  const ground = add(new CircleGeometry(17, 96), lawn, 0, 0, 0, scene as unknown as Group)
  ground.rotation.x = -Math.PI / 2
  const path = add(new PlaneGeometry(18.4, 3.4), paving, 0, 0.012, front + 2.5, scene as unknown as Group)
  path.rotation.x = -Math.PI / 2
  const approach = add(new PlaneGeometry(3.4, 9), paving, arch.x, 0.011, front + 8, scene as unknown as Group)
  approach.rotation.x = -Math.PI / 2

  const place = new Matrix4()
  const hedge = new InstancedMesh(new BoxGeometry(0.5, 0.34, 0.42), leaf, 60)
  let count = 0
  for (let x = -9; x <= 9; x += 0.52) {
    if (Math.abs(x - arch.x) < 1.9) continue
    hedge.setMatrixAt(count, place.makeTranslation(x, 0.17, front + 4.5))
    count += 1
  }
  hedge.count = count
  hedge.castShadow = true
  scene.add(hedge)
  const crowns = new InstancedMesh(new IcosahedronGeometry(1, 1), leaf, 90)
  const trunks = new InstancedMesh(new CylinderGeometry(0.09, 0.14, 1.5, 7), bark, 30)
  const spots = [[-11, 5], [-12.4, 1], [-11.4, -3.4], [11.2, 5.2], [12.6, 1.4], [11.6, -3], [-8, -7.6], [-3, -8.8], [3, -9], [8.4, -7.6], [-9.4, 9.6], [9.6, 9.8], [-13.6, 6.8], [13.8, 7]] as const
  spots.forEach(([x, z], i) => {
    const size = 0.85 + ((i * 37) % 10) / 22
    trunks.setMatrixAt(i, place.makeTranslation(x, 0.75, z))
    for (let k = 0; k < 4; k += 1) {
      const turn = k * 2.1 + i
      place.makeScale(size * (1 - k * 0.12), size * (0.95 - k * 0.1), size * (1 - k * 0.12))
      place.setPosition(x + Math.cos(turn) * 0.42 * (k ? 1 : 0), 1.75 + k * 0.34, z + Math.sin(turn) * 0.42 * (k ? 1 : 0))
      crowns.setMatrixAt(i * 4 + k, place)
    }
  })
  trunks.count = spots.length
  crowns.count = spots.length * 4
  crowns.castShadow = trunks.castShadow = true
  scene.add(crowns, trunks)

  const sky = new HemisphereLight('#ffffff', '#c3d3bd', 1.5)
  const sun = new DirectionalLight('#ffedc9', 3.6)
  sun.position.set(-8, 9.5, 15)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.03
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 14, bottom: -10, far: 45 })
  const wash = [-5, 0, 5].map((x) => {
    const lamp = new SpotLight('#ffd58a', 0, 16, 0.75, 0.9, 1.2)
    lamp.position.set(x, 0.4, front + 5.5)
    lamp.target.position.set(x, 3.2, front)
    scene.add(lamp, lamp.target)
    return lamp
  })
  scene.add(sky, sun)

  const dayColour = { sky: new Color('#ffffff'), ground: new Color('#c3d3bd'), sun: new Color('#ffedc9') }
  const nightColour = { sky: new Color('#3d7a66'), ground: new Color('#0a2b20'), sun: new Color('#9fd3c0') }
  let night = 0
  let goal = 0
  const apply = () => {
    sky.color.lerpColors(dayColour.sky, nightColour.sky, night)
    sky.groundColor.lerpColors(dayColour.ground, nightColour.ground, night)
    sun.color.lerpColors(dayColour.sun, nightColour.sun, night)
    sky.intensity = MathUtils.lerp(1.5, 0.8, night)
    sun.intensity = MathUtils.lerp(3, 0.55, night)
    glass.emissiveIntensity = night * 2.3
    for (const lamp of wash) lamp.intensity = night * 46
  }
  apply()
  stage.onFrame((time, delta) => {
    if (Math.abs(goal - night) > 0.002) {
      night = options.still ? goal : MathUtils.damp(night, goal, 3.2, delta)
      apply()
    }
    if (!options.still && !stage.isTouched()) building.parent!.rotation.y = Math.sin(time * 0.22) * 0.16
  })
  return {
    dispose: stage.dispose,
    show: (view: BuildingView) => stage.fly(buildingViews[view]),
    setNight(on: boolean) {
      goal = on ? 1 : 0
      stage.wake()
    },
  }
}
