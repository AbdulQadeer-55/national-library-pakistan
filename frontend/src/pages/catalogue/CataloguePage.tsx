import { useState } from 'react'
import type { FormEvent } from 'react'
import { Search } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function CataloguePage() {
  const [query, setQuery] = useState('')

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!query.trim()) return

    const url = new URL('/index.php', siteConfig.catalogueUrl)

    url.searchParams.set('keywords', query.trim())
    url.searchParams.set('search', 'search')

    window.location.assign(url.toString())
  }

  return (
    <section className="site-container py-20 min-h-[60vh]">

      <h1 className="text-5xl mb-6">
        Search the catalogue
      </h1>

      <p className="text-xl mb-10">
        Explore books, authors and publications available
        through the National Library catalogue.
      </p>

      <form onSubmit={handleSearch} className="flex flex-wrap gap-3">

        <label htmlFor="catalogue-query" className="sr-only">
          Search keywords
        </label>

        <input
          id="catalogue-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Enter title, author or keyword"
          required
          className="border border-gray-400 px-5 py-4 flex-1 min-w-0"
        />

        <button type="submit" className="primary-button">
          <Search size={20} />
          Search
        </button>

      </form>
    </section>
  )
}
