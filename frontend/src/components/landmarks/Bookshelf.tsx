import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { landmarkFor, landmarks, library } from '@/data/landmarks'
import { useReveal } from '@/motion/Stage'
import LandmarkArt from './LandmarkArt'

const heights = [88, 96, 100, 92, 97, 90, 95, 99]

/** Every region as a book. Pointing at a spine, or pressing it, opens it. */
export default function Bookshelf() {
  const { pathname } = useLocation()
  const shelf = useReveal<HTMLElement>()
  const [open, setOpen] = useState(library.slug)
  useEffect(() => setOpen((landmarkFor(pathname) ?? library).slug), [pathname])
  // On narrow screens the shelf scrolls, so bring the open book to the middle.
  const row = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const centre = () => {
      const book = row.current?.querySelector<HTMLElement>('[data-open="true"]')
      if (row.current && book) row.current.scrollTo({ left: book.offsetLeft - (row.current.clientWidth - book.offsetWidth) / 2 })
    }
    centre()
    // Measure again once the book has finished opening.
    const timer = window.setTimeout(centre, 720)
    return () => window.clearTimeout(timer)
  }, [open])
  return (
    <section className="bookshelf" ref={shelf} aria-label="The regions of Pakistan as books">
      <ul className="wrap" ref={row}>
        {landmarks.map((landmark, i) => {
          const isOpen = open === landmark.slug
          return (
            <li
              key={landmark.slug}
              className="tome"
              data-open={isOpen}
              style={{ ...landmark.style, '--i': i, '--h': `${heights[i]}%` } as CSSProperties}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(landmark.slug)}
            >
              <button type="button" className="tome-spine" aria-expanded={isOpen} aria-controls={'tome-' + landmark.slug} onClick={() => setOpen(landmark.slug)}>
                <i aria-hidden="true" />
                <LandmarkArt slug={landmark.slug} lazy />
                <b>{landmark.name}</b>
                <i aria-hidden="true" />
              </button>
              <div className="tome-cover" id={'tome-' + landmark.slug} inert={!isOpen}>
                <div>
                  <strong>{landmark.place}</strong>
                  <p>{landmark.text}</p>
                  <Link to={landmark.path}>Open <span className="sr-only">{landmark.name}</span><ArrowRight size={18} aria-hidden="true" /></Link>
                </div>
                <LandmarkArt slug={landmark.slug} lazy />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="bookshelf-plank" />
    </section>
  )
}
