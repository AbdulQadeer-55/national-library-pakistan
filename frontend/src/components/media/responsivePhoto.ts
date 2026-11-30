// Derivatives are optional. Newly added images continue to use their original
// path until the image optimization script is run, so editorial updates work.
const derivatives = import.meta.glob<string>(
  '/public/images/optimized/photos/**/*.webp',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

export function responsivePhoto(path: string) {
  const stem = path.replace(/\.[^.]+$/, '')
  const sources = [640, 1280].flatMap((width) => {
    const url =
      derivatives[`/public/images/optimized/photos/${stem}-${width}.webp`]
    return url ? [{ url, width }] : []
  })
  return {
    src: sources.at(-1)?.url || `${import.meta.env.BASE_URL}images/${path}`,
    srcSet: sources.length
      ? sources.map(({ url, width }) => `${url} ${width}w`).join(', ')
      : undefined,
  }
}
