import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useMotionPreferences } from '@/motion/preferences'
import { quietDevice } from '@/motion/tokens'
import type { StageOptions } from './stage'

type Handle = { dispose(): void }

function canDraw() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

/**
 * Loads a Three.js scene when it is nearly on screen. Until then, and wherever
 * WebGL or bandwidth is missing, visitors see a still picture of the same scene.
 */
export default function Scene3D<T extends Handle>({
  create,
  onReady,
  poster,
  label,
  hint,
  className = '',
  children,
}: {
  create: (host: HTMLElement, options: StageOptions) => Promise<T>
  onReady: (scene: T | null) => void
  poster: string
  label: string
  hint?: string
  className?: string
  children?: ReactNode
}) {
  const host = useRef<HTMLDivElement>(null)
  const { reduced } = useMotionPreferences()
  const [near, setNear] = useState(false)
  const [state, setState] = useState<'poster' | 'loading' | 'live' | 'unavailable'>('poster')
  const make = useRef(create)
  const ready = useRef(onReady)
  make.current = create
  ready.current = onReady
  useEffect(() => {
    const node = host.current
    if (!node || !('IntersectionObserver' in window)) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '500px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const node = host.current
    if (!node || !near) return
    if (!canDraw()) {
      setState('unavailable')
      return
    }
    let scene: T | null = null
    let gone = false
    setState('loading')
    make.current(node, { still: reduced, light: quietDevice() })
      .then((made) => {
        if (gone) return made.dispose()
        scene = made
        ready.current(made)
        setState('live')
      })
      .catch(() => !gone && setState('unavailable'))
    return () => {
      gone = true
      scene?.dispose()
      ready.current(null)
    }
  }, [near, reduced])
  return (
    <div className={`scene ${className}`} data-state={state} ref={host} role="group" aria-label={label}>
      <img className="scene-poster" src={import.meta.env.BASE_URL + 'images/scenes/' + poster} alt="" loading="lazy" decoding="async" />
      {children}
      {state === 'poster' && !near && <button type="button" className="scene-load" onClick={() => setNear(true)}>Load the 3D view</button>}
      {hint && state === 'live' && <p className="scene-hint">{hint}</p>}
    </div>
  )
}
