import { describe, expect, it } from 'vitest'
import { fromFeed, headline, mergeNews } from './liveNews'
import type { FeedItem } from './liveNews'
import type { NewsItem } from './news'

const post = (change: Partial<FeedItem> = {}): FeedItem => ({
  id: 'f-1', from: 'facebook', name: 'National Library of Pakistan', url: 'https://www.facebook.com/1/posts/1', date: '2026-12-20', text: ['A new exhibition opens'],
  photos: [{ src: 'media/news/a-1920.webp', thumb: 'media/news/a-900.webp', width: 1920, height: 1280 }], ...change,
})
const story: NewsItem = {
  slug: 'romanian-bookshelf', date: '2026-06-10', dateLabel: '10 June 2026', category: 'International cooperation', title: 'Romanian Bookshelf brings new literary perspectives',
  summary: 'Written summary', body: ['The Embassy of Romania launched a bookshelf.'], source: 'https://radio.gov.pk/x', sourceLabel: 'Radio Pakistan',
}

describe('live news', () => {
  it('makes a short headline and keeps the full wording in the story', () => {
    const line = 'The Honourable Federal Minister for National Heritage & Culture, Mr. Aurangzeb Khan Khichi, inaugurated the International Allama Iqbal Conference at the NLPD Headquarters in Islamabad.'
    expect(headline(line)).toBe('Federal Minister inaugurated the International Allama Iqbal Conference at the NLPD…')
    expect(headline('The Federal Minister for National Heritage and Culture Division Islamabad, on November 18, 2026 at The Gandhara Strategic Dialogue 2026, being held under the theme “Towards a Shared Future,” reaffirmed the commitment to cooperation with many countries.')).toBe('Federal Minister at The Gandhara Strategic Dialogue 2026, reaffirmed the commitment to…')
    expect(fromFeed(post({ text: [line] })).body).toEqual([line])
  })
  it('does not repeat a headline as the story', () => {
    expect(fromFeed(post()).body).toEqual([])
  })
  it('recognises important notices and Urdu, and hides the tag', () => {
    const notice = fromFeed(post({ text: ['کتب خانہ جمعہ کو بند رہے گا #Important', 'تفصیل'] }))
    expect(notice).toMatchObject({ important: true, urdu: true, title: 'کتب خانہ جمعہ کو بند رہے گا', body: ['تفصیل'] })
    expect(fromFeed(post({ text: ['All about #ImportantBooks'] })).important).toBe(false)
  })
  it('gives a written story the larger photographs of the same event', () => {
    const merged = mergeNews([post({ date: '2026-06-11', text: ['Romanian Bookshelf launched at the Library'] })], [story])
    expect(merged).toHaveLength(1)
    expect(merged[0]).toMatchObject({ slug: 'romanian-bookshelf', summary: 'Written summary' })
    expect(merged[0].pictures?.[0].width).toBe(1920)
  })
  it('keeps different events apart and puts the newest first', () => {
    const merged = mergeNews([post(), post({ id: 'f-2', date: '2026-06-10', text: ['Library closed for a holiday'] })], [story])
    expect(merged.map((item) => item.date)).toEqual(['2026-12-20', '2026-06-10', '2026-06-10'])
  })
})
