import AnimatedNumber from '@/motion/AnimatedNumber'
import HeritageMotif from '@/motion/HeritageMotif'
import { DeveloperHighlight } from '@/pages/shared/DeveloperPages'
import { CalendarHighlights } from '@/pages/calendar/CalendarPage'
import LibraryPhoto from '@/components/media/LibraryPhoto'
import { responsivePhoto } from '@/components/media/responsivePhoto'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Search,
  BookOpen,
  Barcode,
  IdCard,
  MapPin,
  Clock,
} from 'lucide-react'
import { siteConfig } from '@/config/site'
import { resources } from '@/data/library'
import { NewsHighlights } from '@/pages/news/NewsPages'
const services = [
  {
    title: 'Research & discover',
    description:
      'Find books and scholarly resources in the national collection.',
    path: '/collections',
    icon: BookOpen,
  },
  {
    title: 'For publishers',
    description: 'ISBN registration and legal deposit information.',
    path: '/isbn',
    icon: Barcode,
  },
  {
    title: 'Become a member',
    description: 'Explore reader registration and library rules.',
    path: '/membership',
    icon: IdCard,
  },
  {
    title: 'Visit the library',
    description: 'Discover our facilities and plan your next visit.',
    path: '/infrastructure',
    icon: MapPin,
  },
]
const collections = [
  [
    'National collection',
    'Books, newspapers and scholarly publications',
    'collections/collection-shelves.webp',
    '/collections',
  ],
  [
    'Manuscripts',
    'Discover centuries of written heritage',
    'manuscripts/safavid-frontispiece.webp',
    '/manuscripts',
  ],
  [
    'Children’s library',
    'A place for young minds to explore',
    'facilities/young-readers.webp',
    '/children-library',
  ],
] as const
const stats = ['Total collections', 'Rare books', 'Manuscripts', 'Ph.D. theses']
  .map((label) => resources.find(([name]) => name === label))
  .filter((entry) => entry !== undefined)
export default function HomePage() {
  const [query, setQuery] = useState('')
  const [original, setOriginal] = useState(false)
  const [missingHero, setMissingHero] = useState(false)
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return
    const url = new URL('/index.php', siteConfig.catalogueUrl)
    url.searchParams.set('keywords', query.trim())
    url.searchParams.set('search', 'search')
    window.location.assign(url.toString())
  }
  return (
    <div className="heritage-home">
      <section className="heritage-hero" aria-labelledby="hero-title">
        <div className="site-container heritage-hero-copy">
          <HeritageMotif />
          <p className="heritage-kicker">
            PAKISTAN’S NATIONAL MEMORY <span>·</span> SINCE 1951
          </p>
          <h1 id="hero-title" aria-label="Welcome to the National Library.">
            <span className="motion-line" aria-hidden="true">
              <span>Welcome to the </span>
            </span>
            <span className="motion-line" aria-hidden="true">
              <span>National Library.</span>
            </span>
          </h1>
          <p className="heritage-hero-lead">
            Preserving Pakistan’s literary heritage. Opening a world of
            knowledge.
          </p>
          <Link className="heritage-hero-link" to="/about">
            About us <ArrowRight size={20} />
          </Link>
          <a
            className="hero-scroll-cue"
            href="#library-services"
            onClick={(event) => {
              event.preventDefault()
              document
                .getElementById('library-services')
                ?.focus({ preventScroll: true })
              document.getElementById('library-services')?.scrollIntoView({
                behavior:
                  document.documentElement.dataset.motion === 'full'
                    ? 'smooth'
                    : 'auto',
              })
            }}
          >
            <span aria-hidden="true">↓</span> Explore your library
          </a>
        </div>
        <figure
          className="heritage-hero-photo"
          data-motion-hero-image={original ? undefined : 'illustration'}
        >
          {!missingHero && (
            <img
              src={
                import.meta.env.BASE_URL +
                'images/' +
                (original
                  ? 'architecture/nlp-original-facade.jpg'
                  : 'optimized/nlp-building-1440.webp')
              }
              srcSet={
                original
                  ? undefined
                  : [768, 1440, 2172]
                      .map(
                        (width) =>
                          `${import.meta.env.BASE_URL}images/optimized/nlp-building-${width}.webp ${width}w`,
                      )
                      .join(', ')
              }
              sizes="100vw"
              alt={
                original
                  ? 'National Library of Pakistan building'
                  : 'Architectural illustration of the National Library of Pakistan'
              }
              width={2172}
              height={724}
              fetchPriority="high"
              onError={() => {
                if (!original) setOriginal(true)
                else setMissingHero(true)
              }}
            />
          )}
          {!original && !missingHero && (
            <figcaption>
              Architectural illustration of the National Library.
            </figcaption>
          )}
        </figure>
      </section>
      <section
        id="library-services"
        tabIndex={-1}
        className="site-container heritage-section heritage-services"
        aria-labelledby="service-heading"
      >
        <p className="heritage-kicker">YOUR LIBRARY</p>
        <h2 id="service-heading">A world of knowledge, open to you.</h2>
        <div className="heritage-service-grid">
          {services.map(({ title, description, path, icon: Icon }) => (
            <Link key={path} to={path} className="heritage-service">
              <Icon size={30} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowRight className="heritage-arrow" size={23} />
            </Link>
          ))}
        </div>
      </section>
      <section
        className="site-container heritage-search"
        aria-labelledby="search-title"
      >
        <div>
          <p className="heritage-kicker">EXPLORE THE CATALOGUE</p>
          <h2 id="search-title">What will you discover?</h2>
        </div>
        <form onSubmit={search}>
          <label className="sr-only" htmlFor="heritage-query">
            Search library catalogue
          </label>
          <div className="heritage-search-input">
            <Search size={23} aria-hidden="true" />
            <input
              id="heritage-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, author, ISBN or keyword"
              required
            />
            <button type="submit" className="primary-button">
              Search <ArrowRight size={19} />
            </button>
          </div>
          <p>Search the Online Public Access Catalogue (OPAC).</p>
        </form>
      </section>
      <section className="heritage-collection-band">
        <div className="site-container heritage-section">
          <div className="heritage-section-top">
            <div>
              <p className="heritage-kicker">THE NATIONAL COLLECTION</p>
              <h2>Discover our treasures.</h2>
            </div>
            <Link to="/collections" className="heritage-inline">
              View collections <ArrowRight size={19} />
            </Link>
          </div>
          <div className="heritage-collection-grid">
            {collections.map(([name, description, img, path]) => (
              <Link to={path} key={path} className="heritage-collection">
                <div className="heritage-image">
                  <img
                    {...responsivePhoto(img)}
                    sizes="(max-width: 640px) calc(100vw - 40px), 420px"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={750}
                    onError={(e) => {
                      e.currentTarget.hidden = true
                    }}
                  />
                </div>
                <div>
                  <span className="nlp-card-credit">
                    {path === '/manuscripts'
                      ? 'Historical artwork · illustrative'
                      : 'Illustrative photograph'}
                  </span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <ArrowRight className="heritage-arrow" size={22} />
                </div>
              </Link>
            ))}
          </div>
          <dl className="heritage-stat-grid">
            {stats.map(([label, value]) => (
              <div key={label}>
                <dd>
                  <AnimatedNumber value={value} />
                </dd>
                <dt>{label}</dt>
              </div>
            ))}
          </dl>
          <p className="heritage-source">
            Collection figures from the Library’s published resource statistics.
          </p>
        </div>
      </section>
      <section className="site-container heritage-section heritage-story">
        <LibraryPhoto
          path="heritage/heritage-reading.webp"
          alt="Open books on a table in a green-toned library"
          caption="Reading and literary heritage · Illustrative photograph"
        />
        <div>
          <p className="heritage-kicker">OUR STORY · 1951–PRESENT</p>
          <h2>Preserving a nation's intellectual memory.</h2>
          <p>
            Founded in 1951 and formally inaugurated in Islamabad in 1993, the
            National Library is entrusted with preserving Pakistan’s published
            heritage for generations to come.
          </p>
          <Link className="heritage-inline" to="/about">
            Journey through our history <ArrowRight size={20} />
          </Link>
        </div>
      </section>
      <section className="kb-literary" aria-labelledby="literary-heading">
        <div className="site-container kb-literary-grid">
          <div>
            <p className="heritage-kicker">THE PURSUIT OF KNOWLEDGE</p>
            <h2 id="literary-heading">A tradition of learning.</h2>
            <p lang="ur" dir="rtl" className="kb-urdu-line">
              علم، ادب اور قومی ورثہ
            </p>
            <p>Knowledge, literature and national heritage.</p>
          </div>
          <figure className="kb-verse">
            <span className="kb-verse-mark" aria-hidden="true">
              ✦
            </span>
            <blockquote>
              <p lang="ar" dir="rtl" className="kb-arabic">
                رَبِّ زِدْنِي عِلْمًا
              </p>
              <p lang="ur" dir="rtl" className="kb-urdu">
                اے میرے رب! میرے علم میں اضافہ فرما۔
              </p>
              <p className="kb-translation">
                My Lord, increase me in knowledge.
              </p>
            </blockquote>
            <figcaption>
              <a
                href="https://quran.com/20/114"
                target="_blank"
                rel="noopener noreferrer"
              >
                Surah Taha · 20:114 (excerpt)
              </a>
            </figcaption>
          </figure>
        </div>
      </section>
      <NewsHighlights />
      <CalendarHighlights />
      <section className="heritage-visit">
        <div className="site-container heritage-section heritage-visit-grid">
          <div>
            <p className="heritage-kicker">PLAN YOUR VISIT</p>
            <h2>Make time for discovery.</h2>
            <p>Constitution Avenue, G-5/3, Islamabad.</p>
            <Link to="/contact" className="heritage-hero-link">
              Contact & directions <ArrowRight size={20} />
            </Link>
          </div>
          <div className="heritage-hours">
            <h3>
              <Clock size={24} /> Opening hours
            </h3>
            <dl>
              <div>
                <dt>Monday–Saturday</dt>
                <dd>8 AM – 9 PM</dd>
              </div>
              <div>
                <dt>Regular prayer / lunch break</dt>
                <dd>1 – 1:30 PM</dd>
              </div>
              <div>
                <dt>Friday break</dt>
                <dd>12:30 – 2 PM</dd>
              </div>
              <div>
                <dt>Sunday</dt>
                <dd>Closed</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section className="site-container heritage-section heritage-end">
        <Link to="/leadership">
          <div>
            <p className="heritage-kicker">GOVERNANCE</p>
            <h3>Our leadership</h3>
          </div>
          <ArrowRight size={26} />
        </Link>
      </section>
      <DeveloperHighlight />
    </div>
  )
}
