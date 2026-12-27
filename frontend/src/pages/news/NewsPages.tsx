import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import SocialLinks from '@/components/contact/SocialLinks'
import Carousel from '@/components/ui/Carousel'
import { Band, Button, Card, Go, PageHead } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import PopUpBook from '@/components/ui/PopUpBook'
import Slideshow from '@/components/ui/Slideshow'
import { categories, eventPictures } from '@/data/news'
import type { NewsItem } from '@/data/news'
import { libraryAtDusk, patternUrl } from '@/data/pictures'
import { useNews } from '@/lib/useNews'
import { Rise } from '@/motion/Stage'

/** Below this width a photograph is shown as a framed print, close to its own size, so it stays sharp. */
const LARGE = 1100
const frames = ['punjab', 'sindh', 'balochistan', 'khyber-pakhtunkhwa', 'gilgit-baltistan', 'azad-jammu-kashmir', 'islamabad']
const frameFor = (slug: string) => ({ '--pat': patternUrl(frames[[...slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % frames.length]) }) as CSSProperties

function StoryPhoto({ item, sizes, eager }: { item: NewsItem; sizes: string; eager?: boolean }) {
  const picture = eventPictures(item)[0] ?? libraryAtDusk
  if (picture.width >= LARGE) return <Photo picture={picture} sizes={sizes} eager={eager} decorative />
  return <span className="print" style={frameFor(item.slug)}><Photo picture={picture} sizes="480px" decorative /></span>
}
const words = (item: NewsItem) => (item.urdu ? { lang: 'ur', dir: 'rtl' } as const : {})

function Story({ item, sizes }: { item: NewsItem; sizes?: string }) {
  return (
    <Card
      to={`/events/${item.slug}`}
      className="story"
      cursor="Read"
      art={<StoryPhoto item={item} sizes={sizes ?? '(max-width: 600px) 92vw, 33vw'} />}
      tag={item.category}
      title={item.urdu ? <span {...words(item)}>{item.title}</span> : item.title}
      foot={[item.dateLabel, item.sourceLabel.includes('Facebook') ? 'Facebook' : 'News']}
    />
  )
}
/** The newest notice marked #Important, for two weeks. */
export function ImportantNotice() {
  const { stories } = useNews()
  const since = new Date(Date.now() - 14 * 86_400_000).toISOString().slice(0, 10)
  const notice = stories.find((item) => item.important && item.date >= since)
  if (!notice) return null
  return (
    <Go to={`/events/${notice.slug}`} className="notice-strip">
      <strong>Important</strong><span {...words(notice)}>{notice.title}</span><ArrowRight size={22} aria-hidden="true" />
    </Go>
  )
}
/** The front page of the news: one large story and four beside it. */
export function NewsHighlights() {
  const { stories } = useNews()
  // Only a photograph large enough to fill the space may lead.
  const lead = stories.find((item) => (eventPictures(item)[0]?.width ?? 0) >= LARGE) ?? stories[0]
  const rest = stories.filter((item) => item !== lead).slice(0, 4)
  return (
    <section className="home-news" aria-labelledby="news-title">
      <div className="wrap band-head">
        <Rise id="news-title" text="Latest news" />
        <Button to="/events" look="quiet">All news</Button>
      </div>
      <div className="wrap front-page">
        <Go to={`/events/${lead.slug}`} className="lead-story" cursor="Read">
          <span className="lead-photo" data-reveal="uncover"><StoryPhoto item={lead} sizes="(max-width: 1000px) 94vw, 58vw" /></span>
          <span className="lead-words">
            <em>{lead.category}</em>
            <h3 {...words(lead)}>{lead.title}</h3>
            <span>{lead.dateLabel}<ArrowRight size={22} aria-hidden="true" /></span>
          </span>
        </Go>
        <ul>{rest.map((item) => <li key={item.slug} data-reveal><Story item={item} sizes="(max-width: 1000px) 46vw, 20vw" /></li>)}</ul>
      </div>
    </section>
  )
}
/** Photographs of the Library at work, as prints that never grow past their own size. */
export function EventPrints() {
  const { stories } = useNews()
  const prints = stories.flatMap((item) => item.category === 'Heritage and culture' ? [] : eventPictures(item).map((picture) => ({ item, picture }))).slice(0, 18)
  return (
    <section className="prints" data-tone="night" aria-labelledby="prints-title">
      <div className="wrap band-head">
        <Rise id="prints-title" text="The Library in action" />
        <Button to="/who-we-are" look="gold">The Library</Button>
      </div>
      <Carousel label="The Library in action">
        {prints.map(({ item, picture }) => (
          <Go key={picture.id} to={`/events/${item.slug}`} className="event-print" cursor="Open" style={frameFor(picture.id)}>
            <span><Photo picture={picture} sizes="(max-width: 600px) 80vw, 480px" /></span>
            <b {...words(item)}>{item.title}</b>
            <small>{item.dateLabel}</small>
          </Go>
        ))}
      </Carousel>
    </section>
  )
}
const PAGE = 9
export function NewsPage() {
  const { stories } = useNews()
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(0)
  const top = useRef<HTMLDivElement>(null)
  const filtered = stories.filter((item) => category === 'All' || item.category === category)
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
            {['All', ...categories.filter((name) => stories.some((item) => item.category === name))].map((item, i) => (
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
  const { stories: news, ready } = useNews()
  const index = news.findIndex((item) => item.slug === slug)
  const heading = news[index]?.title
  useEffect(() => { document.title = (heading ?? 'News and events') + ' | National Library of Pakistan' }, [heading])
  if (index < 0 && !ready && slug?.startsWith('live-')) return <div className="page-loading" role="status"><PopUpBook /><p>Opening the story</p></div>
  if (index < 0) return <PageHead title="Story not found"><Button to="/events">Back to news &amp; events</Button></PageHead>
  const item = news[index]
  const pictures = eventPictures(item)
  const more = [1, 2, 3].map((step) => news[(index + step) % news.length])
  return (
    <div className="article" data-urdu={item.urdu}>
      <PageHead title={item.title} here={item.category} crumbs={[['News & events', '/events']]} note={item.dateLabel} lead={item.summary || undefined} />
      <section className="band">
        <div className="wrap article-body" style={frameFor(item.slug)}>
          <Slideshow label={`Photographs: ${item.title}`} pictures={pictures.length ? pictures : [libraryAtDusk]} />
          <div className="prose" {...words(item)}>
            {item.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="small" lang="en" dir="ltr">Source: <a href={item.source} target="_blank" rel="noopener noreferrer">{item.sourceLabel} <ArrowUpRight size={14} aria-hidden="true" /></a></p>
          </div>
        </div>
      </section>
      <Band title="More news" tone="mist" action={<Button to="/events" look="quiet">All news</Button>}>
        <ul className="cards">{more.map((entry) => <li key={entry.slug}><Story item={entry} /></li>)}</ul>
      </Band>
    </div>
  )
}
