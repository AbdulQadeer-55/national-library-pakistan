import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Pause, Play } from 'lucide-react'
import Carousel from '@/components/ui/Carousel'
import { Icon } from '@/components/ui/Icon'
import { Band, Button, Card, Cta, Facts, IconGrid } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import RegionCard from '@/components/ui/RegionCard'
import { catalogueSearch } from '@/config/site'
import type { CultureShot } from '@/data/cultureImages'
import { cultures, culturePath } from '@/data/cultures'
import { folios } from '@/data/folios'
import { libraryAtDusk, libraryByDay, libraryPicture, regionPicture } from '@/data/pictures'
import type { Picture } from '@/data/pictures'
import { useMotionPreferences } from '@/motion/preferences'
import { Rise, useScrollStage } from '@/motion/Stage'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import { eventPicture, NewsHighlights } from '@/pages/news/NewsPages'

const SECONDS = 5
const slides: readonly { id: string; caption: string; path: string; picture?: Picture }[] = [
  { id: 'dusk', caption: libraryAtDusk.caption, path: '/infrastructure', picture: libraryAtDusk },
  ...cultures.map((culture) => {
    const picture = regionPicture(culture.slug, 'landmark')
    return { id: culture.slug, caption: picture?.alt ?? culture.name, path: culturePath(culture.slug), picture }
  }),
]

function Hero() {
  const { reduced } = useMotionPreferences()
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  // Only the first picture competes with the initial page load.
  const [seen, setSeen] = useState(() => new Set([0]))
  const [query, setQuery] = useState('')
  const running = !paused && !reduced
  useEffect(() => {
    if (!running) return
    const next = (slide + 1) % slides.length
    const load = window.setTimeout(() => setSeen((previous) => new Set(previous).add(next)), 1800)
    const timer = window.setTimeout(() => { if (!document.hidden) setSlide(next) }, SECONDS * 1000)
    return () => {
      window.clearTimeout(load)
      window.clearTimeout(timer)
    }
  }, [running, slide])
  const active = slides[slide]
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (query.trim()) window.location.assign(catalogueSearch(query))
  }
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((item, i) => (
          <div key={item.id} data-active={i === slide}>
            {seen.has(i) && <Photo picture={item.picture} pattern={item.id} sizes="100vw" eager={i === 0} decorative />}
          </div>
        ))}
      </div>
      <div className="wrap hero-body">
        <Rise as="h1" id="hero-title" text="Every page of Pakistan" />
        <p>The National Library keeps what the country writes, for everyone who wants to read it.</p>
        <section className="hero-search" aria-label="Search the catalogue">
          <form onSubmit={search}>
            <label htmlFor="hero-query" className="sr-only">Title, author, ISBN or keyword</label>
            <Icon name="catalogue" size={28} />
            <input id="hero-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, author, ISBN or keyword" required />
            <button type="submit" aria-label="Search the catalogue"><span>Search</span><i aria-hidden="true"><ArrowRight size={18} /></i></button>
          </form>
        </section>
      </div>
      <p className="wrap hero-foot">
        <Link to={active.path}>{active.caption}</Link>
        {!reduced && (
          <button type="button" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            {paused ? 'Play slideshow' : 'Pause slideshow'}
          </button>
        )}
      </p>
    </section>
  )
}

// [text] or [text, region, photograph]: a picture set into the sentence.
const statement: readonly (readonly [string] | readonly [string, string, CultureShot])[] = [
  ['Beyond'], ['the'], ['bookshelf', 'sindh', 'craft'], ['and'], ['across'], ['the'], ['country,', 'gilgit-baltistan', 'wide'],
  ['one'], ['library'], ['listens'], ['to'], ['every'], ['voice', 'balochistan', 'people'], ['and'], ['keeps'], ['it'], ['in'], ['print.', 'khyber-pakhtunkhwa', 'detail'],
]
const doors = [
  ['Manuscripts', '/manuscripts', folios[0].picture],
  ['Rare books', '/rare-books', libraryPicture('collections/antique-display.webp', 'Rare books')],
  ['Newspapers', '/newspapers', libraryPicture('digital-services/book-digitization.webp', 'Newspapers')],
  ['Children', '/children-library', libraryPicture('facilities/young-readers.webp', 'Children’s library')],
] as const
const collage: readonly (readonly [slug: string, speed: number])[] = [
  ['independence-day-seminar', -120], ['seerat-seminar', -40], ['romanian-bookshelf', -170], ['beyond-the-syllabus', -70],
  ['ukrainian-bookshelf', -30], ['karachi-regional-office-visit', -140], ['wild-pakistan-workshop', -90],
]

export default function HomePage() {
  const words = useRef<HTMLElement>(null)
  const action = useRef<HTMLElement>(null)
  useScrollStage(words)
  useScrollStage(action)
  return (
    <div className="home">
      <Hero />
      <section className="statement" ref={words}>
        <h2 className="wrap">
          {statement.map(([text, slug, shot], i) => (
            <span data-fill key={i}>
              {text}{' '}
              {slug && shot && <><span className="statement-photo"><Photo picture={regionPicture(slug, shot)} pattern={slug} sizes="260px" decorative /></span>{' '}</>}
            </span>
          ))}
        </h2>
      </section>
      <section className="doors" aria-label="Collections">
        <ul className="wrap">
          {doors.map(([title, path, picture]) => <li key={path} data-reveal><Card to={path} picture={picture} title={title} sizes="(max-width: 900px) 46vw, 24vw" /></li>)}
        </ul>
      </section>
      <CalendarHighlights />
      <section className="collage" ref={action} aria-labelledby="collage-title">
        {collage.map(([slug, speed]) => (
          <div key={slug} data-speed={speed}><Photo picture={eventPicture(slug)} sizes="(max-width: 700px) 46vw, 30vw" /></div>
        ))}
        <div className="collage-title">
          <Rise id="collage-title" text="The Library in action" />
          <Button to="/who-we-are" look="gold">The Library</Button>
        </div>
      </section>
      <NewsHighlights />
      <Band title="What you can do here" tone="mist" look="panel" id="library-services">
        <IconGrid
          items={[
            ['Find a book', 'Search the online catalogue by title, author, ISBN or subject.', '/catalogue'],
            ['Become a member', 'Send your application from home and keep a reference number.', '/membership'],
            ['Publish a book', 'Register for an ISBN and check a number before it goes to print.', '/isbn'],
            ['Deposit a copy', 'Leave one copy of every publication with the nation.', '/legal-deposit'],
            ['Plan a visit', 'Opening hours, directions and what is on each floor.', '/contact'],
            ['Ask or complain', 'Your message goes to the Director General’s office.', '/feedback'],
          ]}
        />
      </Band>
      <section className="regions" aria-labelledby="regions-title">
        <div className="wrap band-head">
          <Rise id="regions-title" text="Seven regions, one shelf" />
          <Button to="/cultures" look="quiet">All regions</Button>
        </div>
        <Carousel label="Regions of Pakistan">{cultures.map((culture) => <RegionCard key={culture.slug} culture={culture} />)}</Carousel>
      </section>
      <Band title="One year at the Library" tone="gold" look="split" className="home-figures" intro="July 2025 to June 2026.">
        <Facts items={[['Readers used the reading and research rooms', '270,000+'], ['ISBNs given to Pakistani publications', '7,897'], ['Students visited from across Pakistan', '7,000+'], ['Publishers registered for the first time', '372']]} />
        <p className="small">Source: <a href="https://heritage.pakistan.gov.pk/SiteImage/Misc/files/YB%202526_compressed.pdf#page=54" target="_blank" rel="noopener noreferrer">National Heritage &amp; Culture Division, Year Book 2025–26, page 54</a>.</p>
      </Band>
      <section className="verse" aria-label="A verse on knowledge">
        <figure className="wrap">
          <blockquote>
            <p lang="ar" dir="rtl" className="verse-arabic">رَبِّ زِدْنِي عِلْمًا</p>
            <p lang="ur" dir="rtl" className="verse-urdu">اے میرے رب! میرے علم میں اضافہ فرما۔</p>
            <p className="serif">My Lord, increase me in knowledge.</p>
          </blockquote>
          <figcaption><a href="https://quran.com/20/114" target="_blank" rel="noopener noreferrer">Surah Taha 20:114 (excerpt)</a></figcaption>
        </figure>
      </section>
      <Cta picture={libraryByDay} title="Ready to take a seat?" text={<>Monday to Saturday, 8 AM to 9 PM.<br />Constitution Avenue, G-5/3, Islamabad.</>} to="/contact" button="Plan your visit" />
    </div>
  )
}
