import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ExternalLink, Search, CalendarDays } from 'lucide-react'
import { categories, facebookPage, news } from '@/data/news'
import type { NewsItem } from '@/data/news'
import '@/styles/news.css'
const availablePhotos = import.meta.glob<string>(
  '/public/images/events/*.webp',
  { eager: true, query: '?url', import: 'default' },
)
function Photo({ item }: { item: NewsItem }) {
  const [failed, setFailed] = useState(false)
  const photoUrl = item.photo
    ? availablePhotos['/public/images/events/' + item.photo.file]
    : undefined
  return item.photo && photoUrl && !failed ? (
    <figure className="news-photo">
      <img
        src={photoUrl}
        alt={item.photo.alt}
        loading="lazy"
        width={1200}
        height={800}
        onError={() => setFailed(true)}
      />
      <figcaption>{item.photo.credit}</figcaption>
    </figure>
  ) : (
    <div className="news-photo news-graphic" aria-hidden="true">
      <span>NLP / {item.category}</span>
      <CalendarDays size={35} />
      <strong>{item.date.slice(0, 4)}</strong>
      <span>From the library archive</span>
    </div>
  )
}
function Card({ item }: { item: NewsItem }) {
  return (
    <article className="news-card">
      <Link to={`/events/${item.slug}`}>
        <Photo item={item} />
        <div className="news-card-copy">
          <p className="news-meta">
            <span>{item.category}</span>
            <time dateTime={item.date}>{item.dateLabel}</time>
          </p>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          <span className="news-read">
            Read story <ArrowRight size={18} />
          </span>
        </div>
      </Link>
    </article>
  )
}
export function NewsHighlights() {
  return (
    <section className="news-home-band">
      <div className="site-container heritage-section">
        <div className="news-section-head">
          <div>
            <p className="heritage-kicker">THE LIBRARY IN ACTION</p>
            <h2>Stories, ideas & encounters.</h2>
            <p>Discover activities from across our national institution.</p>
          </div>
          <Link className="heritage-inline" to="/events">
            All news & events <ArrowRight size={20} />
          </Link>
        </div>
        <div className="news-grid">
          {news.slice(0, 3).map((item) => (
            <Card key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
export function NewsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [year, setYear] = useState('All')
  const [tab, setTab] = useState<'archive' | 'upcoming'>('archive')
  const filtered = news.filter(
    (n) =>
      (category === 'All' || n.category === category) &&
      (year === 'All' || n.date.startsWith(year)) &&
      `${n.title} ${n.summary} ${n.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <div className="news-page">
      <section className="news-hero">
        <div className="site-container">
          <p>
            <Link to="/">Home</Link> / News & events
          </p>
          <p className="heritage-kicker">THE LIBRARY IN ACTION</p>
          <h1>News & events.</h1>
          <p>
            Ideas, learning and cultural connections at the National Library of
            Pakistan.
          </p>
        </div>
      </section>
      <section className="site-container heritage-section">
        <p>
          <Link className="heritage-inline" to="/calendar">
            2027 events calendar <ArrowRight size={18} />
          </Link>
        </p>
        <div className="news-tabs">
          <button
            type="button"
            aria-pressed={tab === 'archive'}
            onClick={() => setTab('archive')}
          >
            News archive
          </button>
          <button
            type="button"
            aria-pressed={tab === 'upcoming'}
            onClick={() => setTab('upcoming')}
          >
            Upcoming events
          </button>
        </div>
        {tab === 'archive' ? (
          <>
            <h2 className="news-archive-heading">News archive</h2>
            <div className="news-filters">
              <label>
                <span>Find a story</span>
                <div className="news-search">
                  <Search size={19} />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search news and events"
                  />
                </div>
              </label>
              <label>
                <span>Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {['All', ...categories].map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'All categories' : c}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Year</span>
                <select value={year} onChange={(e) => setYear(e.target.value)}>
                  {['All', '2026', '2025'].map((y) => (
                    <option key={y} value={y}>
                      {y === 'All' ? 'All years' : y}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="news-count" role="status">
              {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
            </p>
            <div className="news-grid">
              {filtered.map((item) => (
                <Card key={item.slug} item={item} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p>No matching stories. Try a different search.</p>
            )}
          </>
        ) : (
          <div className="news-empty">
            <CalendarDays size={32} />
            <h2>Upcoming programme</h2>
            <p>
              <Link to="/calendar">
                Explore the full-year 2027 calendar <ArrowRight size={18} />
              </Link>
            </p>
            <p>
              No future event dates have been verified for this archive. Visit
              our official Facebook page for current announcements.
            </p>
            <a href={facebookPage} target="_blank" rel="noopener noreferrer">
              Official Facebook page <ExternalLink size={17} />
            </a>
          </div>
        )}
        <div className="news-social">
          <div>
            <h2>Stay connected.</h2>
            <p>
              Follow our official Facebook page for new announcements and event
              photographs.
            </p>
          </div>
          <a
            className="primary-button"
            href={facebookPage}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow NLP on Facebook <ExternalLink size={18} />
          </a>
        </div>
      </section>
    </div>
  )
}
export function NewsArticle() {
  const { slug } = useParams()
  const item = news.find((n) => n.slug === slug)
  if (!item)
    return (
      <section className="site-container heritage-section">
        <h1>Story not found</h1>
        <Link to="/events">Back to news & events</Link>
      </section>
    )
  return (
    <div className="news-page">
      <section className="news-hero">
        <div className="site-container">
          <p>
            <Link to="/">Home</Link> / <Link to="/events">News & events</Link>
          </p>
          <p className="heritage-kicker">
            {item.category} · {item.dateLabel}
          </p>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
        </div>
      </section>
      <article
        className="site-container heritage-section news-article"
        key={item.slug}
      >
        <Photo item={item} />
        <div className="news-prose">
          {item.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="news-source">
            Source:{' '}
            <a href={item.source} target="_blank" rel="noopener noreferrer">
              {item.sourceLabel} <ExternalLink size={15} />
            </a>
          </p>
          <Link className="heritage-inline" to="/events">
            Back to news & events <ArrowRight size={18} />
          </Link>
        </div>
      </article>
    </div>
  )
}
