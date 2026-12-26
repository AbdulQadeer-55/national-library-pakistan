import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { resources } from '@/data/library'
import { cultures, culturePath } from '@/data/cultures'
import type { CultureShot } from '@/data/cultureImages'
import CultureCard, { themeStyle } from '@/components/culture/CultureCard'
import CulturePhoto from '@/components/culture/CulturePhoto'
import LibraryMapLink from '@/components/contact/LibraryMapLink'
import AnimatedNumber from '@/motion/AnimatedNumber'
import { useMotionPreferences } from '@/motion/preferences'
import { Rise, useScrollStage } from '@/motion/Stage'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import { NewsHighlights } from '@/pages/news/NewsPages'

const services = [
  ['Research and discover', 'Books and scholarly resources in the national collection.', '/collections'],
  ['For publishers', 'ISBN registration and legal deposit.', '/isbn'],
  ['Reader services', 'Reading facilities and research assistance.', '/administration/reader-services'],
  ['Manuscripts', 'The published catalogue of handwritten heritage.', '/manuscripts'],
  ['Children’s library', 'Books, computers and storytelling for ages 7 to 13.', '/children-library'],
] as const

// [text] or [text, region, photograph]: a picture set into the sentence.
const statement: readonly (readonly [string] | readonly [string, string, CultureShot])[] = [
  ['From'], ['the'], ['Karakoram', 'gilgit-baltistan', 'place'], ['to'], ['the'], ['coast', 'balochistan', 'place'],
  ['Pakistan'], ['speaks'], ['in'], ['many'], ['voices.', 'sindh', 'people'],
  ['We'], ['keep'], ['them'], ['in'], ['print.', 'khyber-pakhtunkhwa', 'craft'],
]

const gallery: readonly (readonly [string, CultureShot, number])[] = [
  ['punjab', 'craft', -110], ['gilgit-baltistan', 'people', -30], ['sindh', 'craft', -160],
  ['khyber-pakhtunkhwa', 'people', -70], ['azad-jammu-kashmir', 'craft', -40],
  ['balochistan', 'craft', -140], ['punjab', 'place', -90],
]
const stats = ['Total collections', 'Rare books', 'Manuscripts', 'Ph.D. theses']
  .map((label) => resources.find(([name]) => name === label))
  .filter((entry) => entry !== undefined)

function Hero() {
  const { reduced } = useMotionPreferences()
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  // Only the first photograph competes with the initial page load.
  const [ready, setReady] = useState(1)
  const [query, setQuery] = useState('')
  const running = !paused && !reduced
  useEffect(() => {
    if (!running) return
    const load = window.setTimeout(() => setReady((n) => Math.max(n, 2)), 1500)
    const timer = window.setInterval(() => {
      if (document.hidden) return
      setSlide((current) => {
        const next = (current + 1) % cultures.length
        setReady((n) => Math.max(n, Math.min(next + 2, cultures.length)))
        return next
      })
    }, 4600)
    return () => {
      window.clearTimeout(load)
      window.clearInterval(timer)
    }
  }, [running])
  const active = cultures[slide]
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return
    const url = new URL('/index.php', siteConfig.catalogueUrl)
    url.searchParams.set('keywords', query.trim())
    url.searchParams.set('search', 'search')
    window.location.assign(url.toString())
  }
  return (
    <section className="home-hero" aria-labelledby="hero-title" style={themeStyle(active)}>
      <div className="home-hero-slides" aria-hidden="true">
        {cultures.map((culture, i) => (
          <div key={culture.slug} data-active={i === slide}>
            {i < ready && <CulturePhoto slug={culture.slug} shot="hero" sizes="100vw" eager={i === 0} decorative />}
          </div>
        ))}
      </div>
      <div className="home-hero-title">
        <Rise as="h1" id="hero-title" text="Many cultures. One library." />
        <p>The National Library of Pakistan keeps the written memory of every region.</p>
      </div>
      <div className="home-hero-foot">
        <Link to={culturePath(active.slug)} className="home-hero-region">
          <strong>{active.name}</strong>
          <span lang="ur" dir="rtl">{active.urdu}</span>
        </Link>
        <section className="home-search" aria-label="Search the catalogue">
          <form onSubmit={search}>
            <label htmlFor="hero-query" className="sr-only">Title, author, ISBN or keyword</label>
            <input
              id="hero-query"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, author, ISBN or keyword"
              required
            />
            <button type="submit">
              <span>Search books</span>
              <i aria-hidden="true"><ArrowRight size={18} /></i>
            </button>
          </form>
        </section>
        {!reduced && (
          <button type="button" className="home-hero-pause" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? 'Play slideshow' : 'Pause slideshow'}
          </button>
        )}
      </div>
    </section>
  )
}

export default function HomePage() {
  const words = useRef<HTMLElement>(null)
  const scatter = useRef<HTMLElement>(null)
  useScrollStage(words)
  useScrollStage(scatter)
  return (
    <div className="home">
      <Hero />
      <section className="home-statement" ref={words}>
        <div className="site-container">
          <h2>
            {statement.map(([text, slug, shot], i) => (
              <span data-fill key={i}>
                {text}{' '}
                {slug && shot && (
                  <>
                    <span className="statement-photo">
                      <CulturePhoto slug={slug} shot={shot} sizes="220px" decorative />
                    </span>{' '}
                  </>
                )}
              </span>
            ))}
          </h2>
        </div>
      </section>
      <section className="home-cultures" aria-label="Cultures of Pakistan">
        <div className="site-container culture-grid">
          {cultures.map((culture) => <CultureCard key={culture.slug} culture={culture} />)}
        </div>
      </section>
      <CalendarHighlights />
      <section className="home-scatter" ref={scatter} aria-labelledby="scatter-title">
        {gallery.map(([slug, shot, speed], i) => (
          <div key={i} data-speed={speed} className="scatter-item">
            <CulturePhoto slug={slug} shot={shot} sizes="(max-width: 700px) 46vw, 30vw" />
          </div>
        ))}
        <div className="scatter-title">
          <Rise id="scatter-title" text="Heritage by hand" />
          <Link className="pill-link" to="/cultures">
            All cultures <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section id="library-services" className="home-services">
        <div className="site-container">
          <Rise text="Your library, at your service" />
          <ol>
            {services.map(([title, text, path], i) => (
              <li key={path}>
                <Link to={path} className="service-row">
                  <i aria-hidden="true">{String(i + 1).padStart(2, '0')}</i>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <b aria-hidden="true"><ArrowRight size={22} /></b>
                </Link>
              </li>
            ))}
          </ol>
          <dl className="home-stats">
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><AnimatedNumber value={value} /></dd>
              </div>
            ))}
          </dl>
          <p className="home-stats-source">Collection figures from the Library’s published resource statistics.</p>
        </div>
      </section>
      <section className="home-verse" aria-label="A verse on knowledge">
        <figure className="site-container">
          <blockquote>
            <p lang="ar" dir="rtl" className="verse-arabic">رَبِّ زِدْنِي عِلْمًا</p>
            <p lang="ur" dir="rtl" className="verse-urdu">اے میرے رب! میرے علم میں اضافہ فرما۔</p>
            <p>My Lord, increase me in knowledge.</p>
          </blockquote>
          <figcaption>
            <a href="https://quran.com/20/114" target="_blank" rel="noopener noreferrer">
              Surah Taha · 20:114 (excerpt)
            </a>
          </figcaption>
        </figure>
      </section>
      <NewsHighlights />
      <section className="home-visit">
        <div className="site-container">
          <div>
            <Rise text="Come and read with us" />
            <p>Constitution Avenue, G-5/3, Islamabad.</p>
            <div className="culture-links">
              <Link to="/contact" className="pill-link">
                Contact &amp; opening hours <ArrowRight aria-hidden="true" />
              </Link>
              <LibraryMapLink />
            </div>
          </div>
          <dl>
            <div><dt>Monday to Saturday</dt><dd>8 AM – 9 PM</dd></div>
            <div><dt>Prayer and lunch break</dt><dd>1 – 1:30 PM</dd></div>
            <div><dt>Friday break</dt><dd>12:30 – 2 PM</dd></div>
            <div><dt>Sunday</dt><dd>Closed</dd></div>
          </dl>
        </div>
      </section>
    </div>
  )
}
