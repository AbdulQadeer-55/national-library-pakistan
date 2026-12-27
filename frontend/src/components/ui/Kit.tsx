import { useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Search } from 'lucide-react'
import { Rise, useScrollStage } from '@/motion/Stage'
import AnimatedNumber from '@/motion/AnimatedNumber'
import { Hem } from '@/components/landmarks/Skyline'
import type { Picture } from '@/data/pictures'
import { Icon, iconFor } from './Icon'
import { Credit, Photo } from './Photo'

export const officialSite = 'https://nlp.gov.pk/'
export type Tone = 'white' | 'night' | 'mist' | 'gold' | 'green'

/** Internal routes use the router. Anything else opens beside the website. */
export function Go({
  to,
  children,
  className,
  label,
  cursor,
  style,
}: {
  to: string
  children: ReactNode
  className?: string
  label?: string
  cursor?: string
  style?: CSSProperties
}) {
  return to.startsWith('/') ? (
    <Link to={to} className={className} aria-label={label} data-cursor={cursor} style={style}>{children}</Link>
  ) : (
    <a href={to} className={className} aria-label={label} data-cursor={cursor} style={style} target="_blank" rel="noopener noreferrer">{children}</a>
  )
}
const arrowFor = (to: string) => (to.startsWith('/') ? ArrowRight : ArrowUpRight)

export function Button({ to, children, look = 'solid' }: { to: string; children: ReactNode; look?: 'solid' | 'quiet' | 'gold' }) {
  const Arrow = arrowFor(to)
  return (
    <Go to={to} className={`button button-${look}`}>
      <span>{children}</span>
      <i aria-hidden="true"><Arrow size={18} /></i>
    </Go>
  )
}
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  const Arrow = arrowFor(to)
  return <Go to={to} className="text-link">{children} <Arrow size={18} aria-hidden="true" /></Go>
}

type Crumb = readonly [string, string]
export function Trail({ crumbs = [], here }: { crumbs?: readonly Crumb[]; here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="trail">
      <Link to="/">Home</Link>
      {crumbs.map(([name, path]) => <Link key={path} to={path}>{name}</Link>)}
      <span aria-current="page">{here}</span>
    </nav>
  )
}

/** An edge-to-edge photograph that drifts a little slower than the page. */
export function PhotoBand({ picture, eager = false }: { picture: Picture; eager?: boolean }) {
  const root = useRef<HTMLElement>(null)
  useScrollStage(root)
  return (
    <figure className="photo-band" ref={root}>
      <div data-speed="-110"><Photo picture={picture} sizes="100vw" eager={eager} /></div>
      {picture.credit && <figcaption><Credit picture={picture} /></figcaption>}
    </figure>
  )
}

export function PageHead({
  title,
  here = title,
  lead,
  note,
  crumbs,
  tone = 'night',
  children,
  aside,
  photo,
}: {
  title: string
  here?: string
  lead?: ReactNode
  /** A short line in italic serif between the title and the lead. */
  note?: string
  crumbs?: readonly Crumb[]
  tone?: Tone
  children?: ReactNode
  aside?: ReactNode
  photo?: Picture
}) {
  return (
    <>
      <section className="page-head" data-tone={tone} data-aside={Boolean(aside)}>
        <div className="wrap">
          <div className="page-head-copy">
            <Trail crumbs={crumbs} here={here} />
            <Rise as="h1" text={title} />
            {note && <p className="serif">{note}</p>}
            {lead && <p className="lead">{lead}</p>}
            {children && <div className="actions">{children}</div>}
          </div>
          {aside && <div className="page-head-aside">{aside}</div>}
        </div>
        {tone === 'night' && <Hem />}
      </section>
      {photo && <PhotoBand picture={photo} eager />}
    </>
  )
}

/**
 * One band of a page. The plain form has a ruled heading, "split" keeps a large
 * heading in view beside its content, and "panel" sits in a rounded sheet.
 * A band with a tab appears in the floating bar at the foot of the page.
 */
export function Band({
  title,
  intro,
  tone = 'white',
  look = 'plain',
  tab,
  id,
  action,
  className = '',
  children,
}: {
  title?: string
  intro?: ReactNode
  tone?: Tone
  look?: 'plain' | 'split' | 'panel'
  tab?: string
  id?: string
  action?: ReactNode
  className?: string
  children?: ReactNode
}) {
  return (
    <section className={`band ${className}`} data-tone={tone} data-look={look} data-tab={tab} id={id} tabIndex={tab ? -1 : undefined}>
      <div className="wrap">
        {title && (
          <div className="band-head">
            <Rise text={title} />
            {intro && <p>{intro}</p>}
            {action}
          </div>
        )}
        <div className="band-body">{children}</div>
      </div>
    </section>
  )
}

/** The last word on a page: a full photograph, a question and one button. */
export function Cta({ picture, title, text, to, button }: { picture: Picture; title: string; text: ReactNode; to: string; button: string }) {
  const root = useRef<HTMLElement>(null)
  useScrollStage(root)
  return (
    <section className="cta" ref={root}>
      <div data-speed="-90"><Photo picture={picture} sizes="100vw" decorative /></div>
      <div className="wrap">
        <Rise text={title} />
        <div>
          <div>{text}</div>
          <Button to={to} look="gold">{button}</Button>
        </div>
      </div>
    </section>
  )
}

/** Picture, title and a ruled foot. The card fills with colour when chosen. */
export function Card({
  to,
  picture,
  pattern,
  art,
  tag,
  title,
  text,
  foot,
  cursor = 'View',
  className = '',
  style,
  level = 3,
  sizes = '(max-width: 600px) 92vw, 33vw',
}: {
  to: string
  picture?: Picture
  pattern?: string
  art?: ReactNode
  tag?: string
  title: ReactNode
  text?: ReactNode
  foot?: readonly [string, string]
  cursor?: string
  className?: string
  style?: CSSProperties
  level?: 2 | 3
  sizes?: string
}) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <Go to={to} className={`card ${className}`} cursor={cursor} style={style}>
      <span className="card-photo">
        {art ?? <Photo picture={picture} pattern={pattern} sizes={sizes} decorative />}
        {tag && <em>{tag}</em>}
      </span>
      <Heading>{title}</Heading>
      {text && <span className="card-text">{text}</span>}
      {foot && <span className="card-foot"><span>{foot[0]}</span><span>{foot[1]}</span></span>}
    </Go>
  )
}

export function Facts({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="facts">
      {items.map(([label, value]) => (
        <div key={label} data-reveal><dt>{label}</dt><dd><AnimatedNumber value={value} /></dd></div>
      ))}
    </dl>
  )
}
/** A ruled list of destinations, each with its icon and a round arrow. */
export function Rows({ items }: { items: readonly (readonly [title: string, text: string, to: string])[] }) {
  return (
    <ul className="rows">
      {items.map(([title, text, to]) => {
        const Arrow = arrowFor(to)
        return (
          <li key={title}>
            <Go to={to}>
              <Icon name={iconFor(to)} size={34} />
              <h3>{title}</h3>
              <p>{text}</p>
              <i aria-hidden="true"><Arrow size={17} /></i>
            </Go>
          </li>
        )
      })}
    </ul>
  )
}
/** Ticked statements, with an optional value in the second column. */
export function Checks({ items }: { items: readonly (string | readonly [string, string])[] }) {
  return (
    <ul className="checks">
      {items.map((item) => {
        const [name, value] = typeof item === 'string' ? [item, ''] : item
        return (
          <li key={name} data-pair={Boolean(value)}>
            <i aria-hidden="true"><Check size={16} strokeWidth={3} /></i>
            <span>{name}</span>
            {value && <span>{value}</span>}
          </li>
        )
      })}
    </ul>
  )
}
export function IconGrid({ items }: { items: readonly (readonly [title: string, text: string, to: string])[] }) {
  return (
    <ul className="icon-grid">
      {items.map(([title, text, to]) => (
        <li key={title} data-reveal>
          <Go to={to} className="icon-card">
            <i aria-hidden="true"><Icon name={iconFor(to)} size={34} /></i>
            <h3>{title}</h3>
            <p>{text}</p>
          </Go>
        </li>
      ))}
    </ul>
  )
}
/** Numbered stages joined by a line. */
export function Steps({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ol className="steps">
      {items.map(([title, text], i) => (
        <li key={title} data-reveal><i aria-hidden="true">{String(i + 1).padStart(2, '0')}</i><div><h3>{title}</h3><p>{text}</p></div></li>
      ))}
    </ol>
  )
}
export function Faq({ items }: { items: readonly { question: string; answer: ReactNode }[] }) {
  return (
    <div className="faq">
      {items.map(({ question, answer }) => (
        <details key={question} data-reveal>
          <summary><h3>{question}</h3><i aria-hidden="true"><ChevronDown size={20} /></i></summary>
          <div>{answer}</div>
        </details>
      ))}
    </div>
  )
}
export function Notice({ title, children }: { title?: string; children: ReactNode }) {
  return <aside className="notice">{title && <strong>{title}</strong>}<div>{children}</div></aside>
}
export function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field-search">
        <Search size={20} aria-hidden="true" />
        <input id={id} type="search" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      </div>
    </div>
  )
}
