import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import type { BuildingView } from './building'
import Scene3D from './Scene3D'

const views: readonly [BuildingView, string][] = [['front', 'Front'], ['arch', 'Under the arch'], ['above', 'From above']]

/** The Library's building as a model to turn, enter and light up. */
export default function LibraryModel() {
  const [scene, setScene] = useState<Awaited<ReturnType<typeof import('./building').createBuilding>> | null>(null)
  const [view, setView] = useState<BuildingView>('front')
  const [night, setNight] = useState(false)
  return (
    <div className="model" data-night={night}>
      <Scene3D
        create={async (host, options) => (await import('./building')).createBuilding(host, options)}
        onReady={(made) => {
          setScene(made)
          made?.setNight(night)
        }}
        poster="library.webp"
        label="3D model of the National Library building"
        hint="Drag to turn the building"
      />
      {scene && (
        <div className="model-controls">
          <div role="group" aria-label="View">
            {views.map(([id, name]) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => { setView(id); scene.show(id) }}>{name}</button>
            ))}
          </div>
          <button type="button" aria-pressed={night} onClick={() => { setNight(!night); scene.setNight(!night) }}>
            {night ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />} {night ? 'Daylight' : 'Light the windows'}
          </button>
        </div>
      )}
    </div>
  )
}
