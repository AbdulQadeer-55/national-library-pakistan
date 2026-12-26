import { Children, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useMotionPreferences } from '@/motion/preferences'

/** A row that scrolls by touch, wheel, keyboard or its two buttons. */
export default function Carousel({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  const track = useRef<HTMLUListElement>(null)
  const { reduced } = useMotionPreferences()
  const [edge, setEdge] = useState({ start: true, end: false, progress: 0 })
  useEffect(() => {
    const node = track.current
    if (!node) return
    let frame = 0
    const read = () => {
      frame = 0
      const room = node.scrollWidth - node.clientWidth
      setEdge({ start: node.scrollLeft < 8, end: node.scrollLeft > room - 8, progress: room > 0 ? node.scrollLeft / room : 1 })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(read) }
    read()
    node.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      node.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  function move(direction: number) {
    const node = track.current
    const card = node?.firstElementChild as HTMLElement | null
    if (node && card) node.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: reduced ? 'auto' : 'smooth' })
  }
  return (
    <div className={`carousel ${className}`} role="group" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} tabIndex={0} aria-label={label}>{Children.map(children, (child) => <li>{child}</li>)}</ul>
      <div className="carousel-bar wrap">
        <span className="carousel-progress" aria-hidden="true"><i style={{ transform: `scaleX(${0.12 + edge.progress * 0.88})` }} /></span>
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label={`Previous, ${label}`}><ArrowLeft size={22} aria-hidden="true" /></button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label={`Next, ${label}`}><ArrowRight size={22} aria-hidden="true" /></button>
      </div>
    </div>
  )
}
