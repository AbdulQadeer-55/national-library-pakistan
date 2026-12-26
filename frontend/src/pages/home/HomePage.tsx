import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Pause, Play, Search } from 'lucide-react'
import OpenStatus from '@/components/contact/OpenStatus'
import RegionCard, { themeStyle } from '@/components/ui/RegionCard'
import { Band, Button, Facts, Rows } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import { catalogueSearch } from '@/config/site'
import type { CultureShot } from '@/data/cultureImages'
import { cultures, culturePath } from '@/data/cultures'
import { folios } from '@/data/folios'
import { libraryPicture, regionPicture } from '@/data/pictures'
import { useMotionPreferences } from '@/motion/preferences'
import { Rise, useScrollStage } from '@/motion/Stage'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import { NewsHighlights } from '@/pages/news/NewsPages'

const SECONDS = 6

function Hero() {
  const { reduced } = useMotionPreferences()
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  // Only the first photograph competes with the initial page load.
  const [seen, setSeen] = useState(() => new Set([0]))
  const [query, setQuery] = useState('')
  const running = !paused && !reduced
  const show = (index: number) => {
    setSlide(index)
    setSeen((previous) => new Set(previous).add(index).add((index + 1) % cultures.length))
  }
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => {
      if (!document.hidden) show((slide + 1) % cultures.length)
    }, SECONDS * 1000)
    const preload = window.setTimeout(() => setSeen((previous) => new Set(previous).add((slide + 1) % cultures.length)), 2500)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(preload)
    }
  }, [running, slide])
  const active = cultures[slide]
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (query.trim()) window.location.assign(catalogueSearch(query))
  }
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-slides" aria-hidden="true">
        {cultures.map((culture, i) => (
          <div key={culture.slug} data-active={i === slide}>
            {seen.has(i) && (
              <Photo picture={regionPicture(culture.slug, 'landmark')} pattern={culture.slug} sizes="100vw" eager={i === 0} decorative />
            )}
          </div>
        ))}
      </div>
      <div className="wrap hero-body">
        <Rise as="h1" id="hero-title" text="The memory of a nation, open to every reader" />
        <section className="hero-search" aria-label="Search the catalogue">
          <form onSubmit={search}>
            <label htmlFor="hero-query" className="sr-only">Title, author, ISBN or keyword</label>
            <Search size={22} aria-hidden="true" />
            <input id="hero-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, author, ISBN or keyword" required />
            <button type="submit">Search</button>
          </form>
        </section>
      </div>
      <div className="wrap hero-foot">
        <p>
          <Link to={culturePath(active.slug)}>
            {regionPicture(active.slug, 'landmark')?.alt ?? active.name} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          {!reduced && (
            <button type="button" onClick={() => setPaused(!paused)}>
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              {paused ? 'Play slideshow' : 'Pause slideshow'}
            </button>
          )}
        </p>
        <ul className="hero-thumbs">
          {cultures.map((culture, i) => {
            const picture = regionPicture(culture.slug, 'landmark')
            return (
              <li key={culture.slug} style={themeStyle(culture)}>
                <button type="button" aria-label={`Show ${culture.name}`} aria-current={i === slide ? 'true' : undefined} onClick={() => { setPaused(true); show(i) }}>
                  {picture && <img src={picture.thumb} alt="" width={320} height={200} decoding="async" />}
                  <span>{culture.shortName}</span>
                  <i data-running={running && i === slide} style={{ animationDuration: `${SECONDS}s` }} />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// [text] or [text, region, photograph]: a picture set into the sentence.
const statement: readonly (readonly [string] | readonly [string, string, CultureShot])[] = [
  ['Every'], ['book'], ['published', 'sindh', 'craft'], ['in'], ['Pakistan'], ['belongs'], ['here,'],
  ['from'], ['the'], ['Karakoram', 'gilgit-baltistan', 'wide'], ['to'], ['the'], ['coast.', 'balochistan', 'wide'],
  ['We'], ['keep'], ['a'], ['copy', 'khyber-pakhtunkhwa', 'detail'], ['for'], ['whoever'], ['needs'], ['it'], ['next.'],
]

const treasures = [
  ['Manuscripts', '580 handwritten works, listed in a 57-page catalogue.', '/manuscripts', 'folio'],
  ['Rare books', 'Ten thousand early and uncommon printed books.', '/rare-books', 'collections/rare-books-detail.webp'],
  ['Newspapers', '56,000 bound volumes of the country’s daily record.', '/newspapers', 'digital-services/book-digitization.webp'],
] as const

export default function HomePage() {
  const words = useRef<HTMLElement>(null)
  useScrollStage(words)
  return (
    <div className="home">
      <Hero />
      <section className="statement" ref={words}>
        <div className="wrap">
          <h2>
            {statement.map(([text, slug, shot], i) => (
              <span data-fill key={i}>
                {text}{' '}
                {slug && shot && (
                  <><span className="statement-photo"><Photo picture={regionPicture(slug, shot)} pattern={slug} sizes="240px" decorative /></span>{' '}</>
                )}
              </span>
            ))}
          </h2>
        </div>
      </section>

      <Band title="What brings you here?" className="home-doors" id="library-services">
        <Rows
          items={[
            ['Find a book', 'Search the online catalogue by title, author, ISBN or subject.', '/catalogue'],
            ['Become a member', 'Send your membership application from home.', '/membership'],
            ['Publish a book', 'Register for an ISBN and deposit your publication.', '/isbn'],
            ['Bring a child', 'More than 3,000 books and story sessions for ages 7 to 13.', '/children-library'],
            ['Plan a visit', 'Opening hours, directions and what is on each floor.', '/contact'],
          ]}
        />
      </Band>

      <section className="treasures" data-tone="lapis">
        <div className="wrap">
          <div className="band-head"><Rise text="Kept for centuries, opened for you" /></div>
          <ul>
            {treasures.map(([title, text, path, photo], i) => (
              <li key={path} data-reveal style={{ '--i': i } as CSSProperties}>
                <Link to={path} data-tilt data-cursor="Open">
                  <span className="treasure-photo"><Photo picture={photo === 'folio' ? folios[0].picture : libraryPicture(photo, title)} sizes="(max-width: 800px) 90vw, 33vw" decorative /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band className="home-figures">
        <Facts items={[['Items in the collection', '500,000'], ['Purchased books', '112,000'], ['Ph.D. theses', '6,000'], ['Reading seats', '500']]} />
        <p className="small">Figures from the Library’s published resource statistics.</p>
      </Band>

      <section className="regions" aria-labelledby="regions-title">
        <div className="wrap">
          <div className="band-head">
            <Rise id="regions-title" text="Seven regions, many languages, one shelf" />
            <Button to="/cultures" look="quiet">Cultures of Pakistan</Button>
          </div>
        </div>
        <ul className="region-rail" tabIndex={0} aria-label="Regions of Pakistan">
          {cultures.map((culture) => <li key={culture.slug} data-reveal><RegionCard culture={culture} /></li>)}
        </ul>
      </section>

      <NewsHighlights />
      <CalendarHighlights />

      <section className="verse" aria-label="A verse on knowledge">
        <figure className="wrap">
          <blockquote>
            <p lang="ar" dir="rtl" className="verse-arabic">رَبِّ زِدْنِي عِلْمًا</p>
            <p lang="ur" dir="rtl" className="verse-urdu">اے میرے رب! میرے علم میں اضافہ فرما۔</p>
            <p>My Lord, increase me in knowledge.</p>
          </blockquote>
          <figcaption><a href="https://quran.com/20/114" target="_blank" rel="noopener noreferrer">Surah Taha 20:114 (excerpt)</a></figcaption>
        </figure>
      </section>

      <section className="visit">
        <div className="visit-photo" data-reveal="uncover">
          <Photo picture={regionPicture('islamabad', 'detail') ?? libraryPicture('originals/nlp-facade.webp', 'The National Library of Pakistan, Islamabad')} sizes="100vw" />
        </div>
        <div className="wrap">
          <div>
            <Rise text="Your seat is waiting" />
            <OpenStatus />
            <div className="actions">
              <Button to="/contact">Hours and directions</Button>
              <Button to="/infrastructure" look="quiet">See inside</Button>
            </div>
          </div>
          <dl className="hours">
            <div><dt>Monday to Saturday</dt><dd>8 AM to 9 PM</dd></div>
            <div><dt>Daily break</dt><dd>1 to 1:30 PM</dd></div>
            <div><dt>Friday break</dt><dd>12:30 to 2 PM</dd></div>
            <div><dt>Sunday</dt><dd>Closed</dd></div>
          </dl>
        </div>
      </section>
    </div>
  )
}
