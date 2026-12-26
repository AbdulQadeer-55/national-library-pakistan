import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SocialLinks from '@/components/contact/SocialLinks'
import { Band, Button, PageHead, SearchField } from '@/components/ui/Kit'
import { cultures } from '@/data/cultures'
import { categories, facebookPage, news } from '@/data/news'
import type { NewsItem } from '@/data/news'
import { patternUrl } from '@/data/pictures'

const availablePhotos = import.meta.glob<string>(
  '/public/images/events/*.webp',
  { eager: true, query: '?url', import: 'default' },
)
// Stories without a published photograph carry a craft pattern and the date.
function Picture({ item, eager = false }: { item: NewsItem; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  const url = item.photo ? availablePhotos['/public/images/events/' + item.photo.file] : undefined
  if (item.photo && url && !failed)
    return (
      <figure className="news-picture">
        <img src={url} alt={item.photo.alt} width={1200} height={800} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
        <figcaption>{item.photo.credit}</figcaption>
      </figure>
    )
  const pattern = cultures[news.indexOf(item) % cultures.length].slug
  const date = new Date(item.date + 'T00:00:00Z')
  return (
    <div className="news-picture news-plate" style={{ backgroundImage: patternUrl(pattern) } as CSSProperties} aria-hidden="true">
      <span><strong>{date.getUTCDate()}</strong>{date.toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' })}</span>
    </div>
  )
}
function Story({ item, lead = false }: { item: NewsItem; lead?: boolean }) {
  return (
    <article className="story" data-lead={lead} data-reveal>
      <Link to={`/events/${item.slug}`} data-cursor="Read">
        <Picture item={item} />
        <div>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          <p className="small"><time dateTime={item.date}>{item.dateLabel}</time>, {item.category}</p>
        </div>
      </Link>
    </article>
  )
}
export function NewsHighlights() {
  return (
    <Band title="Latest from the Library" action={<Button to="/events" look="quiet">All news</Button>}>
      <div className="stories">{news.slice(0, 3).map((item, i) => <Story key={item.slug} item={item} lead={i === 0} />)}</div>
    </Band>
  )
}
export function NewsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const filtered = news.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      `${item.title} ${item.summary} ${item.category} ${item.dateLabel}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <div className="news">
      <PageHead title="What happened here" here="News & events" lead="Lectures, visits, exhibitions and changes at the National Library.">
        <Button to="/calendar">2027 calendar</Button>
      </PageHead>
      <Band>
        <div className="news-tools">
          <SearchField id="news-filter" label="Search the news" value={query} onChange={setQuery} placeholder="e.g. exhibition, 2025" />
          <div className="chips" role="group" aria-label="Category">
            {['All', ...categories].map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <p role="status" className="small">{filtered.length} {filtered.length === 1 ? 'story' : 'stories'}</p>
        <div className="stories">{filtered.map((item, i) => <Story key={item.slug} item={item} lead={i === 0} />)}</div>
        {!filtered.length && <p>No matching stories. Try a different search.</p>}
      </Band>
      <Band tone="mist" title="Hear it first" intro="Current announcements appear on the Library’s official channels."><SocialLinks /></Band>
    </div>
  )
}
export function NewsArticle() {
  const { slug } = useParams()
  const index = news.findIndex((item) => item.slug === slug)
  if (index < 0) return <PageHead title="Story not found"><Button to="/events">Back to news &amp; events</Button></PageHead>
  const item = news[index]
  const next = news[(index + 1) % news.length]
  return (
    <div className="article">
      <PageHead title={item.title} here={item.category} crumbs={[['News & events', '/events']]} lead={item.summary} />
      <div className="wrap">
        <Picture item={item} eager />
        <div className="article-body">
          <p className="small"><time dateTime={item.date}>{item.dateLabel}</time></p>
          <div className="prose">{item.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <p className="small">Source: <a href={item.source} target="_blank" rel="noopener noreferrer">{item.sourceLabel} <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        </div>
        <Link to={`/events/${next.slug}`} className="article-next"><small>Next story</small><strong>{next.title}</strong><ArrowRight size={26} aria-hidden="true" /></Link>
        <p className="small">More on the <a href={facebookPage} target="_blank" rel="noopener noreferrer">official Facebook page</a>.</p>
      </div>
    </div>
  )
}
