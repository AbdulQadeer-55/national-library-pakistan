import type { CSSProperties } from 'react'
import type { Culture } from '@/data/cultures'
import { culturePath } from '@/data/cultures'
import { patternUrl, regionPicture } from '@/data/pictures'
import { Card } from './Kit'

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
  return (
    <Card
      to={culturePath(culture.slug)}
      className="region-card"
      style={themeStyle(culture)}
      picture={regionPicture(culture.slug, 'landmark')}
      pattern={culture.slug}
      title={culture.name}
      level={level}
      text={culture.summary}
    />
  )
}
