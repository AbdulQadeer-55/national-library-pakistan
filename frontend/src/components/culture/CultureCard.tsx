import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Culture } from '@/data/cultures'
import { culturePath } from '@/data/cultures'
import CulturePhoto from './CulturePhoto'

export function themeStyle({ theme }: Culture) {
  return {
    '--r-bg': theme.bg,
    '--r-ink': theme.ink,
    '--r-tint': theme.tint,
    '--r-deep': theme.deep,
  } as CSSProperties
}

export default function CultureCard({ culture, level = 3 }: { culture: Culture; level?: 2 | 3 }) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <Link
      to={culturePath(culture.slug)}
      className="culture-card"
      style={themeStyle(culture)}
      data-cursor="View"
    >
      <span className="culture-card-photo">
        <CulturePhoto
          slug={culture.slug}
          shot="hero"
          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 440px"
          decorative
        />
      </span>
      <span className="culture-card-copy">
        <Heading>{culture.name}</Heading>
        <span className="culture-card-urdu" lang="ur" dir="rtl">{culture.urdu}</span>
        <span className="culture-card-text">{culture.summary}</span>
      </span>
    </Link>
  )
}
