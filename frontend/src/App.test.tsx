import { describe, expect, it } from 'vitest'
import { renderToReadableStream } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { navigation, pageLinks } from './data/navigation'
import { news } from './data/news'
import { officeContacts, pageOfficeIds } from './data/officeContacts'

async function renderPage(path: string) {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  await stream.allReady
  return new Response(stream).text()
}

describe('public routes', () => {
  const paths = new Set(['/', ...pageLinks.map(([, path]) => path)])

  it('keeps canonical route paths unique', () => {
    expect(paths.size).toBe(pageLinks.length + 1)
  })

  it.each(['/', ...pageLinks.map(([, path]) => path)])(
    'renders %s with the shared layout',
    async (path) => {
      const html = await renderPage(path)
      expect(html).toContain('<header')
      expect(html).toContain('id="main-content"')
      expect(html).toContain('<footer')
      expect(html.match(/<h1(?:\s|>)/g)).toHaveLength(1)
      expect(html).not.toContain('Page not found')
    },
  )

  it.each(news.map((item) => item.slug))(
    'renders the news article %s',
    async (slug) => {
      const html = await renderPage(`/events/${slug}`)
      expect(html).toMatch(/<h1[ >]/)
      expect(html).not.toContain('Story not found')
    },
  )

  it('provides recovery links for missing pages and stories', async () => {
    expect(await renderPage('/missing-page')).toContain('Return to homepage')
    expect(await renderPage('/events/missing-story')).toContain(
      'Back to news &amp; events',
    )
  })

  it('keeps navigation and office links connected to public routes', () => {
    for (const group of navigation) {
      for (const column of group.columns) {
        expect(column.links.length).toBeGreaterThan(0)
        for (const [, path] of column.links) expect(paths.has(path)).toBe(true)
      }
    }
    const officeIds = new Set(officeContacts.map((office) => office.id))
    for (const office of officeContacts) {
      expect(office.email ?? '').not.toMatch(/^(postmaster|noreply)@/)
      if (office.path) expect(paths.has(office.path)).toBe(true)
    }
    for (const [path, ids] of Object.entries(pageOfficeIds)) {
      expect(paths.has(path)).toBe(true)
      for (const id of ids) expect(officeIds.has(id)).toBe(true)
    }
  })
})
