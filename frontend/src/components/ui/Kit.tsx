import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { Rise } from '@/motion/Stage'
import AnimatedNumber from '@/motion/AnimatedNumber'
import { Icon, iconFor } from './Icon'

export const officialSite = 'https://nlp.gov.pk/'

/** Internal routes use the router. Anything else opens beside the website. */
export function Go({
  to,
  children,
  className,
  label,
}: {
  to: string
  children: ReactNode
  className?: string
  label?: string
}) {
  return to.startsWith('/') ? (
    <Link to={to} className={className} aria-label={label}>{children}</Link>
  ) : (
    <a href={to} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">{children}</a>
  )
}
export function Button({
  to,
  children,
  look = 'solid',
}: {
  to: string
  children: ReactNode
  look?: 'solid' | 'quiet' | 'gold'
}) {
  const Icon = to.startsWith('/') ? ArrowRight : ArrowUpRight
  return (
    <Go to={to} className={`button button-${look}`}>
      <span>{children}</span>
      <i aria-hidden="true"><Icon size={18} /></i>
    </Go>
  )
}
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  const Icon = to.startsWith('/') ? ArrowRight : ArrowUpRight
  return <Go to={to} className="text-link">{children} <Icon size={18} aria-hidden="true" /></Go>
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
export function PageHead({
  title,
  here = title,
  lead,
  crumbs,
  tone = 'white',
  children,
  aside,
}: {
  title: string
  here?: string
  lead?: ReactNode
  crumbs?: readonly Crumb[]
  tone?: 'white' | 'night' | 'mist' | 'gold'
  children?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="page-head" data-tone={tone} data-aside={Boolean(aside)}>
      <div className="wrap">
        <div className="page-head-copy">
          <Trail crumbs={crumbs} here={here} />
          <Rise as="h1" text={title} />
          {lead && <p className="lead">{lead}</p>}
          {children && <div className="actions">{children}</div>}
        </div>
        {aside && <div className="page-head-aside">{aside}</div>}
      </div>
    </section>
  )
}
export function Band({
  title,
  intro,
  tone = 'white',
  id,
  action,
  className = '',
  children,
}: {
  title?: string
  intro?: ReactNode
  tone?: 'white' | 'night' | 'mist' | 'gold'
  id?: string
  action?: ReactNode
  className?: string
  children?: ReactNode
}) {
  return (
    <section className={`band ${className}`} data-tone={tone} id={id}>
      <div className="wrap">
        {title && (
          <div className="band-head">
            <Rise text={title} />
            {intro && <p>{intro}</p>}
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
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
export function Rows({ items }: { items: readonly (readonly [title: string, text: string, to: string])[] }) {
  return (
    <ul className="rows">
      {items.map(([title, text, to]) => {
        const Arrow = to.startsWith('/') ? ArrowRight : ArrowUpRight
        return (
          <li key={title}>
            <Go to={to}>
              <Icon name={iconFor(to)} size={44} />
              <h3>{title}</h3>
              <p>{text}</p>
              <i aria-hidden="true"><Arrow size={22} /></i>
            </Go>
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
            <Icon name={iconFor(to)} size={64} />
            <h3>{title}</h3>
            <p>{text}</p>
            <i aria-hidden="true"><ArrowRight size={20} /></i>
          </Go>
        </li>
      ))}
    </ul>
  )
}
export function Steps({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ol className="steps">
      {items.map(([title, text]) => <li key={title} data-reveal><h3>{title}</h3><p>{text}</p></li>)}
    </ol>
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
