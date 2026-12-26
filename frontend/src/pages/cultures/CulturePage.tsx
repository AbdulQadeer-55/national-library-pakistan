import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { catalogueSearch } from '@/config/site'
import { cultures, culturePath } from '@/data/cultures'
import type { Culture } from '@/data/cultures'
import { regionPicture, regionPictures } from '@/data/pictures'
import { Photo } from '@/components/ui/Photo'
import { themeStyle } from '@/components/ui/RegionCard'
import Slideshow from '@/components/ui/Slideshow'
import { Button, Trail } from '@/components/ui/Kit'
import { useMotionPreferences } from '@/motion/preferences'
import { Rise, useScrollStage } from '@/motion/Stage'

const parts = [['overview', 'Overview'], ['photographs', 'Photographs'], ['crafts', 'Crafts'], ['literature', 'Literature'], ['music', 'Music'], ['places', 'Places']] as const

export default function CulturePage({ culture }: { culture: Culture }) {
  const root = useRef<HTMLDivElement>(null)
  const statement = useRef<HTMLElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const { reduced } = useMotionPreferences()
  const [current, setCurrent] = useState<string>('overview')
  const [atEnd, setAtEnd] = useState(false)
  useScrollStage(statement)
  useScrollStage(photo)
  const next = cultures[(cultures.indexOf(culture) + 1) % cultures.length]

  useEffect(() => {
    const node = root.current
    if (!node || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.part
          if (id && entry.isIntersecting) setCurrent(id)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    // Open-ended upwards, so jumping straight past the marker still counts.
    const end = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { rootMargin: '100000px 0px -45% 0px' })
    node.querySelectorAll<HTMLElement>('[data-part]').forEach((part) => (part.dataset.part === 'end' ? end : observer).observe(part))
    return () => {
      observer.disconnect()
      end.disconnect()
    }
  }, [])
  function go(id: string) {
    const target = document.getElementById('culture-' + id)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }
  return (
    <div className="culture" style={themeStyle(culture)} ref={root}>
      <div id="culture-overview" data-part="overview" tabIndex={-1}>
        <section className="culture-hero">
          <div className="wrap">
            <Trail crumbs={[['Cultures', '/cultures']]} here={culture.name} />
            <div className="culture-title">
              <Rise as="h1" text={culture.name} />
              <p lang="ur" dir="rtl">{culture.urdu}</p>
            </div>
          </div>
          <div className="culture-window" ref={photo}>
            <div data-speed="-90"><Photo picture={regionPicture(culture.slug, 'landmark')} pattern={culture.slug} sizes="100vw" eager /></div>
          </div>
        </section>
        <section className="culture-intro" ref={statement}>
          <div className="wrap">
            <h2>{culture.headline}</h2>
            <p>{culture.statement.split(' ').map((word, i) => <span data-fill key={i}>{word} </span>)}</p>
            <ul aria-label="Peoples and languages">{culture.peoples.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
        </section>
      </div>

      <section className="culture-photos" id="culture-photographs" data-part="photographs" tabIndex={-1}>
        <div className="wrap"><Slideshow label={`Photographs of ${culture.name}`} pictures={[...regionPictures(culture.slug).slice(1), ...regionPictures(culture.slug).slice(0, 1)]} /></div>
      </section>

      <section className="culture-crafts" id="culture-crafts" data-part="crafts" tabIndex={-1}>
        <div className="wrap">
          <Rise text="Made by hand" />
          <div className="culture-cloth" aria-hidden="true" data-reveal="uncover" />
          <p className="small">{culture.patternNote} The pattern here is a new drawing inspired by it.</p>
          <div className="columns">{culture.crafts.map((item) => <section key={item.title} data-reveal><h3>{item.title}</h3><p>{item.text}</p></section>)}</div>
        </div>
      </section>

      <section className="culture-voices" id="culture-literature" data-part="literature" tabIndex={-1}>
        <div className="wrap">
          <Rise text="Voices on the page" />
          <ul>
            {culture.literature.map((item) => (
              <li key={item.title} data-reveal><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ul>
          <Button to={catalogueSearch(culture.search)} look="quiet">Find related books</Button>
        </div>
      </section>

      <section className="culture-pair" id="culture-music" data-part="music" tabIndex={-1}>
        <div className="culture-pair-photo"><Photo picture={regionPicture(culture.slug, 'people') ?? regionPicture(culture.slug, 'detail')} pattern={culture.slug} sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div>
          <Rise text="Music and gathering" />
          <dl>{culture.music.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
        </div>
      </section>
      <section className="culture-pair is-flipped" id="culture-places" data-part="places" tabIndex={-1}>
        <div className="culture-pair-photo"><Photo picture={regionPicture(culture.slug, 'wide')} pattern={culture.slug} sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div>
          <Rise text="Places that remember" />
          <dl>{culture.places.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
        </div>
      </section>

      <Link className="culture-next" data-part="end" data-cursor="Next" to={culturePath(next.slug)} style={themeStyle(next)}>
        <span><small>Next region</small><strong>{next.name}</strong><b lang="ur" dir="rtl">{next.urdu}</b><ArrowRight size={30} aria-hidden="true" /></span>
      </Link>

      <nav className="culture-pills" aria-label="On this page" data-hidden={atEnd} inert={atEnd}>
        {parts.map(([id, label]) => <button key={id} type="button" aria-current={current === id ? 'true' : undefined} onClick={() => go(id)}>{label}</button>)}
      </nav>
    </div>
  )
}
