import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

const query = '(prefers-reduced-motion: reduce)'
const storageKey = 'nlp-motion-preference'
const MotionContext = createContext({
  reduced: true,
  systemReduced: true,
  toggle: () => {},
})

export function MotionProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  const [disabled, setDisabled] = useState(() => {
    try {
      return (
        typeof window !== 'undefined' &&
        localStorage.getItem(storageKey) === 'reduced'
      )
    } catch {
      return false
    }
  })
  const reduced = systemReduced || disabled
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setSystemReduced(media.matches)
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey) setDisabled(event.newValue === 'reduced')
    }
    media.addEventListener('change', update)
    window.addEventListener('storage', sync)
    // The setting may have changed between the first render and this effect.
    update()
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('storage', sync)
    }
  }, [])
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full'
  }, [reduced])
  function toggle() {
    if (systemReduced) return
    const next = !disabled
    setDisabled(next)
    try {
      localStorage.setItem(storageKey, next ? 'reduced' : 'system')
    } catch {
      /* The in-session preference still works. */
    }
  }
  return (
    <MotionContext.Provider value={{ reduced, systemReduced, toggle }}>
      {children}
    </MotionContext.Provider>
  )
}

export const useMotionPreferences = () => useContext(MotionContext)

export function MotionToggle() {
  const { reduced, systemReduced, toggle } = useMotionPreferences()
  return (
    <button
      className="motion-toggle"
      type="button"
      aria-pressed={reduced}
      disabled={systemReduced}
      title={
        systemReduced
          ? 'Reduced motion follows your device settings.'
          : 'Save a reduced motion preference for this website.'
      }
      onClick={toggle}
    >
      <span className="motion-toggle-mark" aria-hidden="true">
        <i />
        <i />
      </span>
      {systemReduced ? 'Motion reduced by device' : 'Reduce motion'}
    </button>
  )
}
