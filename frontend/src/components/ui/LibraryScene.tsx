import { useEffect, useRef, useState } from 'react'
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react'
import { readingStatus } from '@/components/contact/OpenStatus'
import { libraryAt } from '@/data/pictures'
import { clockAt, sceneAt } from '@/lib/islamabadTime'
import type { Scene } from '@/lib/islamabadTime'
import { Rise, useScrollStage } from '@/motion/Stage'
import { Button } from './Kit'
import { Photo } from './Photo'

const scenes = [['dawn', 'Dawn', Sunrise], ['day', 'Day', Sun], ['sunset', 'Sunset', Sunset], ['night', 'Night', Moon]] as const

/**
 * The Library under the sky that Islamabad has at this moment. Visitors can
 * also look at the other three. Words stay off the building, on the sky above
 * it and on the bar below.
 */
export default function LibraryScene({ title, text, to, button }: { title: string; text?: string; to: string; button: string }) {
  const root = useRef<HTMLElement>(null)
  useScrollStage(root)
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
  const status = readingStatus(now)
  return (
    <section className="library-scene" ref={root} data-scene={scene} aria-label={title}>
      <div className="scene-view">
        <div data-speed="-40">{layers.map((layer) => <div key={layer} className="scene-layer"><Photo picture={libraryAt(layer)} sizes="100vw" decorative /></div>)}</div>
        <div className="wrap"><Rise text={title} /></div>
        <div className="scene-times" role="group" aria-label="See the Library at another time of day">
          {scenes.map(([id, label, Icon]) => (
            <button key={id} type="button" aria-label={label} title={label} aria-pressed={scene === id} onClick={() => setChosen(id === sceneAt(now) ? undefined : id)}><Icon size={22} aria-hidden="true" /></button>
          ))}
        </div>
      </div>
      <div className="scene-bar">
        <div className="wrap">
          <p><strong data-open={status.open}>{status.text}</strong><span>It is {clockAt(now)} in Islamabad.</span></p>
          <p>{text ?? <>Monday to Saturday, 8 AM to 9 PM.<br />Constitution Avenue, G-5/3, Islamabad.</>}</p>
          <Button to={to} look="gold">{button}</Button>
        </div>
      </div>
    </section>
  )
}
