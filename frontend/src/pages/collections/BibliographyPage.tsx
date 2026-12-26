import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Band, Button, PageHead, SearchField, officialSite } from '@/components/ui/Kit'
import { OfficeContacts } from '@/components/contact/OfficeContacts'

const editions = ['1947–1961', '1963–1964', '1969', ...Array.from({ length: 52 }, (_, i) => String(1972 + i))]

export default function BibliographyPage() {
  const [query, setQuery] = useState('')
  const wanted = query.trim()
  const matches = editions.filter((year) => year.includes(wanted))
  return (
    <>
      <PageHead title="Every year, bound" here="National bibliography" lead="The Pakistan National Bibliography records what the country published, edition by edition, from 1947 to 2023.">
        <Button to={officialSite + 'booking.html'}>Open the PDF archive</Button>
      </PageHead>
      <Band className="bibliography">
        <SearchField id="bib-filter" label="Find an edition by year" value={query} onChange={setQuery} placeholder="e.g. 1985" />
        <p role="status" className="small">{matches.length} {matches.length === 1 ? 'edition' : 'editions'}</p>
        <ol className="spines">
          {editions.map((year, i) => (
            <li key={year} data-off={Boolean(wanted) && !year.includes(wanted)} style={{ '--h': 78 + ((i * 37) % 22), '--i': i } as CSSProperties} data-tone={(i * 5) % 4}>
              <span>{year}</span>
            </li>
          ))}
        </ol>
        {!matches.length && <p>No edition matches that year. The series runs from 1947 to 2023.</p>}
      </Band>
      <Band title="Compiled by the Bibliographical Unit" look="split" tone="gold">
        <OfficeContacts path="/bibliography" />
      </Band>
    </>
  )
}
