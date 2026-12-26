// Written by scripts/import-culture-images.py. A region without an entry shows
// its craft pattern instead, so pages never depend on a photograph.
import images from './cultureImages.json'

export type CultureImage = {
  /** File stem in public/images/cultures. */
  file: string
  widths: readonly number[]
  width: number
  height: number
  alt: string
  credit: string
  license: string
  licenseUrl: string
  source: string
}
export const shots = ['landmark', 'wide', 'detail', 'craft', 'people'] as const
export type CultureShot = (typeof shots)[number]
export const cultureImages = images as unknown as Readonly<
  Record<string, Partial<Record<CultureShot, CultureImage>>>
>
