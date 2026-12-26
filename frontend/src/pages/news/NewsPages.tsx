import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import SocialLinks from '@/components/contact/SocialLinks'
import Carousel from '@/components/ui/Carousel'
import { Band, Button, Card, PageHead } from '@/components/ui/Kit'
import Slideshow from '@/components/ui/Slideshow'
import { categories, news } from '@/data/news'
import type { NewsItem } from '@/data/news'
import { libraryAtDusk } from '@/data/pictures'
import type { Picture } from '@/data/pictures'
import { Rise } from '@/motion/Stage'

const availablePhotos = import.meta.glob<string>(
  '/public/images/events/*.webp',
  { eager: true, query: '?url', import: 'default' },
)
const eventUrl = (file: string) => availablePhotos['/public/images/events/' + file]
/** Every published photograph of an event, in the shape a slideshow needs. */
function eventPictures(item: NewsItem): Picture[] {
  const { photo } = item
  if (!photo) return []
  return [[photo.file, photo.alt] as const, ...(photo.more ?? [])].flatMap(([file, alt]) => {
    const src = eventUrl(file)
    return src ? [{ id: file, src, thumb: src, width: 960, height: 540, alt, caption: alt, credit: photo.credit, source: photo.url ?? item.source, license: 'official photograph' }] : []
  })
}
export function eventPicture(slug: string): Picture | undefined {
  const item = news.find((entry) => entry.slug === slug)
  return item && eventPictures(item)[0]
}
function Story({ item }: { item: NewsItem }) {
  const [picture] = eventPictures(item)
  return (
    <Card
      to={`/events/${item.slug}`}
      className="story"
      cursor="Read"
      picture={picture ?? libraryAtDusk}
      tag={item.category}
      title={item.title}
      foot={[item.dateLabel, 'News']}
    />
  )
}
export function NewsHighlights() {
  return (
    <section className="home-news">
      <div className="wrap band-head">
        <Rise text="Latest news" />
        <Button to="/events" look="quiet">All news</Button>
      </div>
      <Carousel label="Latest news">{news.slice(0, 8).map((item) => <Story key={item.slug} item={item} />)}</Carousel>
    </section>
  )
}
const PAGE = 9
export function NewsPage() {
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(0)
  const top = useRef<HTMLDivElement>(null)
  const filtered = news.filter((item) => category === 'All' || item.category === category)
  const pages = Math.ceil(filtered.length / PAGE)
  function turn(next: number) {
    setPage(next)
    top.current?.scrollIntoView()
    top.current?.focus({ preventScroll: true })
  }
  return (
    <div className="news" data-tone="mist">
      <PageHead title="News and events" tone="mist" />
      <section className="wrap listing" ref={top} tabIndex={-1} aria-label="Stories">
        <div className="filter-bar">
          <div role="group" aria-label="Category">
            {['All', ...categories].map((item, i) => (
              <button type="button" key={item} data-hue={i} aria-pressed={category === item} onClick={() => { setCategory(item); setPage(0) }}>{item}</button>
            ))}
          </div>
          <div>
            <Link to="/calendar">Upcoming</Link>
            <span aria-current="page">Past</span>
          </div>
        </div>
        <p role="status" className="sr-only">{filtered.length} {filtered.length === 1 ? 'story' : 'stories'}</p>
        <ul className="cards">{filtered.slice(page * PAGE, (page + 1) * PAGE).map((item) => <li key={item.slug} data-reveal><Story item={item} /></li>)}</ul>
        {pages > 1 && (
          <nav className="pagination" aria-label="Pages of news">
            <button type="button" aria-label="Previous page" disabled={!page} onClick={() => turn(page - 1)}><ChevronLeft size={18} aria-hidden="true" /></button>
            {Array.from({ length: pages }, (_, i) => <button type="button" key={i} aria-label={`Page ${i + 1}`} aria-current={page === i ? 'page' : undefined} onClick={() => turn(i)}>{i + 1}</button>)}
            <button type="button" aria-label="Next page" disabled={page === pages - 1} onClick={() => turn(page + 1)}><ChevronRight size={18} aria-hidden="true" /></button>
          </nav>
        )}
      </section>
      <Band title="Hear it first" look="split" intro="Current announcements appear on the Library’s official channels."><SocialLinks /></Band>
    </div>
  )
}
export function NewsArticle() {
  const { slug } = useParams()
  const index = news.findIndex((item) => item.slug === slug)
  if (index < 0) return <PageHead title="Story not found"><Button to="/events">Back to news &amp; events</Button></PageHead>
  const item = news[index]
  const pictures = eventPictures(item)
  const more = [1, 2, 3].map((step) => news[(index + step) % news.length])
  return (
    <div className="article">
      <PageHead title={item.title} here={item.category} crumbs={[['News & events', '/events']]} note={item.dateLabel} lead={item.summary} />
      <section className="band">
        <div className="wrap article-body">
          <Slideshow label={`Photographs: ${item.title}`} pictures={pictures.length ? pictures : [libraryAtDusk]} />
          <div className="prose">
            {item.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="small">Source: <a href={item.source} target="_blank" rel="noopener noreferrer">{item.sourceLabel} <ArrowUpRight size={14} aria-hidden="true" /></a></p>
          </div>
        </div>
      </section>
      <Band title="More news" tone="mist" action={<Button to="/events" look="quiet">All news</Button>}>
        <ul className="cards">{more.map((entry) => <li key={entry.slug}><Story item={entry} /></li>)}</ul>
      </Band>
    </div>
  )
}
