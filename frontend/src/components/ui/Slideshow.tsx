import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import type { Picture } from '@/data/pictures'
import { useMotionPreferences } from '@/motion/preferences'
import { Credit, Photo } from './Photo'

/** One large photograph with its companions as thumbnails underneath. */
export default function Slideshow({
  pictures,
  label,
  seconds = 6,
}: {
  pictures: readonly Picture[]
  label: string
  seconds?: number
}) {
  const { reduced } = useMotionPreferences()
  const root = useRef<HTMLElement>(null)
  const start = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const [seen, setSeen] = useState(() => new Set([0]))
  const [playing, setPlaying] = useState(true)
  const [visible, setVisible] = useState(false)
  const running = playing && visible && !reduced && pictures.length > 1

  function show(next: number) {
    const wrapped = (next + pictures.length) % pictures.length
    setIndex(wrapped)
    setSeen((previous) => new Set(previous).add(wrapped))
  }
  function choose(next: number) {
    setPlaying(false)
    show(next)
  }
  useEffect(() => {
    const node = root.current
    if (!node || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => show(index + 1), seconds * 1000)
    return () => window.clearTimeout(timer)
  })
  function keys(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') choose(index - 1)
    else if (event.key === 'ArrowRight') choose(index + 1)
    else return
    event.preventDefault()
  }
  function release(event: PointerEvent) {
    if (start.current === null) return
    const travel = event.clientX - start.current
    start.current = null
    if (Math.abs(travel) > 45) choose(index + (travel < 0 ? 1 : -1))
  }
  if (!pictures.length) return null
  const current = pictures[index]
  return (
    <section className="slideshow" aria-label={label} aria-roledescription="slideshow" ref={root} onKeyDown={keys}>
      <div className="slideshow-frame">
      <div
        className="slideshow-stage"
        onPointerDown={(event) => { start.current = event.clientX }}
        onPointerUp={release}
        onPointerCancel={() => { start.current = null }}
      >
        {pictures.map((picture, i) => (
          <div key={picture.id} data-active={i === index} aria-hidden={i !== index}>
            {seen.has(i) && <Photo picture={picture} sizes="(max-width: 1100px) 100vw, 1100px" />}
          </div>
        ))}
        {pictures.length > 1 && (
          <div className="slideshow-controls">
            {!reduced && (
              <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
              </button>
            )}
            <button type="button" onClick={() => choose(index - 1)} aria-label="Previous photograph"><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => choose(index + 1)} aria-label="Next photograph"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        )}
      </div>
      </div>
      <p className="slideshow-caption" aria-live={running ? 'off' : 'polite'}>
        <span>{current.caption}</span> <Credit picture={current} />
      </p>
      {pictures.length > 1 && (
        <ul className="slideshow-thumbs">
          {pictures.map((picture, i) => (
            <li key={picture.id}>
              <button type="button" aria-label={`Show photograph ${i + 1}: ${picture.caption}`} aria-current={i === index ? 'true' : undefined} onClick={() => choose(i)}>
                <img src={picture.thumb} alt="" loading="lazy" decoding="async" width={320} height={214} />
                <i data-running={running && i === index} style={{ animationDuration: `${seconds}s` }} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
