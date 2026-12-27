import type { CSSProperties } from 'react'
import type { Culture } from '@/data/cultures'
import { culturePath } from '@/data/cultures'
import { patternUrl, regionPicture } from '@/data/pictures'
import LandmarkArt from '@/components/landmarks/LandmarkArt'
import { landmarkFor } from '@/data/landmarks'
import { Card } from './Kit'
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
  const landmark = landmarkFor(culturePath(culture.slug))
  return (
    <Card
      to={culturePath(culture.slug)}
      className="region-card"
      style={themeStyle(culture)}
      art={
        <span className="region-art" style={landmark?.style}>
          <LandmarkArt slug={culture.slug} lazy />
          <span className="region-art-photo"><Photo picture={regionPicture(culture.slug, 'landmark')} pattern={culture.slug} sizes="(max-width: 700px) 92vw, 33vw" decorative /></span>
        </span>
      }
      title={culture.name}
      level={level}
      text={culture.summary}
    />
  )
}
