import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import { navigation, pageLinks } from '@/data/navigation'

export default function Header() {
  const [active, setActive] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const header = useRef<HTMLElement>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  const location = useLocation()
  useEffect(() => { setActive(null); setMobile(false); setSearchOpen(false) }, [location.pathname])
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) { setActive(null); setSearchOpen(false); setMobile(false) }
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [])
  const results = query.trim() ? pageLinks.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase())) : []
  return (
    <header ref={header} className="nlp-header" onKeyDown={event => {
      if (event.key === 'Escape') { if (active !== null) triggers.current[active]?.focus(); setActive(null); setSearchOpen(false); setMobile(false) }
    }}>
      <a className="sr-only focus:not-sr-only" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>Skip to content</a>
      <div className="nlp-utility"><div className="site-container flex flex-wrap justify-between items-center gap-3 py-2"><span>Government of Pakistan · National Heritage & Culture Division</span><div className="flex gap-6"><Link to="/contact">Contact & visiting hours</Link></div></div></div>
      <div className="site-container nlp-brand-row">
        <Link to="/" className="nlp-brand" onClick={() => {setActive(null);setMobile(false);setSearchOpen(false)}}>
          <img src="/images/nlp-logo.png" alt="" width="80" height="80" />
          <span><strong>National Library<br className="sm:hidden"/> of Pakistan</strong><small>Preserving Pakistan’s literary heritage</small></span>
        </Link>
        <div className="flex items-center gap-4">
          <button type="button" className="nlp-search-trigger" aria-expanded={searchOpen} aria-controls="site-search-panel" onClick={() => {setSearchOpen(!searchOpen);setActive(null)}}><Search size={22}/><span className="hidden sm:inline">Search website</span></button>
          <button type="button" className="lg:hidden p-2" aria-label="Toggle navigation" aria-expanded={mobile} aria-controls="main-navigation" onClick={() => {setMobile(!mobile);setActive(null)}}>{mobile ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {searchOpen && <div id="site-search-panel" className="nlp-search-panel"><div className="site-container py-6"><label htmlFor="site-query" className="block font-semibold mb-2">Find a page or service</label><input autoFocus id="site-query" className="nlp-input w-full" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search ISBN, membership, collections..."/><div className="mt-3">{results.map(([name,path]) => <Link key={path} to={path} className="nlp-result" onClick={() => setSearchOpen(false)}>{name}<ArrowRight size={17}/></Link>)}{query.trim() && results.length===0 && <p>No matching pages.</p>}</div><Link to="/catalogue" className="underline mt-3 inline-block">Looking for a book? Search the catalogue</Link></div></div>}
      <nav id="main-navigation" aria-label="Main navigation" className={`${mobile ? 'block' : 'hidden'} lg:block nlp-navigation`}>
        <div className="site-container nlp-nav-row">
          {navigation.map((group,index) => <div key={group.title} className="nlp-nav-group">
            <button ref={node => {triggers.current[index]=node}} className={`nlp-nav-trigger ${active===index?'is-active':''}`} type="button" aria-expanded={active===index} aria-controls={`nav-panel-${index}`} onClick={() => {setActive(active===index?null:index);setSearchOpen(false)}}>{group.title}<ChevronDown size={17} className={active===index?'rotate-180':''}/></button>
            {active===index && <div id={`nav-panel-${index}`} className="nlp-dropdown"><p className="nlp-menu-heading">{group.title}</p>{group.links.map(([title,path]) => <Link key={path} to={path} className="nlp-menu-link" aria-current={location.pathname===path?'page':undefined} onClick={() => {setActive(null);setMobile(false)}}>{title}<ArrowRight size={16}/></Link>)}</div>}
          </div>)}
          <Link to="/catalogue" className="nlp-catalogue-link">Catalogue <ArrowRight size={18}/></Link>
        </div>
      </nav>
    </header>
  )
}
