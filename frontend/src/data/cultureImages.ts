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
  /** CSS object-position for tight crops. */
  focus?: string
}
export type CultureShot = 'hero' | 'craft' | 'people' | 'place'

// Filled in by scripts/import-culture-images.mjs. A region without an entry
// shows its craft pattern instead, so pages never depend on a photograph.
import images from './cultureImages.json'
export const cultureImages = images as unknown as Readonly<
  Record<string, Partial<Record<CultureShot, CultureImage>>>
>
