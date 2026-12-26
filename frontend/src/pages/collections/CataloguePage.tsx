import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { Rise } from '@/motion/Stage'
import { Band, Go, Rows, Trail } from '@/components/ui/Kit'
import { catalogueSearch, siteConfig } from '@/config/site'

const ideas = ['Allama Iqbal', 'Urdu poetry', 'Constitution of Pakistan', 'Gandhara', 'Climate', 'Library science']

export default function CataloguePage() {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return setError('Enter a search term.')
    window.location.assign(catalogueSearch(query))
  }
  return (
    <>
      <section className="catalogue-hero" data-tone="night">
        <div className="wrap">
          <Trail here="Catalogue" />
          <Rise as="h1" text="Search the catalogue" />
          <form onSubmit={search}>
            <label htmlFor="catalogue-query">Title, author, subject or ISBN</label>
            <div>
              <Search size={28} aria-hidden="true" />
              <input id="catalogue-query" type="search" value={query} required aria-describedby="catalogue-help" onChange={(event) => { setQuery(event.target.value); setError('') }} placeholder="What are you looking for?" />
              <button type="submit"><span>Search</span> <ArrowRight size={20} aria-hidden="true" /></button>
            </div>
            {error && <p role="alert">{error}</p>}
          </form>
          <ul className="ideas" aria-label="Search ideas">
            {ideas.map((idea) => <li key={idea}><Go to={catalogueSearch(idea)}>{idea}</Go></li>)}
          </ul>
          <p id="catalogue-help" className="small">
            Results open in the Library’s online public access catalogue (SLiMS). <a href={siteConfig.catalogueUrl}>Go straight to the catalogue</a>.
          </p>
        </div>
      </section>
      <Band title="Not sure what you need?" look="split" tone="mist">
        <Rows
          items={[
            ['Browse the collections', 'See what the Library holds, and how much.', '/collections'],
            ['Published in a certain year', 'Use the National Bibliography.', '/bibliography'],
            ['Handwritten works', 'Look through the manuscripts list.', '/manuscripts'],
            ['Sign in to your account', 'The member area of the online catalogue.', siteConfig.memberUrl],
          ]}
        />
      </Band>
    </>
  )
}
