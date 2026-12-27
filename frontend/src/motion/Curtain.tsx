import { useEffect, useRef, useState } from 'react'
import type { Location } from 'react-router-dom'
import PopUpBook from '@/components/ui/PopUpBook'
import { landmarkFor, landmarks, library } from '@/data/landmarks'
import { useMotionPreferences } from './preferences'

const COVER = 420
const HOLD = 420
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

/** The page being opened decides which landmark stands up from the book. */
export function Curtain({ phase, path }: { phase: Phase; path: string }) {
  if (phase === 'idle') return null
  const landmark = landmarkFor(path) ?? (path === '/' ? library : landmarks[[...path].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % landmarks.length])
  return (
    <div className="curtain" data-phase={phase} aria-hidden="true">
      <div><PopUpBook slug={landmark.slug} /><p>{landmark === library ? 'National Library of Pakistan' : landmark.place}</p></div>
    </div>
  )
}
