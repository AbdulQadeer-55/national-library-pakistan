// Derivatives are optional. Newly added images continue to use their original
// path until the image optimization script is run, so editorial updates work.
export const libraryFacade = {
  path: 'optimized/nlp-building-1440.webp',
  alt: 'Architectural illustration of the National Library of Pakistan in Islamabad',
  caption: 'National Library of Pakistan, Islamabad · Architectural illustration',
  width: 1440,
  height: 480,
} as const

export const originalLibraryFacade = {
  path: 'architecture/nlp-original-facade.jpg',
  alt: 'National Library of Pakistan building',
  width: 730,
  height: 245,
} as const

const derivatives = import.meta.glob<string>(
  '/public/images/optimized/photos/**/*.webp',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

export function responsivePhoto(path: string) {
  const base = `${import.meta.env.BASE_URL}images/`
  if (path === libraryFacade.path) {
    return {
      src: `${base}${path}`,
      srcSet: [768, 1440, 2172]
        .map((width) => `${base}optimized/nlp-building-${width}.webp ${width}w`)
        .join(', '),
    }
  }

  const stem = path.replace(/\.[^.]+$/, '')
  const sources = [640, 1280].flatMap((width) => {
    const url =
      derivatives[`/public/images/optimized/photos/${stem}-${width}.webp`]
    return url ? [{ url, width }] : []
  })
  return {
    src: sources.at(-1)?.url || `${base}${path}`,
    srcSet: sources.length
      ? sources.map(({ url, width }) => `${url} ${width}w`).join(', ')
      : undefined,
  }
}
