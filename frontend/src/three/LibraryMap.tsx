import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { libraryPlaces } from '@/data/libraries'
import Scene3D from './Scene3D'

/** Pakistan's land in relief, with a light for each notable public library. */
export default function LibraryMap() {
  const [scene, setScene] = useState<Awaited<ReturnType<typeof import('./relief').createRelief>> | null>(null)
  const [selected, setSelected] = useState('')
  const place = libraryPlaces.find((item) => item.id === selected)
  function choose(id: string) {
    const next = id === selected ? '' : id
    setSelected(next)
    scene?.select(next)
  }
  return (
    <div className="library-map">
      <Scene3D
        className="library-map-scene"
        create={async (host, options) => (await import('./relief')).createRelief(host, options, libraryPlaces, import.meta.env.BASE_URL)}
        onReady={(made) => setScene(made)}
        poster="relief.webp"
        label="3D relief of Pakistan’s land with its libraries"
        hint="Drag to tilt the land"
      >
        <div className="map-labels" hidden={!scene}>
          {libraryPlaces.map((item) => (
            <div key={item.id} data-place={item.id}>
              <button type="button" tabIndex={-1} data-side={item.side} data-nation={item.id === 'islamabad'} aria-hidden="true" data-current={item.id === selected} onClick={() => choose(item.id)}>{item.city}</button>
            </div>
          ))}
        </div>
      </Scene3D>
      <div className="library-map-side">
        <ul aria-label="Cities">
          {libraryPlaces.map((item) => (
            <li key={item.id}><button type="button" aria-pressed={item.id === selected} onClick={() => choose(item.id)}>{item.city}</button></li>
          ))}
        </ul>
        <div aria-live="polite" className="library-map-card">
          {place ? (
            place.libraries.map((library) => (
              <article key={library.name}>
                <h3>{library.name}</h3>
                <p>{library.text}</p>
                <a href={library.source} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={15} aria-hidden="true" /></a>
              </article>
            ))
          ) : (
            <p>Choose a city to fly to its library.</p>
          )}
        </div>
      </div>
    </div>
  )
}
