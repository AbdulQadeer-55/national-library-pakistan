import type { CSSProperties } from 'react'
import { Band, Button, PageHead, Rows } from '@/components/ui/Kit'
import { Figure } from '@/components/ui/Photo'
import { resources } from '@/data/library'
import { libraryPicture } from '@/data/pictures'

const amount = (value: string) => Number(value.replace(/[^\d]/g, ''))
const holdings = resources
  .filter(([name]) => name !== 'Total collections')
  .map(([name, value]) => ({ name, value, size: amount(value) }))
  .sort((a, b) => b.size - a.size)
const largest = holdings[0].size

export default function CollectionsPage() {
  return (
    <>
      <PageHead
        title="Half a million ways in"
        here="Collections"
        lead="Books, newspapers, manuscripts, theses and microfilm: the published and handwritten record of Pakistan."
        aside={<Figure picture={libraryPicture('collections/collection-shelves.webp', 'Rows of books on library shelves')} />}
      >
        <Button to="/catalogue">Search the catalogue</Button>
      </PageHead>
      <Band title="What is on the shelves" intro="Each spine is drawn to the number of items it stands for.">
        <ol className="stack">
          {holdings.map(({ name, value, size }, i) => (
            <li key={name} data-reveal style={{ '--size': Math.max(size / largest, 0.004), '--i': i % 7 } as CSSProperties}>
              <span>{name}</span>
              <i aria-hidden="true" />
              <b>{value}</b>
            </li>
          ))}
        </ol>
        <p className="small">Figures from the Library’s published resource inventory. These published categories do not add up to the 500,000 total.</p>
      </Band>
      <Band title="Start somewhere" tone="mist">
        <Rows
          items={[
            ['Manuscripts', 'Turn the pages of the handwritten tradition and open the full catalogue.', '/manuscripts'],
            ['Rare books', 'Early printing, personal libraries, gazettes and census records.', '/rare-books'],
            ['Newspapers & periodicals', 'Bound volumes, current titles and monthly magazines.', '/newspapers'],
            ['National bibliography', 'A yearly record of what Pakistan published, from 1947.', '/bibliography'],
            ['New arrivals', 'Recently added titles.', '/new-arrivals'],
          ]}
        />
      </Band>
    </>
  )
}
