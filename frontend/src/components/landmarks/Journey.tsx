import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import { regionLandmarks } from '@/data/landmarks'
import { regionPicture } from '@/data/pictures'
import { useMotionPreferences } from '@/motion/preferences'
import LandmarkArt from './LandmarkArt'

const wide = '(min-width: 901px) and (min-height: 560px)'
const last = regionLandmarks.length - 1

/**
 * Scrolling down carries the visitor sideways through every region. On small
 * screens, and with motion reduced, it is a row to swipe instead.
 */
export default function Journey() {
  const { reduced } = useMotionPreferences()
  const [large, setLarge] = useState(false)
  const [current, setCurrent] = useState(0)
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const travelling = large && !reduced
  useEffect(() => {
    const media = window.matchMedia(wide)
    const update = () => setLarge(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const node = root.current
    const row = track.current
    if (!node || !row) return
    let frame = 0
    const read = () => {
      frame = 0
      let place: number
      if (travelling) {
        const { top, height } = node.getBoundingClientRect()
        if (top > innerHeight || top + height < 0) return
        place = Math.min(1, Math.max(0, -top / (height - innerHeight))) * last
        row.style.transform = `translate3d(${-place * 100}vw, 0, 0)`
        for (const [i, item] of [...row.children].entries())
          (item as HTMLElement).style.setProperty('--away', (i - place).toFixed(3))
      } else place = row.scrollLeft / (row.scrollWidth / regionLandmarks.length)
      setCurrent(Math.round(place))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(read) }
    const target = travelling ? window : row
    read()
    target.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      target.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      row.style.removeProperty('transform')
    }
  }, [travelling])
  function go(index: number) {
    const node = root.current
    const row = track.current
    if (!node || !row) return
    const behavior = reduced ? 'auto' : 'smooth'
    if (travelling)
      window.scrollTo({ top: node.getBoundingClientRect().top + scrollY + (index / last) * (node.offsetHeight - innerHeight), behavior })
    else row.scrollTo({ left: (row.scrollWidth / regionLandmarks.length) * index, behavior })
  }
  return (
    <section className="journey" ref={root} data-travelling={travelling} aria-label="A journey through seven regions">
      <div className="journey-view">
        <ul className="journey-track" ref={track} tabIndex={travelling ? undefined : 0} aria-label="Regions of Pakistan">
          {regionLandmarks.map((landmark, i) => (
            <li key={landmark.slug} style={landmark.style}>
              <div className="journey-copy">
                <p lang="ur" dir="rtl">{landmark.urdu}</p>
                <h2>{landmark.name}</h2>
                <p>{landmark.text}</p>
                {/* Reaching a link with the keyboard brings its region into view. */}
                <Link to={landmark.path} className="button button-gold" onFocus={(event) => event.currentTarget.matches(':focus-visible') && go(i)}>
                  <span>Explore <span className="sr-only">{landmark.name}</span></span><i aria-hidden="true"><ArrowRight size={18} /></i>
                </Link>
              </div>
              <div className="journey-scene">
                <Photo picture={regionPicture(landmark.slug, 'landmark')} pattern={landmark.slug} sizes="(max-width: 900px) 90vw, 42vw" />
                <LandmarkArt slug={landmark.slug} />
              </div>
              <i className="journey-hem" aria-hidden="true" />
            </li>
          ))}
        </ul>
        <ol className="journey-stops" aria-label="Stops">
          {regionLandmarks.map((landmark, i) => (
            <li key={landmark.slug}>
              <button type="button" aria-label={landmark.name} aria-current={current === i ? 'true' : undefined} onClick={() => go(i)}><LandmarkArt slug={landmark.slug} /></button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
