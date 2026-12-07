import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Search,
  X,
  ChevronDown,
  ArrowRight,
  BookOpen,
  Contact,
} from 'lucide-react'
import { navigation } from '@/data/navigation'
import { searchPages } from '@/data/search'

const searchShortcuts = [
  ['Reader services', '/administration/reader-services'],
  ['Opening hours & directions', '/contact'],
  ['Forms & downloads', '/downloads'],
  ['Events calendar', '/calendar'],
] as const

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
      className="kb-inspired-header"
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
        className="kb-skip"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>
      <div className="kb-head-inner">
        <div className="kb-utility">
          <span className="kb-government">
            Government of Pakistan · National Heritage &amp; Culture Division
          </span>
          <div className="kb-utility-links">
            <Link to="/catalogue" onClick={reset}>
              <BookOpen size={19} aria-hidden="true" />
              Catalogue
            </Link>
            <Link to="/contact" onClick={reset}>
              <Contact size={19} aria-hidden="true" />
              Contact
            </Link>
            <button
              ref={searchTrigger}
              type="button"
              aria-expanded={searchOpen}
              aria-controls="kb-search-panel"
              aria-keyshortcuts="Control+K Meta+K"
              onClick={() => {
                setSearchOpen(!searchOpen)
                setActive(null)
                setMobile(false)
              }}
            >
              <Search size={21} aria-hidden="true" />
              Search
            </button>
          </div>
        </div>
        <div className="kb-main-row">
          <Link to="/" className="kb-brand" onClick={reset}>
            <img
              src={import.meta.env.BASE_URL + 'images/optimized/nlp-logo.webp'}
              alt=""
              width="76"
              height="76"
            />
            <span>
              <strong>
                National Library
                <br />
                of Pakistan
              </strong>
              <small lang="ur" dir="rtl">
                قومی کتب خانہ پاکستان
              </small>
            </span>
          </Link>
          <button
            className="kb-mobile-toggle"
            type="button"
            ref={mobileTrigger}
            aria-expanded={mobile}
            aria-controls="kb-nav"
            onClick={() => {
              setMobile(!mobile)
              setActive(null)
              setSearchOpen(false)
            }}
          >
            <span className="menu-glyph" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>{mobile ? 'Close' : 'Menu'}</span>
          </button>
          <nav
            className={'kb-nav' + (mobile ? ' is-open' : '')}
            id="kb-nav"
            aria-label="Main navigation"
          >
            {navigation.map((group, i) => (
              <div className="kb-nav-group" key={group.title}>
                <button
                  type="button"
                  ref={(el) => {
                    triggers.current[i] = el
                  }}
                  className={
                    'kb-nav-trigger' + (currentGroup === i ? ' is-current' : '')
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault()
                      setActive(i)
                      requestAnimationFrame(() =>
                        document
                          .querySelector<HTMLAnchorElement>(
                            '#kb-panel-' + i + ' a',
                          )
                          ?.focus(),
                      )
                    }
                  }}
                  aria-expanded={active === i}
                  aria-controls={'kb-panel-' + i}
                  onClick={() => {
                    setActive(active === i ? null : i)
                    setSearchOpen(false)
                  }}
                >
                  {group.title}
                  <ChevronDown size={19} aria-hidden="true" />
                </button>
                <div
                  className="kb-mega"
                  id={'kb-panel-' + i}
                  hidden={active !== i}
                >
                  <button
                    type="button"
                    className="kb-close"
                    onClick={closeMenu}
                    aria-label={'Close ' + group.title + ' menu'}
                  >
                    <X size={24} />
                  </button>
                  {group.columns.map((column) => (
                    <section
                      className={
                        'kb-mega-column' +
                        (column.featured ? ' kb-featured' : '')
                      }
                      key={column.heading}
                    >
                      <h2>{column.heading}</h2>
                      <ul>
                        {column.links.map(([label, path]) => (
                          <li key={path}>
                            <Link
                              to={path}
                              aria-current={
                                location.pathname === path ? 'page' : undefined
                              }
                              onClick={reset}
                            >
                              <ArrowRight size={21} aria-hidden="true" />
                              <span>{label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
        <div className="kb-search" id="kb-search-panel" hidden={!searchOpen}>
          <div className="site-search-label">
            <label htmlFor="kb-query">Find a page or service</label>
            <kbd aria-hidden="true">Ctrl / ⌘ + K</kbd>
          </div>
          <div className="kb-search-field">
            <Search aria-hidden="true" size={24} />
            <input
              ref={searchInput}
              id="kb-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ISBN, opening hours, manuscripts…"
            />
          </div>
          <p aria-live="polite">
            {normalized
              ? `${results.length} matching pages`
              : 'Search the website or explore the book catalogue.'}
          </p>
          {normalized && results.length === 0 && (
            <p className="kb-search-empty">
              Try a service name such as ISBN, opening hours or
              manuscripts.
            </p>
          )}
          <div className="kb-search-results">
            {(normalized ? results : searchShortcuts).map(([label, path]) => (
              <Link key={path} to={path} onClick={reset}>
                {label}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link to="/catalogue" onClick={reset} className="kb-search-catalogue">
            Search for books in the catalogue{' '}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  )
}
