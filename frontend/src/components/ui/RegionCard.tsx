import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Culture } from '@/data/cultures'
import { culturePath } from '@/data/cultures'
import { patternUrl, regionPicture } from '@/data/pictures'
import { Photo } from './Photo'

export function themeStyle({ theme, slug }: Culture) {
  return {
    '--r-bg': theme.bg,
    '--r-ink': theme.ink,
    '--r-tint': theme.tint,
    '--r-deep': theme.deep,
    '--r-pattern': patternUrl(slug),
  } as CSSProperties
}

export default function RegionCard({ culture, level = 3 }: { culture: Culture; level?: 2 | 3 }) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <Link to={culturePath(culture.slug)} className="region-card" style={themeStyle(culture)} data-tilt data-cursor="Explore">
      <span className="region-card-photo">
        <Photo picture={regionPicture(culture.slug, 'landmark')} pattern={culture.slug} sizes="(max-width: 700px) 84vw, 460px" decorative />
      </span>
      <span className="region-card-band" aria-hidden="true" />
      <span className="region-card-copy">
        <Heading>{culture.name}</Heading>
        <span lang="ur" dir="rtl">{culture.urdu}</span>
        <span className="region-card-text">{culture.summary}</span>
      </span>
    </Link>
  )
}
