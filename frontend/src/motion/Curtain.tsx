import { useEffect, useRef, useState } from 'react'
import type { Location } from 'react-router-dom'
import KhatamEmblem from '@/components/heritage/KhatamEmblem'
import { useMotionPreferences } from './preferences'

const COVER = 420
const HOLD = 260
type Phase = 'idle' | 'cover' | 'reveal'

/**
 * Holds the outgoing page on screen while a curtain rises, then swaps to the
 * new location beneath it. Visitors who reduce motion get an instant swap.
 */
export function useCurtain(location: Location) {
  const { reduced } = useMotionPreferences()
  const [shown, setShown] = useState(location)
  const [phase, setPhase] = useState<Phase>('idle')
  const latest = useRef(location)
  latest.current = location
  const instant = reduced || location.pathname === shown.pathname
  useEffect(() => {
    if (instant) {
      setShown(location)
      setPhase('idle')
      return
    }
    setPhase('cover')
    const swap = window.setTimeout(() => {
      setShown(latest.current)
      setPhase('reveal')
    }, COVER + HOLD)
    return () => window.clearTimeout(swap)
    // Only a change of page raises the curtain.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, reduced])
  useEffect(() => {
    if (phase !== 'reveal') return
    const done = window.setTimeout(() => setPhase('idle'), 700)
    return () => window.clearTimeout(done)
  }, [phase])
  return { shown: instant ? location : shown, phase }
}

export function Curtain({ phase }: { phase: Phase }) {
  if (phase === 'idle') return null
  return (
    <div className="curtain" data-phase={phase} aria-hidden="true">
      <div>
        <KhatamEmblem simple className="curtain-mark" />
        <p lang="ur" dir="rtl">قومی کتب خانہ پاکستان</p>
      </div>
    </div>
  )
}
