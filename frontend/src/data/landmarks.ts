import type { CSSProperties } from 'react'
import { cultures, culturePath } from './cultures'
import { patternUrl } from './pictures'

export type Landmark = {
  slug: string
  name: string
  urdu: string
  /** What the drawing shows. */
  place: string
  text: string
  /** The place alone, short enough to stand under its drawing. */
  short: string
  path: string
  style: CSSProperties
}

/** Place names and the two sky colours behind each drawing. */
const details: Record<string, readonly [place: string, high: string, low: string, onSky: string]> = {
  sindh: ['Mohenjo-daro', '#f6c27a', '#e2703f', '#3a0d12'],
  balochistan: ['Quaid-e-Azam Residency, Ziarat', '#8fd3e8', '#ffe3c2', '#2b0e08'],
  punjab: ['Badshahi Mosque, Lahore', '#9ed8f0', '#ffe3d2', '#33091b'],
  islamabad: ['Faisal Mosque', '#0b2370', '#7fa3f2', '#ffffff'],
  'khyber-pakhtunkhwa': ['Bab-e-Khyber', '#075f69', '#8fe0dc', '#ffffff'],
  'azad-jammu-kashmir': ['Sharda Peeth, Neelum Valley', '#f7c6d0', '#fff1e4', '#4a1031'],
  'gilgit-baltistan': ['Baltit Fort, Hunza', '#2b1b66', '#b9a6f2', '#ffffff'],
}
const style = (slug: string, bg: string, ink: string, high: string, low: string, onSky: string) =>
  ({ '--c': bg, '--k': ink, '--s1': high, '--s2': low, '--ks': onSky, '--pat': patternUrl(slug) }) as CSSProperties

const region = (slug: string): Landmark => {
  const culture = cultures.find((item) => item.slug === slug)!
  const [place, high, low, onSky] = details[slug]
  return {
    slug, place, short: place.split(',')[0].replace('Quaid-e-Azam Residency', 'Ziarat Residency'), name: culture.name, urdu: culture.urdu, text: culture.summary, path: culturePath(slug),
    style: style(slug, culture.theme.bg, culture.theme.ink, high, low, onSky),
  }
}
export const library: Landmark = {
  slug: 'library',
  name: 'The Library',
  urdu: 'قومی کتب خانہ',
  place: 'National Library, Islamabad',
  short: 'National Library of Pakistan',
  text: 'Every book published in the country, kept for whoever needs it next.',
  path: '/who-we-are',
  style: style('library', '#0b5d3b', '#ffffff', '#0b5d3b', '#7fbf8f', '#ffffff'),
}
/** In the order a traveller meets them, from the coast to the Karakoram. */
export const landmarks: readonly Landmark[] = [
  region('sindh'), region('balochistan'), region('punjab'), library,
  region('islamabad'), region('khyber-pakhtunkhwa'), region('azad-jammu-kashmir'), region('gilgit-baltistan'),
]
export const regionLandmarks = landmarks.filter((landmark) => landmark !== library)
export const landmarkFor = (path: string) => regionLandmarks.find((landmark) => landmark.path === path)
export const nightUrl = (slug: string) => landmarkUrl(slug + '-night')
export const landmarkUrl = (slug: string) => `${import.meta.env.BASE_URL}images/landmarks/${slug}.svg`
