import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Pause, Play } from 'lucide-react'
import OpenStatus from '@/components/contact/OpenStatus'
import RegionCard, { themeStyle } from '@/components/ui/RegionCard'
import Carousel from '@/components/ui/Carousel'
import { Icon } from '@/components/ui/Icon'
import { Band, Button, Facts, IconGrid } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import { catalogueSearch } from '@/config/site'
import type { CultureShot } from '@/data/cultureImages'
import { cultures, culturePath } from '@/data/cultures'
import { folios } from '@/data/folios'
import { libraryPicture, regionPicture } from '@/data/pictures'
import type { Picture } from '@/data/pictures'
import { useMotionPreferences } from '@/motion/preferences'
import { Rise, useScrollStage } from '@/motion/Stage'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import { NewsHighlights } from '@/pages/news/NewsPages'
import LibraryMap from '@/three/LibraryMap'
import LibraryModel from '@/three/LibraryModel'

const SECONDS = 6
const dusk = (width: number) => `${import.meta.env.BASE_URL}images/optimized/nlp-dusk-${width}.webp`
const library: Picture = {
  id: 'library',
  src: dusk(2172),
  srcSet: [800, 1400, 2172].map((width) => `${dusk(width)} ${width}w`).join(', '),
  thumb: dusk(800),
  width: 2172,
  height: 1222,
  alt: 'The National Library of Pakistan at dusk, its windows lit (illustration)',
  caption: 'The National Library at dusk',
}
const slides: readonly { id: string; name: string; caption: string; path: string; picture?: Picture; style?: CSSProperties }[] = [
  { id: 'library', name: 'The Library', caption: 'The National Library at dusk (illustration)', path: '/infrastructure', picture: library },
  ...cultures.map((culture) => {
    const picture = regionPicture(culture.slug, 'landmark')
    return { id: culture.slug, name: culture.shortName, caption: picture?.alt ?? culture.name, path: culturePath(culture.slug), picture, style: themeStyle(culture) }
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
  const show = (index: number) => {
    setSlide(index)
    setSeen((previous) => new Set(previous).add(index).add((index + 1) % slides.length))
  }
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => {
      if (!document.hidden) show((slide + 1) % slides.length)
    }, SECONDS * 1000)
    const preload = window.setTimeout(() => setSeen((previous) => new Set(previous).add((slide + 1) % slides.length)), 2500)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(preload)
    }
  }, [running, slide])
  const active = slides[slide]
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (query.trim()) window.location.assign(catalogueSearch(query))
  }
  return (
    <section className="hero" aria-labelledby="hero-title" data-slide={active.id}>
      <div className="hero-slides" aria-hidden="true">
        {slides.map((item, i) => (
          <div key={item.id} data-active={i === slide}>
            {seen.has(i) && <Photo picture={item.picture} pattern={item.id} sizes="100vw" eager={i === 0} decorative />}
          </div>
        ))}
      </div>
      <div className="wrap hero-body">
        <Rise as="h1" id="hero-title" text="Pakistan’s memory, open to every reader" />
        <section className="hero-search" aria-label="Search the catalogue">
          <form onSubmit={search}>
            <label htmlFor="hero-query" className="sr-only">Title, author, ISBN or keyword</label>
            <Icon name="catalogue" size={30} />
            <input id="hero-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, author, ISBN or keyword" required />
            <button type="submit">Search</button>
          </form>
        </section>
      </div>
      <div className="wrap hero-foot">
        <p>
          <Link to={active.path}>{active.caption} <ArrowRight size={17} aria-hidden="true" /></Link>
          {!reduced && (
            <button type="button" onClick={() => setPaused(!paused)}>
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              {paused ? 'Play slideshow' : 'Pause slideshow'}
            </button>
          )}
        </p>
        <ul className="hero-thumbs">
          {slides.map((item, i) => (
            <li key={item.id} style={item.style}>
              <button type="button" aria-label={`Show ${item.name}`} aria-current={i === slide ? 'true' : undefined} onClick={() => { setPaused(true); show(i) }}>
                {item.picture && <img src={item.picture.thumb} alt="" width={320} height={200} decoding="async" />}
                <span>{item.name}</span>
                <i data-running={running && i === slide} style={{ animationDuration: `${SECONDS}s` }} />
              </button>
            </li>
          ))}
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
  ['Manuscripts', '580 handwritten works, listed in a 57-page catalogue.', '/manuscripts', folios[0].picture],
  ['Rare books', 'Ten thousand early and uncommon printed books.', '/rare-books', libraryPicture('bindings/tie-1600.webp', 'Rare books')],
  ['Newspapers', '56,000 bound volumes of the country’s daily record.', '/newspapers', libraryPicture('digital-services/book-digitization.webp', 'Newspapers')],
  ['National bibliography', 'What Pakistan published, edition by edition, from 1947.', '/bibliography', libraryPicture('collections/rare-books-detail.webp', 'National bibliography')],
  ['The collections', 'Theses, gazettes, microfiche and whole libraries given by scholars.', '/collections', libraryPicture('collections/antique-display.webp', 'The collections')],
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
        <IconGrid
          items={[
            ['Find a book', 'Search the online catalogue.', '/catalogue'],
            ['Become a member', 'Apply from home.', '/membership'],
            ['See manuscripts', 'Zoom into the handwritten tradition.', '/manuscripts'],
            ['Get an ISBN', 'Register and publish.', '/isbn'],
            ['Bring a child', 'Stories and 3,000 books.', '/children-library'],
            ['Plan a visit', 'Hours, map and floors.', '/contact'],
            ['Meet the regions', 'Craft, poetry and places.', '/cultures'],
            ['Deposit a book', 'Keep one copy for the nation.', '/legal-deposit'],
          ]}
        />
      </Band>

      <Band tone="mist" title="Walk around the Library" className="home-model" intro="Turn the building, step under its arch, or light every window." action={<Button to="/infrastructure">See each floor</Button>}>
        <LibraryModel />
      </Band>

      <section className="treasures" data-tone="night">
        <div className="wrap band-head"><Rise text="Kept for centuries, opened for you" /></div>
        <Carousel label="Treasures of the Library">
          {treasures.map(([title, text, path, picture]) => (
            <Link to={path} key={path} data-tilt data-cursor="Open" className="treasure">
              <span className="treasure-photo frame" data-frame="jharokha"><Photo picture={picture} sizes="(max-width: 800px) 80vw, 400px" decorative /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Link>
          ))}
        </Carousel>
      </section>

      <Band className="home-figures" title="One year at the Library" intro="July 2025 to June 2026.">
        <Facts items={[['Readers used the reading and research rooms', '270,000+'], ['ISBNs given to Pakistani publications', '7,897'], ['Publishers registered for the first time', '372'], ['Students visited from across Pakistan', '7,000+']]} />
        <p className="small">Source: <a href="https://heritage.pakistan.gov.pk/SiteImage/Misc/files/YB%202526_compressed.pdf#page=54" target="_blank" rel="noopener noreferrer">National Heritage &amp; Culture Division, Year Book 2025–26, page 54</a>.</p>
      </Band>

      <Band tone="night" title="Where Pakistan reads" className="home-map" intro="Follow the Indus from the glaciers to the sea, and stop at the libraries on the way.">
        <LibraryMap />
        <p className="small">Terrain and rivers only. This is not a political map and draws no boundaries.</p>
      </Band>

      <section className="regions" aria-labelledby="regions-title">
        <div className="wrap band-head">
          <Rise id="regions-title" text="Seven regions, many languages, one shelf" />
          <Button to="/cultures" look="quiet">Cultures of Pakistan</Button>
        </div>
        <Carousel label="Regions of Pakistan">{cultures.map((culture) => <RegionCard key={culture.slug} culture={culture} />)}</Carousel>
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
