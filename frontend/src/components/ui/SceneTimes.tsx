import { Moon, Sun, Sunrise, Sunset } from 'lucide-react'
import type { Scene } from '@/lib/islamabadTime'

const scenes = [['dawn', 'Dawn', Sunrise], ['day', 'Day', Sun], ['sunset', 'Sunset', Sunset], ['night', 'Night', Moon]] as const

/** Four buttons to see a place at another time of day. */
export default function SceneTimes({ label, scene, choose }: { label: string; scene: Scene; choose: (scene: Scene) => void }) {
  return (
    <div className="scene-times" role="group" aria-label={label}>
      {scenes.map(([id, name, Icon]) => (
        <button key={id} type="button" aria-label={name} title={name} aria-pressed={scene === id} onClick={() => choose(id)}><Icon size={22} aria-hidden="true" /></button>
      ))}
    </div>
  )
}
