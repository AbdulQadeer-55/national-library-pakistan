import { responsivePhoto } from '@/components/media/responsivePhoto'
import { cultureImages, shots } from './cultureImages'
import type { CultureShot } from './cultureImages'
import { photoCredits } from './photoCredits'

/** Everything a slideshow, folio or figure needs to show one photograph. */
export type Picture = {
  id: string
  src: string
  srcSet?: string
  thumb: string
  width: number
  height: number
  alt: string
  caption: string
  credit?: string
  license?: string
  licenseUrl?: string
  source?: string
  /** Stock photograph that does not show the National Library itself. */
  illustrative?: boolean
}

const base = import.meta.env.BASE_URL + 'images/'
export const patternUrl = (slug: string) => `url("${base}patterns/${slug}.svg")`

export function regionPicture(slug: string, shot: CultureShot): Picture | undefined {
  const image = cultureImages[slug]?.[shot]
  if (!image) return undefined
  const url = (width: number) => `${base}cultures/${image.file}-${width}.webp`
  return {
    id: image.file,
    src: url(image.widths[image.widths.length - 1]),
    srcSet: image.widths.map((width) => `${url(width)} ${width}w`).join(', '),
    thumb: url(image.widths[0]),
    width: image.width,
    height: image.height,
    alt: image.alt,
    caption: image.alt,
    credit: image.credit,
    license: image.license,
    licenseUrl: image.licenseUrl,
    source: image.source,
  }
}
export const regionPictures = (slug: string) =>
  shots.map((shot) => regionPicture(slug, shot)).filter((picture) => picture !== undefined)

const licenses: Record<string, string | undefined> = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0 IGO': 'https://creativecommons.org/licenses/by-sa/3.0/igo/',
}
export function libraryPicture(path: string, alt: string, width = 1600, height = 1067): Picture {
  const { src, srcSet } = responsivePhoto(path)
  const info = photoCredits[path]
  return {
    id: path,
    src,
    srcSet,
    thumb: srcSet?.split(' ')[0] ?? src,
    width,
    height,
    alt,
    caption: alt,
    credit: info?.credit,
    license: info?.license,
    licenseUrl: info && licenses[info.license],
    source: info?.source,
    illustrative: Boolean(info),
  }
}
