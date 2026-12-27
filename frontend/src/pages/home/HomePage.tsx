import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import Journey from '@/components/landmarks/Journey'
import Skyline from '@/components/landmarks/Skyline'
import { Icon } from '@/components/ui/Icon'
import { Band, Button, Card, Cta, Facts, IconGrid } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import { catalogueSearch } from '@/config/site'
import { folios } from '@/data/folios'
import { libraryAtDusk, libraryPicture } from '@/data/pictures'
import { Rise, useScrollStage } from '@/motion/Stage'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import { eventPicture, NewsHighlights } from '@/pages/news/NewsPages'

function Hero() {
  const [query, setQuery] = useState('')
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (query.trim()) window.location.assign(catalogueSearch(query))
  }
  return (
    <Skyline>
      <Rise as="h1" id="hero-title" text="Every page of Pakistan" />
      <section className="hero-search" aria-label="Search the catalogue">
        <form onSubmit={search}>
          <label htmlFor="hero-query" className="sr-only">Title, author, ISBN or keyword</label>
          <Icon name="catalogue" size={28} />
          <input id="hero-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, author or ISBN" required />
          <button type="submit" aria-label="Search the catalogue"><span>Search</span><i aria-hidden="true"><ArrowRight size={18} /></i></button>
        </form>
      </section>
    </Skyline>
  )
}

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
  const action = useRef<HTMLElement>(null)
  useScrollStage(action)
  return (
    <div className="home">
      <Hero />
      <Journey />
      <section className="doors" aria-labelledby="doors-title">
        <div className="wrap"><Rise id="doors-title" text="Kept for centuries, opened for you" /></div>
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
      <Cta picture={libraryAtDusk} title="Ready to take a seat?" text={<>Monday to Saturday, 8 AM to 9 PM.<br />Constitution Avenue, G-5/3, Islamabad.</>} to="/contact" button="Plan your visit" />
    </div>
  )
}
