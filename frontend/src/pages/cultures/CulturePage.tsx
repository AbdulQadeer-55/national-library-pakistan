import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Plus } from 'lucide-react'
import { siteConfig } from '@/config/site'
import type { Culture } from '@/data/cultures'
import { cultures, culturePath } from '@/data/cultures'
import { cultureImages } from '@/data/cultureImages'
import type { CultureShot } from '@/data/cultureImages'
import CulturePhoto, { patternUrl } from '@/components/culture/CulturePhoto'
import { themeStyle } from '@/components/culture/CultureCard'
import { useMotionPreferences } from '@/motion/preferences'
import { Rise, useScrollStage } from '@/motion/Stage'

const parts = [
  ['overview', 'Overview'],
  ['crafts', 'Crafts'],
  ['literature', 'Literature'],
  ['music', 'Music & festivals'],
  ['places', 'Places'],
  ['explore', 'In the library'],
] as const

function Credits({ slug }: { slug: string }) {
  const shots = cultureImages[slug]
  if (!shots) return null
  return (
    <div className="culture-credits">
      <h3>Photographs</h3>
      <ul>
        {(['hero', 'craft', 'people', 'place'] as CultureShot[]).map((shot) => {
          const image = shots[shot]
          return image && (
            <li key={shot}>
              <a href={image.source} target="_blank" rel="noopener noreferrer">{image.alt}</a>
              {' '}by {image.credit},{' '}
              <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">{image.license}</a>.
              Cropped and colour-graded.
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function CulturePage({ culture }: { culture: Culture }) {
  const root = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLElement>(null)
  const statement = useRef<HTMLElement>(null)
  const { reduced } = useMotionPreferences()
  const [current, setCurrent] = useState<string>('overview')
  const [atEnd, setAtEnd] = useState(false)
  useScrollStage(photo)
  useScrollStage(statement)
  const next = cultures[(cultures.indexOf(culture) + 1) % cultures.length]
  const catalogue = new URL('/index.php', siteConfig.catalogueUrl)
  catalogue.searchParams.set('keywords', culture.search)
  catalogue.searchParams.set('search', 'search')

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
    const end = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), {
      rootMargin: '100000px 0px -45% 0px',
    })
    node.querySelectorAll<HTMLElement>('[data-part]').forEach((part) =>
      (part.dataset.part === 'end' ? end : observer).observe(part),
    )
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
    <div className="culture-page" style={themeStyle(culture)} ref={root}>
      <div id="culture-overview" data-part="overview" tabIndex={-1}>
        <section className="culture-mast">
          <div className="site-container">
            <nav aria-label="Breadcrumb">
              <Link to="/">Home</Link> / <Link to="/cultures">Cultures</Link> / {culture.name}
            </nav>
            <Rise as="h1" text={culture.headline} />
            <div className="culture-mast-foot">
              <p>{culture.summary}</p>
              <p className="culture-mast-urdu" lang="ur" dir="rtl">{culture.urdu}</p>
            </div>
          </div>
        </section>
        <figure className="culture-wide" ref={photo}>
          <div data-speed="-90">
            <CulturePhoto slug={culture.slug} shot="hero" sizes="100vw" eager />
          </div>
        </figure>
        <section className="culture-statement" ref={statement}>
          <div className="site-container">
            <p>
              {culture.statement.split(' ').map((word, i) => (
                <span data-fill key={i}>{word} </span>
              ))}
            </p>
            <h2>Peoples and languages</h2>
            <ul className="culture-peoples">
              {culture.peoples.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
        </section>
      </div>

      <section className="culture-crafts" id="culture-crafts" data-part="crafts" tabIndex={-1}>
        <div className="culture-panel">
          <Rise text="Made by hand" />
          <div className="culture-columns">
            {culture.crafts.map((item) => (
              <article key={item.title}>
                <span className="culture-swatch" style={{ backgroundImage: patternUrl(culture.slug) }} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="culture-split" id="culture-literature" data-part="literature" tabIndex={-1}>
        <div className="culture-split-photo">
          <CulturePhoto slug={culture.slug} shot="craft" sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="culture-split-copy">
          <Rise text="Voices on the page" />
          <dl>
            {culture.literature.map((item) => (
              <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="culture-split is-flipped" id="culture-music" data-part="music" tabIndex={-1}>
        <div className="culture-split-photo">
          <CulturePhoto slug={culture.slug} shot="people" sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="culture-split-copy">
          <Rise text="Music and gathering" />
          <dl>
            {culture.music.map((item) => (
              <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="culture-places" id="culture-places" data-part="places" tabIndex={-1}>
        <div className="site-container">
          <Rise text="Places that remember" />
          <div className="culture-place-photo">
            <CulturePhoto slug={culture.slug} shot="place" sizes="(max-width: 1360px) 100vw, 1300px" />
          </div>
          <div className="culture-accordion">
            {culture.places.map((item, i) => (
              <details key={item.title} open={i === 0}>
                <summary>{item.title}<i aria-hidden="true"><Plus size={20} /></i></summary>
                <p>{item.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="culture-explore" id="culture-explore" data-part="explore" tabIndex={-1}>
        <div className="site-container">
          <Rise text="Keep reading" />
          <p>
            Look for books connected with {culture.name} in the Library’s online
            catalogue, or browse the national collection.
          </p>
          <div className="culture-links">
            <a className="pill-link" href={catalogue.toString()} target="_blank" rel="noopener noreferrer">
              Search the catalogue <ExternalLink aria-hidden="true" />
            </a>
            <Link className="pill-link" to="/collections">
              Collections <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <p className="culture-pattern-note">{culture.patternNote} The pattern on this page is a new drawing inspired by it.</p>
          <Credits slug={culture.slug} />
        </div>
      </section>

      <Link
        className="culture-next"
        data-part="end"
        data-cursor="Next"
        to={culturePath(next.slug)}
        style={{ ...themeStyle(next), backgroundImage: patternUrl(next.slug) }}
      >
        <span>
          <small>Next region</small>
          <strong>{next.name}</strong>
          <b lang="ur" dir="rtl">{next.urdu}</b>
        </span>
      </Link>

      <nav className="culture-pills" aria-label="On this page" data-hidden={atEnd} inert={atEnd}>
        {parts.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-current={current === id ? 'true' : undefined}
            onClick={() => go(id)}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
