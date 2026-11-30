import { describe, expect, it } from 'vitest'
import { searchPages } from './search'

describe('service discovery', () => {
  it('returns no suggestions for empty input', () => {
    expect(searchPages('   ')).toEqual([])
  })
  it.each([
    ['opening hours', '/contact'],
    ['register card', '/membership'],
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
})
