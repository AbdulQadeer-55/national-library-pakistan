import { eventPictures, news } from './news'
import type { NewsCategory, NewsItem } from './news'

/** One story in media/news/feed.json, written by backend/news/update.php. */
export type FeedItem = {
  id: string
  from: 'division' | 'facebook'
  name: string
  url: string
  date: string
  text: string[]
  photos: { src: string; thumb: string; width: number; height: number }[]
}
const MARK = /#(?:important|notice|اہم)(?![\p{L}\p{N}_])/giu
const isUrdu = (text: string) => (text.match(/[\u0600-\u06ff]/g)?.length ?? 0) > text.length / 3
const base = import.meta.env.BASE_URL

/** A headline from the opening line. The full wording is always on the story's own page. */
export function headline(line: string) {
  const plain = line
    .replace(/(?:The )?(?:Honou?rable )?Federal Minister for National Heritage (?:&|and) Culture(?: Division)?(?: Islamabad)?(?:, Mr\.? [\p{L} .]+?(?=,|$))?,?/giu, 'Federal Minister')
    // The date is printed beside every story, and a theme belongs in its text.
    .replace(/,? on (?:\d{1,2} )?(?:January|February|March|April|May|June|July|August|September|October|November|December)(?: \d{1,2})?,? 20\d\d,?/giu, '')
    .replace(/, being held [^”"]*[”"],?/giu, ',')
    .replace(/#[\p{L}\p{N}_]+/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
  const sentence = plain.match(/^.{24,}?[.!?۔](?=\s|$)/u)?.[0].replace(/[.۔]$/u, '') ?? plain.replace(/[.۔]$/u, '')
  if (sentence.length <= 96) return sentence
  return sentence.slice(0, 95).replace(/[\s,;:]+\S*$/u, '') + '…'
}
function categoryOf(text: string): NewsCategory {
  if (!/national library|\bNLP\b|قومی کتب خانہ|نیشنل لائبریری/iu.test(text)) return 'Heritage and culture'
  if (/ambassador|embassy|cultural counsell?or|memorandum/i.test(text)) return 'International cooperation'
  if (/lecture|students|css aspirants|training/i.test(text)) return 'Education'
  if (/minister|secretary|visit(?:s|ed)/i.test(text)) return 'Official visits'
  return 'Announcements'
}
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export function fromFeed(item: FeedItem): NewsItem {
  const text = item.text.join('\n')
  const title = headline(item.text[0])
  const body = item.text.map((line) => line.replace(MARK, '').trim()).filter((line) => line && line.replace(/[.۔]$/u, '') !== title)
  const sourceLabel = item.from === 'facebook' ? `${item.name} on Facebook` : item.name
  return {
    slug: 'live-' + item.id,
    date: item.date,
    dateLabel: day.format(new Date(item.date + 'T00:00:00Z')),
    category: categoryOf(text),
    title,
    summary: '',
    body,
    source: item.url,
    sourceLabel,
    urdu: isUrdu(text),
    important: new RegExp(MARK.source, 'iu').test(text),
    pictures: item.photos.map((photo, i) => ({
      id: photo.src,
      src: base + photo.src,
      srcSet: photo.width > 900 ? `${base + photo.thumb} ${Math.round(photo.width * Math.min(1, 900 / Math.max(photo.width, photo.height)))}w, ${base + photo.src} ${photo.width}w` : undefined,
      thumb: base + photo.thumb,
      width: photo.width,
      height: photo.height,
      alt: `${title}${item.photos.length > 1 ? `, photograph ${i + 1}` : ''}`,
      caption: item.photos.length > 1 ? `Photograph ${i + 1} of ${item.photos.length}` : '',
      credit: sourceLabel,
      source: item.url,
      license: 'official photograph',
    })),
  }
}
const common = new Set(['national', 'library', 'pakistan', 'islamabad', 'federal', 'minister', 'visits', 'visit', 'secretary', 'heritage', 'culture', 'cultural', 'official', 'opens', 'division'])
const telling = (text: string) => new Set(text.toLowerCase().match(/\p{L}{5,}/gu)?.filter((word) => !common.has(word)))
/** The same event told twice: within three days, and sharing at least two telling words. */
function sameEvent(a: NewsItem, b: NewsItem) {
  if (a.source === b.source) return true
  if (Math.abs(Date.parse(a.date) - Date.parse(b.date)) > 3 * 86_400_000) return false
  const words = telling([a.title, ...a.body].join(' '))
  return [...telling(b.title)].filter((word) => words.has(word)).length >= 2
}
const widest = (item: NewsItem) => Math.max(0, ...eventPictures(item).map((picture) => picture.width))

/** Live stories join the written ones. When both tell one event, the written text stays and gains the larger photographs. */
export function mergeNews(feed: readonly FeedItem[], stories: readonly NewsItem[] = news): NewsItem[] {
  const merged = [...stories]
  for (const item of feed) {
    if (!item.text?.length) continue
    const live = fromFeed(item)
    const match = merged.findIndex((story) => !story.slug.startsWith('live-') && sameEvent(story, live))
    if (match < 0) merged.push(live)
    else merged[match] = {
      ...merged[match],
      important: live.important,
      ...(widest(live) > widest(merged[match]) ? { pictures: live.pictures } : {}),
    }
  }
  return merged.sort((a, b) => b.date.localeCompare(a.date))
}
