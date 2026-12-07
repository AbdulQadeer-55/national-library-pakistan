import { describe, expect, it } from 'vitest'
import { searchPages } from './search'

describe('service discovery', () => {
  it('returns no suggestions for empty input', () => {
    expect(searchPages('   ')).toEqual([])
  })
  it.each([
    ['opening hours', '/contact'],
    ['BOOK AUTHOR', '/catalogue'],
    ['isbn', '/isbn'],
    ['rare manuscripts', '/manuscripts'],
    ['quarterly currency', '/library-rates'],
  ])('finds %s', (query, path) => {
    expect(searchPages(query).some(([, result]) => result === path)).toBe(true)
  })
  it('requires every query term to match', () => {
    expect(searchPages('ISBN nonexistent-term')).toEqual([])
  })
  it('ranks the page title above pages that only match its vocabulary', () => {
    expect(searchPages('library rates')[0]?.[1]).toBe('/library-rates')
    expect(searchPages('google maps')[0]?.[1]).toBe('/contact')
  })
})
