import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useMotionPreferences } from '@/motion/preferences'

/** The pages where one action matters most, shown at the end of the bar. */
const actions: Record<string, readonly [string, string]> = {
  '/isbn': ['Forms', '/downloads'],
  '/legal-deposit': ['ISBN agency', '/isbn'],
  '/children-library': ['Hours', '/contact'],
  '/manuscripts': ['Rare books', '/rare-books'],
  '/rare-books': ['Manuscripts', '/manuscripts'],
}

/** A floating bar made from every band on the page that names a tab. */
export default function PageBar({ path }: { path: string }) {
  const { reduced } = useMotionPreferences()
  const [tabs, setTabs] = useState<readonly string[]>([])
  const [current, setCurrent] = useState('')
  const [away, setAway] = useState(true)
  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return
    let frame = 0
    const bands = () => [...main.querySelectorAll<HTMLElement>('[data-tab]')]
    const read = () => {
      frame = 0
      const found = bands()
      const names = found.map((band) => band.dataset.tab!)
      setTabs((previous) => (previous.join() === names.join() ? previous : names))
      const seen = found.filter((band) => band.getBoundingClientRect().top < innerHeight * 0.55).at(-1)
      setCurrent(seen?.dataset.tab ?? names[0] ?? '')
      const box = main.getBoundingClientRect()
      setAway(window.scrollY < innerHeight * 0.25 || box.bottom < innerHeight * 0.75)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(read) }
    schedule()
    const changes = new MutationObserver(schedule)
    changes.observe(main, { childList: true, subtree: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      changes.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [path])
  if (tabs.length < 2) return null
  const action = actions[path]
  function go(tab: string) {
    const target = document.querySelector<HTMLElement>(`#main-content [data-tab="${CSS.escape(tab)}"]`)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }
  return (
    <nav className="page-bar" aria-label="On this page" data-hidden={away} inert={away}>
      {tabs.map((tab) => <button key={tab} type="button" aria-current={current === tab ? 'true' : undefined} onClick={() => go(tab)}>{tab}</button>)}
      {action && <Link to={action[1]}><span>{action[0]}</span><i aria-hidden="true"><ArrowRight size={16} /></i></Link>}
    </nav>
  )
}
