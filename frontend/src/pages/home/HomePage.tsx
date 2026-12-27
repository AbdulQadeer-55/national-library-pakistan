import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import Journey from '@/components/landmarks/Journey'
import Skyline from '@/components/landmarks/Skyline'
import { Icon } from '@/components/ui/Icon'
import { Band, Button, Facts, Go, IconGrid } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import LibraryScene from '@/components/ui/LibraryScene'
import { catalogueSearch } from '@/config/site'
import { folios } from '@/data/folios'
import { libraryPicture } from '@/data/pictures'
import type { Picture } from '@/data/pictures'
import AnimatedNumber from '@/motion/AnimatedNumber'
import { Rise } from '@/motion/Stage'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import { EventPrints, ImportantNotice, NewsHighlights } from '@/pages/news/NewsPages'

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

type Treasure = { figure: string; title: string; text: string; action: string; to: string; picture?: Picture; note?: string }
/** Figures from the Library's published resource inventory (src/data/library.ts). */
const treasures: readonly Treasure[] = [
  { figure: '580', title: 'Manuscripts', text: 'Handwritten in Urdu, Arabic and Persian. Look closely at the art of the page.', action: 'Open the viewer', to: '/manuscripts', picture: folios[0].picture, note: 'Shown as an example: calligraphy by Mir Ali Heravi, The Metropolitan Museum of Art.' },
  { figure: '10,000', title: 'Rare books', text: 'Old, scarce and special editions.', action: 'See the collection', to: '/rare-books', picture: libraryPicture('collections/antique-display.webp', 'Rare books') },
  { figure: '56,000', title: 'Newspaper volumes', text: 'The nation’s mornings, bound and in order. 380 titles still arrive.', action: 'Find a newspaper', to: '/newspapers', picture: libraryPicture('digital-services/book-digitization.webp', 'Newspapers') },
  { figure: '7 to 13', title: 'Children’s library', text: 'For readers of these ages: their own books, room and membership.', action: 'Bring your child', to: '/children-library', picture: libraryPicture('facilities/young-readers.webp', 'Children’s library') },
  { figure: '6,000', title: 'PhD theses', text: 'Doctoral research, ready for the next scholar.', action: 'Search the catalogue', to: '/catalogue' },
  { figure: '1947', title: 'National bibliography', text: 'A yearly record of what Pakistan published, from its first year.', action: 'Browse by year', to: '/bibliography' },
]
function Treasures() {
  return (
    <section className="treasures" aria-labelledby="treasures-title">
      <div className="wrap treasures-head">
        <Rise id="treasures-title" text="Half a million reasons to come in" />
        <p>From handwritten pages to this morning’s newspaper, the Library keeps what Pakistan writes. Come and read it.</p>
      </div>
      <ul className="wrap">
        {treasures.map(({ figure, title, text, action, to, picture, note }) => (
          <li key={to} data-reveal>
            <Go to={to} className="treasure" cursor="Open">
              {picture && <Photo picture={picture} sizes="(max-width: 900px) 92vw, 40vw" decorative />}
              <span className="treasure-words">
                {/* A year is a date, so it does not count up. */}
                <b>{figure === '1947' ? figure : <AnimatedNumber value={figure} />}</b>
                <h3>{title}</h3>
                <span>{text}</span>
                <i>{action}<ArrowRight size={19} aria-hidden="true" /></i>
                {note && <small>{note}</small>}
              </span>
            </Go>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function HomePage() {
  return (
    <div className="home">
      <Hero />
      <ImportantNotice />
      <Journey />
      <Treasures />
      <NewsHighlights />
      <EventPrints />
      <CalendarHighlights />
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
      <LibraryScene title="Ready to take a seat?" to="/contact" button="Plan your visit" />
    </div>
  )
}
