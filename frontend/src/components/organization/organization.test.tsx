import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { listedPosts, organization } from '@/data/organization'
import type { ListedPost } from '@/data/organization'
import {
  collectBranches,
  getHighlightedNodes,
  searchHierarchy,
} from './chartData'
import PostDistribution, { summarizePosts } from './PostDistribution'

describe('organization hierarchy', () => {
  it('preserves both directorates directly below the Director General', () => {
    expect(organization.scale).toBe(20)
    expect(organization.children?.map(({ id, scale }) => [id, scale])).toEqual([
      ['hrdc', 19],
      ['technical-services', 19],
    ])
    expect(collectBranches(organization)).toContain(organization.id)
  })

  it('finds a nested designation and preserves the full reporting path', () => {
    const result = searchHierarchy(organization, ' COMPUTER programmer ')
    expect([...result.matched]).toEqual(['computer-programmer'])
    expect([...result.context]).toEqual([
      'computer-programmer',
      'system-analyst',
      'technical-services',
      'director-general',
    ])
  })

  it('finds designations grouped in the same chart box without adding reporting links', () => {
    expect([
      ...searchHierarchy(organization, 'Junior Librarian Current Newspaper')
        .matched,
    ]).toEqual(['readers-services'])
    expect([
      ...searchHierarchy(organization, 'Deputy Assistant Director BS-16')
        .matched,
    ]).toEqual(['cash-accounts'])
  })

  it('matches pay scale and does not highlight unrelated branches', () => {
    expect([...searchHierarchy(organization, 'bs-19').matched]).toEqual([
      'hrdc',
      'technical-services',
    ])
    const highlighted = getHighlightedNodes(organization, 'hrdc')
    expect(highlighted.has('director-general')).toBe(true)
    expect(highlighted.has('cash-accounts')).toBe(true)
    expect(highlighted.has('technical-services')).toBe(false)
    expect(searchHierarchy(organization, '  ').active).toBe(false)
  })
})

describe('post distribution', () => {
  const sample: ListedPost[] = [
    { designation: 'Sample designation A', scale: 16, count: 12 },
    { designation: 'Sample designation B', scale: 16, count: 3 },
    { designation: 'Sample designation C', scale: 18, count: 14 },
    { designation: 'Sample designation D', scale: 20, count: 1 },
  ]

  it('groups listed counts without treating the number of rows as the number of posts', () => {
    expect(summarizePosts(sample).map(({ count }) => count)).toEqual([
      15, 0, 14, 0, 1,
    ])
    const markup = renderToStaticMarkup(<PostDistribution posts={sample} />)
    expect(markup).toContain('30 total')
    expect(markup).toContain('Sample designation D')
    expect(markup).toContain('do not show which posts are currently occupied')
  })

  it('matches the official 30-post distribution across all five scales', () => {
    expect(summarizePosts(listedPosts).map(({ count }) => count)).toEqual([
      12, 11, 4, 2, 1,
    ])
  })

  it('distinguishes unavailable counts from verified zeroes', () => {
    const markup = renderToStaticMarkup(<PostDistribution posts={[]} />)
    expect(markup).toContain('not available')
    expect(markup).not.toContain('<table')
    expect(markup).not.toContain('0 total')
  })
})
