import { useRef } from 'react'
import { readingStatus } from '@/components/contact/OpenStatus'
import { libraryAt } from '@/data/pictures'
import { clockAt } from '@/lib/islamabadTime'
import { useScene } from '@/lib/useScene'
import { Rise, useScrollStage } from '@/motion/Stage'
import { Button } from './Kit'
import { Photo } from './Photo'
import SceneTimes from './SceneTimes'

/**
 * The Library under the sky that Islamabad has at this moment. Visitors can
 * also look at the other three. Words stay off the building, on the sky above
 * it and on the bar below.
 */
export default function LibraryScene({ title, text, to, button }: { title: string; text?: string; to: string; button: string }) {
  const root = useRef<HTMLElement>(null)
  useScrollStage(root)
  const { now, scene, layers, choose } = useScene()
  const status = readingStatus(now)
  return (
    <section className="library-scene" ref={root} data-scene={scene} aria-label={title}>
      <div className="scene-view">
        <div data-speed="-40">{layers.map((layer) => <div key={layer} className="scene-layer"><Photo picture={libraryAt(layer)} sizes="100vw" decorative /></div>)}</div>
        <div className="wrap"><Rise text={title} /></div>
        <SceneTimes label="See the Library at another time of day" scene={scene} choose={choose} />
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
