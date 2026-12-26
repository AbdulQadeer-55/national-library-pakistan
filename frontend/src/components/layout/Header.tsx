import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Search,
  ArrowRight,
} from 'lucide-react'
import { navigation } from '@/data/navigation'
import { searchPages } from '@/data/search'
import { cultures, culturePath } from '@/data/cultures'

const searchShortcuts = [
  ['Reader services', '/administration/reader-services'],
  ['Opening hours & directions', '/contact'],
  ['Forms & downloads', '/downloads'],
  ['Events calendar', '/calendar'],
] as const

const urduNames = new Map(
  cultures.map((culture) => [culturePath(culture.slug), culture]),
)
const canHover = () =>
  window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1181px)').matches

export default function Header() {
  const [active, setActive] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const header = useRef<HTMLElement>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  const searchTrigger = useRef<HTMLButtonElement>(null)
  const mobileTrigger = useRef<HTMLButtonElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const location = useLocation()
  // Menus open on hover as well as on click. A click straight after a hover
  // keeps the menu open instead of closing it again.
  const hovered = useRef(false)
  const closing = useRef(0)
  useEffect(() => () => window.clearTimeout(closing.current), [])
  function hoverOpen(index: number) {
    if (!canHover()) return
    window.clearTimeout(closing.current)
    if (active !== index) {
      hovered.current = true
      setActive(index)
      setSearchOpen(false)
    }
  }
  function hoverClose() {
    if (!canHover()) return
    window.clearTimeout(closing.current)
    closing.current = window.setTimeout(() => {
      if (hovered.current) setActive(null)
    }, 220)
  }
  // Font loading and narrow layouts can change the header height. Keep overlays
  // within the remaining viewport without measuring on every scroll frame.
  useEffect(() => {
    const node = header.current
    if (!node) return
    const setHeight = (height: number) => {
      const value = `${Math.ceil(height)}px`
      if (node.style.getPropertyValue('--header-height') !== value)
        node.style.setProperty('--header-height', value)
    }
    const update = () => setHeight(node.getBoundingClientRect().height)
    update()
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(([entry]) =>
            setHeight(
              entry.borderBoxSize?.[0]?.blockSize ??
                node.getBoundingClientRect().height,
            ),
          )
        : null
    observer?.observe(node)
    if (!observer) window.addEventListener('resize', update)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', update)
      node.style.removeProperty('--header-height')
    }
  }, [])
  function reset() {
    setActive(null)
    setMobile(false)
    setSearchOpen(false)
  }
  function closeMenu() {
    if (active !== null) triggers.current[active]?.focus()
    setActive(null)
  }
  useEffect(() => {
    setActive(null)
    setMobile(false)
    setSearchOpen(false)
  }, [location.pathname])
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) {
        setActive(null)
        setMobile(false)
        setSearchOpen(false)
      }
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [])
  useEffect(() => {
    if (searchOpen) searchInput.current?.focus()
  }, [searchOpen])
  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if (
        event.defaultPrevented || event.altKey || event.shiftKey ||
        !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k'
      ) return
      event.preventDefault()
      setActive(null)
      setMobile(false)
      setSearchOpen(true)
      searchInput.current?.focus()
    }
    document.addEventListener('keydown', openSearch)
    return () => document.removeEventListener('keydown', openSearch)
  }, [])
  const normalized = query.trim().toLowerCase()
  const results = searchPages(query)
  const currentGroup = navigation.findIndex((group) =>
    group.links.some(
      ([, path]) =>
        location.pathname === path || location.pathname.startsWith(path + '/'),
    ),
  )
  return (
    <header
      className="nav-shell"
      ref={header}
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          reset()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          if (active !== null) closeMenu()
          else if (searchOpen) {
            setSearchOpen(false)
            searchTrigger.current?.focus()
          } else if (mobile) {
            setMobile(false)
            mobileTrigger.current?.focus()
          }
        }
      }}
    >
      <a
        href="#main-content"
        className="nav-skip"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>
      <div className="nav-bar">
        <Link to="/" className="nav-brand" onClick={reset}>
          <img
            src={import.meta.env.BASE_URL + 'images/optimized/nlp-logo.webp'}
            alt=""
            width="46"
            height="46"
          />
          <span>
            <strong>National Library of Pakistan</strong>
            <small lang="ur" dir="rtl">قومی کتب خانہ پاکستان</small>
          </span>
        </Link>
        <nav
          className={'nav-menu' + (mobile ? ' is-open' : '')}
          id="site-nav"
          aria-label="Main navigation"
        >
          {navigation.map((group, i) => (
            <div
              className="nav-group"
              key={group.title}
              onPointerEnter={() => hoverOpen(i)}
              onPointerLeave={hoverClose}
            >
              <button
                type="button"
                ref={(el) => {
                  triggers.current[i] = el
                }}
                className={
                  'nav-trigger' + (currentGroup === i ? ' is-current' : '')
                }
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    hovered.current = false
                    setActive(i)
                    requestAnimationFrame(() =>
                      document
                        .querySelector<HTMLAnchorElement>('#nav-panel-' + i + ' a')
                        ?.focus(),
                    )
                  }
                }}
                aria-expanded={active === i}
                aria-controls={'nav-panel-' + i}
                onClick={() => {
                  setActive(active === i && !hovered.current ? null : i)
                  hovered.current = false
                  setSearchOpen(false)
                }}
              >
                {group.title}
              </button>
              <div
                className="nav-panel"
                id={'nav-panel-' + i}
                data-open={active === i}
                inert={active !== i}
              >
                <div className="nav-card" data-columns={group.columns.length}>
                  {group.columns.map((column) => (
                    <section key={column.heading}>
                      <h2>{column.heading}</h2>
                      <ol>
                        {column.links.map(([label, path], index) => {
                          const culture = urduNames.get(path)
                          return (
                            <li key={path}>
                              <Link
                                to={path}
                                aria-current={
                                  location.pathname === path ? 'page' : undefined
                                }
                                onClick={reset}
                              >
                                <i aria-hidden="true">
                                  {String(index + 1).padStart(2, '0')}
                                </i>
                                <span className="nav-label">{label}</span>
                                {culture && (
                                  <span className="nav-urdu" lang="ur" dir="rtl" aria-hidden="true">
                                    {culture.urdu}
                                    <b style={{ background: culture.theme.bg }} />
                                  </span>
                                )}
                              </Link>
                            </li>
                          )
                        })}
                      </ol>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            ref={searchTrigger}
            type="button"
            className="nav-search-button"
            aria-label="Search"
            aria-expanded={searchOpen}
            aria-controls="site-search"
            aria-keyshortcuts="Control+K Meta+K"
            onClick={() => {
              setSearchOpen(!searchOpen)
              setActive(null)
              setMobile(false)
            }}
          >
            <Search size={19} aria-hidden="true" />
          </button>
          <Link to="/catalogue" onClick={reset} className="nav-cta">
            <span>Catalogue</span>
            <i aria-hidden="true"><ArrowRight size={18} /></i>
          </Link>
          <button
            className="nav-toggle"
            type="button"
            ref={mobileTrigger}
            aria-expanded={mobile}
            aria-controls="site-nav"
            onClick={() => {
              setMobile(!mobile)
              setActive(null)
              setSearchOpen(false)
            }}
          >
            {mobile ? 'Close' : 'Menu'}
          </button>
        </div>
        <div className="nav-search" id="site-search" hidden={!searchOpen}>
          <div className="nav-search-label">
            <label htmlFor="site-query">Find a page or service</label>
            <kbd aria-hidden="true">Ctrl / ⌘ + K</kbd>
          </div>
          <div className="nav-search-field">
            <Search aria-hidden="true" size={24} />
            <input
              ref={searchInput}
              id="site-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ISBN, opening hours, ajrak…"
            />
          </div>
          <p aria-live="polite">
            {normalized
              ? `${results.length} matching pages`
              : 'Search the website or explore the book catalogue.'}
          </p>
          {normalized && results.length === 0 && (
            <p>
              Try a service name such as ISBN, opening hours or manuscripts.
            </p>
          )}
          <div className="nav-search-results">
            {(normalized ? results : searchShortcuts).map(([label, path]) => (
              <Link key={path} to={path} onClick={reset}>
                {label}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
