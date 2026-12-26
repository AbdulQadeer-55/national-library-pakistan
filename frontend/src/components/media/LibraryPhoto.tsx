import { useState } from 'react'
import { photoCredits } from '@/data/photoCredits'
import { responsivePhoto } from './responsivePhoto'
export default function LibraryPhoto({
  path,
  alt,
  caption,
  contain = false,
  width = 1600,
  height = 900,
  className = '',
}: {
  path: string
  alt: string
  caption?: string
  contain?: boolean
  width?: number
  height?: number
  className?: string
}) {
  const [failedPath, setFailedPath] = useState<string | null>(null)
  const failed = failedPath === path
  const info = photoCredits[path]
  return (
    <figure
      className={`nlp-editorial-photo ${contain ? 'nlp-photo-contain' : ''} ${className}`}
    >
      <div className="nlp-photo-frame">
        {failed ? (
          <div
            className="nlp-photo-unavailable"
            role="img"
            aria-label={`${alt}. Image unavailable.`}
          >
            Image unavailable
          </div>
        ) : (
          <img
            {...responsivePhoto(path)}
            sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) 70vw, 900px"
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            onError={() => setFailedPath(path)}
          />
        )}
      </div>
      <figcaption>
        {caption || info?.caption || alt}
        {info && (
          <>
            {' '}
            ·{' '}
            <a href={info.source} target="_blank" rel="noopener noreferrer">
              {info.credit}
            </a>{' '}
            ·{' '}
            {info.license === 'CC BY-SA 4.0' ? (
              <>
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CC BY-SA 4.0
                </a>{' '}
                · Resized and converted to WebP
              </>
            ) : (
              info.license
            )}
          </>
        )}
      </figcaption>
    </figure>
  )
}
