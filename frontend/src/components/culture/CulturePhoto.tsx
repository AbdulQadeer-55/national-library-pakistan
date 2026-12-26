import { useState } from 'react'
import { cultureImages } from '@/data/cultureImages'
import type { CultureShot } from '@/data/cultureImages'

const base = import.meta.env.BASE_URL + 'images/'
export const patternUrl = (slug: string) => `url("${base}patterns/${slug}.svg")`

/** A regional photograph, or that region's craft pattern when none is available. */
export default function CulturePhoto({
  slug,
  shot,
  sizes,
  eager = false,
  decorative = false,
  className = '',
}: {
  slug: string
  shot: CultureShot
  sizes: string
  eager?: boolean
  decorative?: boolean
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const image = cultureImages[slug]?.[shot]
  if (!image || failed)
    return (
      <span
        className={`culture-pattern ${className}`}
        style={{ backgroundImage: patternUrl(slug) }}
        aria-hidden="true"
      />
    )
  const url = (width: number) => `${base}cultures/${image.file}-${width}.webp`
  return (
    <img
      className={className}
      src={url(image.widths[image.widths.length - 1])}
      srcSet={image.widths.map((width) => `${url(width)} ${width}w`).join(', ')}
      sizes={sizes}
      alt={decorative ? '' : image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      style={image.focus ? { objectPosition: image.focus } : undefined}
      onError={() => setFailed(true)}
    />
  )
}
