import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Band, Button, PageHead } from '@/components/ui/Kit'
import Slideshow from '@/components/ui/Slideshow'
import { libraryPicture } from '@/data/pictures'

const books = [
  { title: 'Rare books', count: '10,000', unit: 'volumes', text: 'Early and uncommon printed books, kept on the first floor.', to: '/administration/rare-books', link: 'Ask the section', w: 78, h: 96 },
  { title: 'Personal collections', count: '12,000', unit: 'volumes', text: 'Whole libraries given by scholars and writers, among them the 1,806 volumes of the poet Hafeez Hoshiarpuri.', to: '/collections', link: 'All collections', w: 92, h: 88 },
  { title: 'Gazette of Pakistan', count: '1,300', unit: 'bound volumes', text: 'The official record of the state, kept in sequence since 1949.', to: '/newspapers', link: 'Newspapers and periodicals', w: 70, h: 100 },
  { title: 'Census report of India, 1911–33', count: '48,000', unit: 'microfiche', text: 'Pre-partition census reports preserved on microfiche.', to: '/administration/rare-books', link: 'Ask to consult', w: 62, h: 82 },
  { title: 'Ph.D. theses', count: '6,000', unit: 'theses', text: 'Doctoral research deposited with the Library.', to: '/catalogue', link: 'Search the catalogue', w: 84, h: 93 },
  { title: 'International deposits', count: '5,832', unit: 'publications', text: 'Publications received through international deposit.', to: '/collections', link: 'All collections', w: 66, h: 86 },
  { title: 'Books on CD and DVD', count: '2,200', unit: 'discs', text: 'Works held on disc, alongside the Library’s printed books.', to: '/administration/digital-information', link: 'Digital Information Division', w: 54, h: 78 },
] as const

function Shelf() {
  const [open, setOpen] = useState(0)
  const book = books[open]
  return (
    <div className="shelf">
      <div className="shelf-books" role="group" aria-label="Choose a collection">
        {books.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === open}
            onClick={() => setOpen(i)}
            data-tone={i}
            style={{ '--w': item.w, '--h': item.h } as CSSProperties}
          >
            <span>{item.title}</span>
          </button>
        ))}
      </div>
      <div className="shelf-page" key={book.title} aria-live="polite">
        <p className="shelf-count"><strong>{book.count}</strong> {book.unit}</p>
        <h3>{book.title}</h3>
        <p>{book.text}</p>
        <Button to={book.to} look="quiet">{book.link}</Button>
      </div>
    </div>
  )
}

export default function RareBooksPage() {
  return (
    <div className="rare-books">
      <PageHead title="Rare books and special collections" here="Rare books" lead="Pull a volume from the shelf to see what stands behind it." />
      <section className="shelf-band"><div className="wrap"><Shelf /></div></section>
      <Band title="Old paper, close up" tab="Close up">
        <Slideshow
          label="Antique books"
          pictures={[
            libraryPicture('bindings/tie-1600.webp', 'Stamped leather binding closed with a tie', 1600, 1909),
            libraryPicture('collections/rare-books-detail.webp', 'Leather bindings with handwritten labels', 1280, 1600),
            libraryPicture('collections/antique-display.webp', 'An ornamented book open among old bindings', 1200, 1600),
            libraryPicture('bindings/leather-1600.webp', 'A flap binding, worn smooth by hands', 1600, 1373),
            libraryPicture('collections/vintage-books.webp', 'Worn page edges of old volumes'),
            libraryPicture('digital-services/book-digitization.webp', 'A page being scanned by hand'),
          ]}
        />
      </Band>
      <Band title="Handle with care" look="split" tab="Care" tone="gold">
        <ul className="plain-list">
          <li>Write ahead and ask what can be shown on the day you visit.</li>
          <li>Use a pencil. Ink and food stay outside.</li>
          <li>Ask staff before taking photographs or copies.</li>
        </ul>
        <p className="small">General advice for handling old books. The Library’s own rules apply on the day.</p>
        <div className="actions"><Button to="/administration/rare-books">Contact the section</Button><Button to="/manuscripts" look="quiet">Manuscripts</Button></div>
      </Band>
    </div>
  )
}
