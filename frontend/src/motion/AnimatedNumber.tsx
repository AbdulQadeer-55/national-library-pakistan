import { useEffect, useRef } from 'react'
import { useMotionPreferences } from './preferences'
import { quietDevice, readMotionTokens } from './tokens'

export default function AnimatedNumber({ value }: { value: string }) {
  const visual = useRef<HTMLSpanElement>(null)
  const { reduced } = useMotionPreferences()
  useEffect(() => {
    const node = visual.current
    if (!node) return
    node.textContent = value
    if (
      reduced ||
      quietDevice() ||
      !/^[\d,]+$/.test(value) ||
      !('IntersectionObserver' in window)
    )
      return
    const final = Number(value.replaceAll(',', ''))
    if (!Number.isSafeInteger(final) || final < 10) return
    let frame = 0
    const duration = Math.min(readMotionTokens().hero, 900)
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        const start = performance.now()
        const format = new Intl.NumberFormat('en-GB', {
          useGrouping: value.includes(','),
        })
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          node.textContent = format.format(
            Math.round(final * (1 - (1 - progress) ** 4)),
          )
          if (progress < 1) frame = requestAnimationFrame(tick)
          else node.textContent = value
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.7 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      node.textContent = value
    }
  }, [value, reduced])
  return (
    <span className="motion-number">
      <span className="sr-only">{value}</span>
      <span className="motion-number-reserve" aria-hidden="true">
        {value}
      </span>
      <span className="motion-number-visual" ref={visual} aria-hidden="true">
        {value}
      </span>
    </span>
  )
}
