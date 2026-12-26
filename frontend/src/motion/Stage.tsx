import { createElement, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useMotionPreferences } from './preferences'
import { quietDevice } from './tokens'

/** Marks an element with `is-in` the first time it enters the viewport. */
export function useReveal<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      ;(node as HTMLElement).classList.add('is-in')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        node.classList.add('is-in')
        observer.disconnect()
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return ref
}

/** Words rise out of a mask, one after another. The text stays ordinary text. */
export function Rise({
  as = 'h2',
  text,
  id,
  className = '',
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p'
  text: string
  id?: string
  className?: string
}) {
  const ref = useReveal<HTMLElement>()
  return createElement(
    as,
    { ref, id, className: `rise ${className}` },
    text.split(' ').flatMap((word, index) => [
      index ? ' ' : '',
      <span className="rise-word" key={index}>
        <span style={{ transitionDelay: `${Math.min(index, 9) * 55}ms` }}>{word}</span>
      </span>,
    ]),
  )
}

/**
 * One scroll listener per section. Children with data-speed drift vertically,
 * and children with data-fill brighten in turn as the section is read.
 */
export function useScrollStage(root: RefObject<HTMLElement | null>) {
  const { reduced } = useMotionPreferences()
  useEffect(() => {
    const node = root.current
    if (!node || reduced || quietDevice()) return
    const drifting = [...node.querySelectorAll<HTMLElement>('[data-speed]')]
    const filling = [...node.querySelectorAll<HTMLElement>('[data-fill]')]
    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      if (rect.bottom < -200 || rect.top > innerHeight + 200) return
      const centre = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight
      for (const item of drifting)
        item.style.transform = `translate3d(0, ${(centre * Number(item.dataset.speed)).toFixed(1)}px, 0)`
      if (filling.length) {
        const progress = (innerHeight * 0.85 - rect.top) / (innerHeight * 0.35 + rect.height * 0.6)
        filling.forEach((item, index) => {
          const amount = progress * (filling.length + 3) - index
          item.style.opacity = String(Math.min(1, Math.max(0.22, amount)))
        })
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      drifting.forEach((item) => item.style.removeProperty('transform'))
      filling.forEach((item) => item.style.removeProperty('opacity'))
    }
  }, [root, reduced])
}
