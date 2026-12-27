import { useEffect, useState } from 'react'
import { sceneAt } from './islamabadTime'
import type { Scene } from './islamabadTime'

/** The present sky over Islamabad, unless the visitor looks at another one. */
export function useScene() {
  const [now, setNow] = useState(() => new Date())
  const [chosen, setChosen] = useState<Scene>()
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])
  const scene = chosen ?? sceneAt(now)
  // The previous sky stays underneath while the next one fades in.
  const [layers, setLayers] = useState<readonly Scene[]>([scene])
  if (layers[layers.length - 1] !== scene) setLayers([...layers.filter((layer) => layer !== scene), scene])
  return { now, scene, layers, choose: (next: Scene) => setChosen(next === sceneAt(now) ? undefined : next) }
}
