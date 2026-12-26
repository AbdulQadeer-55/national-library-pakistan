import {
  ACESFilmicToneMapping, Timer, PCFSoftShadowMap, PerspectiveCamera, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three'
import type { Material, Object3D, Texture } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export type View = { position: readonly [number, number, number]; target: readonly [number, number, number] }
export type StageOptions = { still: boolean; light: boolean }

/** Renderer, camera flights and a loop that rests whenever nothing is visible. */
export function createStage(host: HTMLElement, { still, light }: StageOptions, home: View, fov = 32) {
  const renderer = new WebGLRenderer({ antialias: !light, alpha: true, powerPreference: 'high-performance' })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12
  renderer.shadowMap.enabled = !light
  renderer.shadowMap.type = PCFSoftShadowMap
  renderer.setPixelRatio(Math.min(devicePixelRatio, light ? 1.25 : 2))
  renderer.domElement.setAttribute('aria-hidden', 'true')
  host.prepend(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(fov, 1, 0.1, 200)
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.enablePan = false
  controls.enableZoom = false
  // Vertical swipes keep scrolling the page.
  renderer.domElement.style.touchAction = 'pan-y'

  const goalPosition = new Vector3()
  const goalTarget = new Vector3()
  let flying = false
  let distance = 1
  const place = (view: View) => {
    goalTarget.set(...view.target)
    // Narrow screens stand further back so the subject still fits.
    goalPosition.set(...view.position).sub(goalTarget).multiplyScalar(distance).add(goalTarget)
  }
  let current = home
  const fly = (view: View, instant = still) => {
    current = view
    place(view)
    if (instant) {
      camera.position.copy(goalPosition)
      controls.target.copy(goalTarget)
      flying = false
    } else flying = true
    wake()
  }
  controls.addEventListener('start', () => { flying = false; touched = true })

  const updates: ((time: number, delta: number) => void)[] = []
  const clock = new Timer()
  let touched = false
  let visible = false
  let frame = 0
  let restAt = 0
  const tick = () => {
    frame = 0
    clock.update()
    const delta = Math.min(clock.getDelta(), 0.05)
    if (flying) {
      const ease = 1 - Math.pow(0.0012, delta)
      camera.position.lerp(goalPosition, ease)
      controls.target.lerp(goalTarget, ease)
      if (camera.position.distanceTo(goalPosition) < 0.02) flying = false
    }
    controls.update()
    for (const update of updates) update(clock.getElapsed(), delta)
    renderer.render(scene, camera)
    if (visible && !document.hidden && (!still || performance.now() < restAt)) frame = requestAnimationFrame(tick)
  }
  // With motion reduced, a short run after each interaction is enough.
  function wake() {
    restAt = performance.now() + 900
    if (!frame && visible) {
      clock.update()
      frame = requestAnimationFrame(tick)
    }
  }
  controls.addEventListener('change', wake)
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    distance = Math.max(1, 1.62 / camera.aspect)
    camera.updateProjectionMatrix()
    if (!touched) fly(current, true)
    wake()
  }
  const sizes = new ResizeObserver(resize)
  sizes.observe(host)
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake() })
  seen.observe(host)
  const shown = () => { if (!document.hidden) wake() }
  document.addEventListener('visibilitychange', shown)
  fly(home, true)

  return {
    scene, camera, controls, renderer, fly, wake,
    onFrame: (update: (time: number, delta: number) => void) => updates.push(update),
    isTouched: () => touched,
    dispose() {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      document.removeEventListener('visibilitychange', shown)
      controls.dispose()
      scene.traverse((object: Object3D) => {
        const mesh = object as Object3D & { geometry?: { dispose(): void }; material?: Material | Material[] }
        mesh.geometry?.dispose()
        for (const material of [mesh.material ?? []].flat()) {
          ;(material as Material & { map?: Texture | null }).map?.dispose()
          material.dispose()
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
