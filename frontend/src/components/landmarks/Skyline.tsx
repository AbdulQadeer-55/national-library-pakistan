import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Pause, Play } from 'lucide-react'
import SceneTimes from '@/components/ui/SceneTimes'
import { landmarks, library, nightUrl } from '@/data/landmarks'
import { useScene } from '@/lib/useScene'
import { useMotionPreferences } from '@/motion/preferences'
import LandmarkArt from './LandmarkArt'

const stars = Array.from({ length: 24 }, (_, i) => ({ left: `${(i * 37) % 100}%`, top: `${(i * 19) % 31}%`, animationDelay: `${(i % 7) * 0.4}s` }))
const wave = (y: number, height: number) => `M0 ${y}` + `q30 ${-height} 60 0t60 0`.repeat(24)

/** The country under the present sky of Islamabad, from the coast to the Karakoram, along the Indus. */
export default function Skyline({ children }: { children: ReactNode }) {
  const { reduced } = useMotionPreferences()
  const { scene, layers, choose } = useScene()
  const [still, setStill] = useState(false)
  const [visible, setVisible] = useState(true)
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  // On narrow screens the row scrolls, so begin with the Library in the middle.
  const row = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const middle = row.current?.querySelector<HTMLElement>('[data-library="true"]')
    if (row.current && middle) row.current.scrollLeft = middle.offsetLeft - (row.current.clientWidth - middle.offsetWidth) / 2
  }, [])
  // Distant layers lean a little towards the pointer.
  function lean(event: PointerEvent<HTMLElement>) {
    if (!reduced && event.pointerType === 'mouse')
      event.currentTarget.style.setProperty('--lean', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
  }
  return (
    <section className="skyline" ref={root} data-scene={scene} data-still={still || !visible} onPointerMove={lean} aria-labelledby="hero-title">
      <div className="skyline-scenery" aria-hidden="true">
        {layers.map((layer) => <div key={layer} className="skyline-sky" data-sky={layer} />)}
        {stars.map((star, i) => <i key={i} className="skyline-star" style={star} />)}
        <div className="skyline-sun" />
        <div className="skyline-moon" />
        {[0, 1, 2].map((i) => <svg key={i} className="skyline-cloud" viewBox="0 0 160 60"><path d="M20 56a18 18 0 0 1 4-35 28 28 0 0 1 52-8 22 22 0 0 1 36 10 17 17 0 0 1 28 33z" /></svg>)}
        <svg className="skyline-hills" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <path d="M0 330C120 320 200 300 320 270C420 250 470 230 560 220L640 180L700 210L790 130L850 170L930 80L985 135L1060 40L1120 110L1190 20L1270 95L1340 50L1440 130V400H0Z" className="hill-far" />
          <path d="M1060 40L1026 86L1052 76L1072 96L1092 74ZM1190 20L1150 76L1180 62L1206 86L1232 58ZM930 80L902 112L930 104L956 108ZM1340 50L1312 72L1340 68L1372 82Z" className="hill-snow" />
          <path d="M0 360C200 340 360 330 520 290C700 250 820 270 980 210C1120 170 1280 210 1440 180V400H0Z" className="hill-mid" />
        </svg>
        <svg className="skyline-hills is-near" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0 110C180 60 300 130 480 90C700 50 860 120 1040 70C1200 40 1330 80 1440 50V200H0Z" className="hill-near" />
        </svg>
        {[0, 1].map((i) => <svg key={i} className="skyline-bird" viewBox="0 0 34 14"><path d="M2 2Q10 0 17 8Q24 0 32 2" /></svg>)}
      </div>
      <div className="wrap skyline-body">{children}</div>
      <ul className="skyline-marks" ref={row} aria-label="Landmarks of Pakistan">
        {landmarks.map((landmark, i) => (
          <li key={landmark.slug} data-library={landmark === library} style={{ ...landmark.style, '--i': Math.abs(i - 3) } as CSSProperties}>
            <Link to={landmark.path}>
              <LandmarkArt slug={landmark.slug} />
              {scene === 'night' && <img className="landmark is-night" src={nightUrl(landmark.slug)} alt="" width={300} height={260} draggable={false} />}
              <span className="mark-name"><b>{landmark.short}</b>{landmark === library ? 'Islamabad' : landmark.name}</span>
              {/* The card that rises over a chosen landmark repeats its name, so it is only for the eye. */}
              <span className="mark-card" aria-hidden="true">
                <i />
                <span lang="ur" dir="rtl">{landmark.urdu}</span>
                <b>{landmark.name}</b>
                <span><MapPin size={16} />{landmark.place}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="skyline-river" aria-hidden="true">
        <svg viewBox="0 0 2880 70" preserveAspectRatio="none"><path d={wave(18, 9) + wave(42, 8)} /></svg>
        <svg className="skyline-boat" viewBox="0 0 100 70"><path d="M50 4V48H14Z" fill="#fff" /><path d="M54 14V48H84Z" fill="#f0614f" /><path d="M4 52H96L82 68H18Z" fill="#7b4322" /><path d="M8 56H92" stroke="#f7b21a" strokeWidth="3" /></svg>
      </div>
      <SceneTimes label="See the skyline at another time of day" scene={scene} choose={choose} />
      {!reduced && (
        <button type="button" className="skyline-pause" onClick={() => setStill(!still)}>
          {still ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          <span>{still ? 'Play animation' : 'Pause animation'}</span>
        </button>
      )}
    </section>
  )
}
/** A woven edge made from the patterns of every region. */
export function Hem() {
  return <div className="hem" aria-hidden="true">{landmarks.map((landmark) => <i key={landmark.slug} style={landmark.style} />)}</div>
}
