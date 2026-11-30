import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, BookOpen, Barcode, IdCard, FileText, Clock, MapPin } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { resources } from '@/data/library'
import '@/styles/home.css'

const audiences = [
  ['Researchers', 'Find publications, manuscripts and research resources.', '/collections'],
  ['Publishers', 'Register publications and explore ISBN services.', '/isbn'],
  ['Members', 'Discover membership and reading facilities.', '/membership'],
  ['Visitors', 'Plan your visit to the National Library.', '/infrastructure'],
] as const
const collections = [
  ['The national collection', 'Books, newspapers and publications', 'shelves.jpg', '/collections'],
  ['Manuscripts', 'Discover our handwritten literary heritage', 'manuscript.jpg', '/manuscripts'],
  ['Model Children Library', 'A space for reading and discovery', 'children.jpg', '/children-library'],
] as const
const services = [
  { title: 'National bibliography', path: '/bibliography', icon: BookOpen },
  { title: 'ISBN agency', path: '/isbn', icon: Barcode },
  { title: 'Membership', path: '/membership', icon: IdCard },
  { title: 'Forms & downloads', path: '/downloads', icon: FileText },
]
const stats = ['Total collections', 'Rare books', 'Manuscripts', 'Ph.D. theses']
  .map(label => resources.find(([name]) => name === label))
  .filter((entry): entry is NonNullable<typeof entry> => entry !== undefined)

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [originalPhoto, setOriginalPhoto] = useState(false)

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return
    const url = new URL('/index.php', siteConfig.catalogueUrl)
    url.searchParams.set('keywords', query.trim())
    url.searchParams.set('search', 'search')
    window.location.assign(url.toString())
  }

  return (
    <div className="nlp-home">
      <section className="home-welcome" aria-labelledby="welcome-title">
        <div className="home-angle" aria-hidden="true" />
        <div className="site-container home-welcome-copy">
          <p className="home-kicker">The National Library of Pakistan</p>
          <h1 id="welcome-title">Welcome to the NLP</h1>
          <p>Preserving our literary heritage. Opening the world of knowledge to everyone.</p>
          <Link to="/about" className="primary-button">About us <ArrowRight size={20} /></Link>
        </div>
      </section>
      <figure className="home-building">
        <img src={originalPhoto ? '/images/building.jpg' : '/images/nlp-building.webp'}
          alt={originalPhoto ? 'National Library of Pakistan building, Islamabad' : 'AI-assisted architectural illustration of the National Library of Pakistan building'}
          width={2172} height={724} fetchPriority="high"
          onError={() => setOriginalPhoto(true)} />
        {!originalPhoto && <figcaption>Architectural illustration based on the NLP building.</figcaption>}
      </figure>
      <section className="site-container home-search" aria-labelledby="home-search-title">
        <h2 id="home-search-title">What are you looking for?</h2>
        <form onSubmit={search} className="nlp-search-form">
          <label htmlFor="home-query" className="sr-only">Search library catalogue</label>
          <input id="home-query" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search books, authors and keywords" required />
          <button type="submit" className="primary-button"><Search size={21} /> Search</button>
        </form>
        <Link to="/catalogue" className="nlp-text-link">About the online catalogue <ArrowRight size={17} /></Link>
      </section>
      <section className="site-container home-section" aria-labelledby="audience-title">
        <h2 id="audience-title" className="nlp-section-title">The library is here for you</h2>
        <div className="nlp-audience-grid">
          {audiences.map(([title, description, path]) => <Link key={path} to={path} className="nlp-audience"><h3>{title}</h3><p>{description}</p><ArrowRight size={24} /></Link>)}
        </div>
      </section>
      <section className="home-section nlp-tinted" aria-labelledby="collection-title">
        <div className="site-container">
          <h2 id="collection-title" className="nlp-section-title">Discover our collections</h2>
          <div className="nlp-collection-grid">
            {collections.map(([title, description, image, path]) => <Link key={path} to={path} className="nlp-collection"><img src={`/images/${image}`} alt="" loading="lazy" /><div><h3>{title}</h3><p>{description}</p><ArrowRight size={22} /></div></Link>)}
          </div>
          <Link to="/collections" className="nlp-text-link mt-7">Explore all resources <ArrowRight size={18} /></Link>
        </div>
      </section>
      <section className="home-section home-stats" aria-labelledby="stats-title">
        <div className="site-container">
          <h2 id="stats-title" className="nlp-section-title">A national collection</h2>
          <dl className="home-stat-grid">
            {stats.map(([name, amount]) => <div key={name}><dt>{name}</dt><dd>{amount}</dd></div>)}
          </dl>
          <Link to="/collections" className="home-white-link">View collection statistics <ArrowRight size={18} /></Link>
        </div>
      </section>
      <section className="site-container home-section" aria-labelledby="service-title">
        <h2 id="service-title" className="nlp-section-title">Popular services</h2>
        <div className="home-service-grid">
          {services.map(({ title, path, icon: Icon }) => <Link key={path} to={path}><Icon size={25} aria-hidden="true" /><span>{title}</span><ArrowRight size={19} aria-hidden="true" /></Link>)}
        </div>
      </section>
      <section className="nlp-tinted home-section" aria-labelledby="visit-title">
        <div className="site-container nlp-split">
          <div><p className="home-kicker">Plan your visit</p><h2 id="visit-title" className="nlp-section-title">A place for knowledge</h2><p>Visit our reading halls, research rooms and library facilities on Constitution Avenue in Islamabad.</p><p className="home-address"><MapPin size={20} /> Constitution Avenue, G-5/3, Islamabad</p><Link to="/contact" className="primary-button mt-6">Visiting information <ArrowRight size={20} /></Link></div>
          <div className="home-hours"><h3><Clock size={25} /> Library opening hours</h3><dl><div><dt>Monday to Saturday</dt><dd>8:00 AM – 9:00 PM</dd></div><div><dt>Prayer and lunch break (except Friday)</dt><dd>1:00 PM – 1:30 PM</dd></div><div><dt>Friday prayer and lunch break</dt><dd>12:30 PM – 2:00 PM</dd></div><div><dt>Sunday</dt><dd>Closed</dd></div></dl><Link to="/contact" className="nlp-text-link">Contact the library <ArrowRight size={17} /></Link></div>
        </div>
      </section>
      <section className="site-container home-section home-editorial" aria-label="Library information">
        <article><h2>News & events</h2><p>Explore library announcements, exhibitions and literary activities.</p><Link to="/events" className="nlp-text-link">View news and events <ArrowRight size={18} /></Link></article>
        <article><h2>Our leadership</h2><p>Meet the institutional leadership and learn about the organisation.</p><Link to="/leadership" className="nlp-text-link">Leadership profiles <ArrowRight size={18} /></Link></article>
      </section>
    </div>
  )
}
