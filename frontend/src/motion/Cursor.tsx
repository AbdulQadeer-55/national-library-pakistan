import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useMotionPreferences } from './preferences'

/**
 * A bead trails the pointer, stretches with speed and swells into a label over
 * anything with data-cursor. The real cursor is never hidden.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const { reduced } = useMotionPreferences()
  const { pathname } = useLocation()
  // The card under the pointer is gone after a page change.
  useEffect(() => {
    if (!ref.current) return
    ref.current.dataset.active = 'false'
    ref.current.style.removeProperty('--cursor-bg')
  }, [pathname])
  useEffect(() => {
    const node = ref.current
    if (!node || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const label = node.querySelector('span')!
    const blob = node.querySelector('i')!
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0
    let started = false
    const tick = () => {
      const dx = tx - x, dy = ty - y
      x += dx * 0.16
      y += dy * 0.16
      const speed = Math.min(Math.hypot(dx, dy) / 220, 0.55)
      const angle = Math.atan2(dy, dx)
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`
      blob.style.transform = `rotate(${angle}rad) scale(${1 + speed}, ${1 - speed * 0.6})`
      frame = Math.abs(dx) + Math.abs(dy) > 0.2 ? requestAnimationFrame(tick) : 0
    }
    const inspect = (target: EventTarget | null) => {
      const host = target instanceof Element ? target.closest<HTMLElement>('[data-cursor]') : null
      node.dataset.active = String(Boolean(host))
      if (!host) {
        node.style.removeProperty('--cursor-bg')
        return
      }
      label.textContent = host.dataset.cursor || ''
      const style = getComputedStyle(host)
      node.style.setProperty('--cursor-bg', style.getPropertyValue('--r-bg') || 'var(--gold)')
      node.style.setProperty('--cursor-ink', style.getPropertyValue('--r-ink') || 'var(--night)')
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      tx = event.clientX
      ty = event.clientY
      if (!started) {
        started = true
        x = tx
        y = ty
      }
      node.dataset.visible = 'true'
      inspect(event.target)
      if (!frame) frame = requestAnimationFrame(tick)
    }
    // The page moves beneath a still pointer, so look again at what is there.
    const scrolled = () => { if (started) inspect(document.elementFromPoint(tx, ty)) }
    window.addEventListener('scroll', scrolled, { passive: true })
    const leave = () => { node.dataset.visible = 'false' }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scrolled)
      document.documentElement.removeEventListener('pointerleave', leave)
      node.dataset.visible = 'false'
    }
  }, [reduced])
  return (
    <div className="site-cursor" ref={ref} aria-hidden="true">
      <i />
      <span />
    </div>
  )
}
