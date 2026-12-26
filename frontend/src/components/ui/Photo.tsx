import { useState } from 'react'
import type { Picture } from '@/data/pictures'
import { patternUrl } from '@/data/pictures'

/** A photograph, or a region's craft pattern (or a plain panel) when it fails. */
export function Photo({
  picture,
  pattern,
  sizes,
  eager = false,
  decorative = false,
}: {
  picture?: Picture
  pattern?: string
  sizes: string
  eager?: boolean
  decorative?: boolean
}) {
  const [failed, setFailed] = useState('')
  if (!picture || failed === picture.id)
    return pattern || !picture ? (
      <span
        className="pattern-fill"
        style={pattern ? { backgroundImage: patternUrl(pattern) } : undefined}
        aria-hidden="true"
      />
    ) : (
      <span className="photo-missing" role="img" aria-label={`${picture.alt}. Image unavailable.`}>
        Image unavailable
      </span>
    )
  return (
    <img
      src={picture.src}
      srcSet={picture.srcSet}
      sizes={sizes}
      alt={decorative ? '' : picture.alt}
      width={picture.width}
      height={picture.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      onError={() => setFailed(picture.id)}
    />
  )
}

export function Credit({ picture }: { picture: Picture }) {
  if (!picture.credit) return null
  return (
    <span className="credit">
      {picture.illustrative && 'Illustrative photograph. '}
      <a href={picture.source} target="_blank" rel="noopener noreferrer">{picture.credit}</a>
      {', '}
      {picture.licenseUrl ? (
        <a href={picture.licenseUrl} target="_blank" rel="noopener noreferrer">{picture.license}</a>
      ) : (
        picture.license
      )}
    </span>
  )
}

/** A captioned photograph that uncovers itself as it enters the page. */
export function Figure({
  picture,
  sizes = '(max-width: 900px) 100vw, 60vw',
  shape = 'plain',
  caption = true,
}: {
  picture: Picture
  sizes?: string
  shape?: 'plain' | 'arch' | 'whole'
  caption?: boolean
}) {
  return (
    <figure className="figure" data-shape={shape} data-reveal="uncover">
      <div className="figure-frame"><Photo picture={picture} sizes={sizes} /></div>
      {caption && <figcaption>{picture.caption} <Credit picture={picture} /></figcaption>}
    </figure>
  )
}
