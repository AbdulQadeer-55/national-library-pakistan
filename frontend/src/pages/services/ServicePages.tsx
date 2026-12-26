import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Band, Button, Facts, Go, Notice, PageHead, Rows, SearchField, Steps, officialSite } from '@/components/ui/Kit'
import { Figure } from '@/components/ui/Photo'
import Slideshow from '@/components/ui/Slideshow'
import { OfficeContacts } from '@/components/contact/OfficeContacts'
import { libraryPicture } from '@/data/pictures'

export function LegalDepositPage() {
  return (
    <>
      <PageHead title="One copy, kept for good" here="Legal deposit" lead="When you publish in Pakistan, a copy belongs in the National Library. It is how a country remembers what it wrote." photo={libraryPicture('collections/vintage-books.webp', 'Stacked books with worn page edges')} />
      <Band title="How to deposit" look="split" tab="How to deposit" tone="mist">
        <Steps
          items={[
            ['Choose your best copy', 'The published guidance asks for the best copy of the publication.'],
            ['Send it within 30 days', 'Count from the day of publication.'],
            ['Address it to the branch', 'The Delivery of Books and Newspapers Branch receives books, newspapers and serials.'],
          ]}
        />
        <Notice title="Confirm first">Ask the branch how many copies to send, and how to deposit newspapers and serials.</Notice>
      </Band>
      <Band title="The law behind it" look="split" tab="The law" tone="gold" intro="The Library’s published history names the Copyright Ordinance 1962 and its 1992 amendment as the basis for legal deposit.">
        <Button to={officialSite + 'about_nlp.html'} look="quiet">Official institutional history</Button>
      </Band>
      <Band title="Write to the branch" look="split" tab="Contact"><OfficeContacts path="/legal-deposit" /></Band>
    </>
  )
}

const documents = [
  ['Membership rules', 'Readers', 'PDF', officialSite + 'downloads/membership_rules.pdf'],
  ['Membership application', 'Readers', 'Online form', '/membership'],
  ['Complete manuscripts list', 'Research', 'PDF, 57 pages', '/manuscripts'],
  ['National bibliography, 1947 to 2023', 'Research', 'PDF archive', officialSite + 'booking.html'],
  ['ISBN registration and publication forms', 'Publishers', 'Forms', officialSite + 'isbn_form.html'],
  ['Library rate notices', 'Procurement', 'PDF, quarterly', '/library-rates'],
  ['All official downloads', 'Archive', 'Existing website', officialSite + 'downloads.html'],
] as const

export function DownloadsPage() {
  const [query, setQuery] = useState('')
  const list = documents.filter((item) => item.join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <>
      <PageHead title="Forms and documents" here="Forms & downloads" lead="Everything you can fill in, print or read offline." />
      <Band>
        <SearchField id="doc-filter" label="Search forms and documents" value={query} onChange={setQuery} placeholder="e.g. ISBN" />
        <p role="status" className="small">{list.length} {list.length === 1 ? 'document' : 'documents'}</p>
        <ul className="files">
          {list.map(([name, group, kind, to]) => (
            <li key={name}>
              <Go to={to}>
                <h2>{name}</h2><span>{group}</span><span>{kind}</span>
                {to.startsWith('/') ? <ArrowRight size={20} aria-hidden="true" /> : <ArrowUpRight size={20} aria-hidden="true" />}
              </Go>
            </li>
          ))}
        </ul>
        {!list.length && <p>No documents match. Try “ISBN”, “membership” or “rates”.</p>}
      </Band>
    </>
  )
}

export function RulesPage() {
  return (
    <>
      <PageHead title="A few rules, so everyone can read" here="Library rules" lead="The membership and usage rules set out who can join, what you may bring and how materials are used.">
        <Button to={officialSite + 'downloads/membership_rules.pdf'}>Read the official rules (PDF)</Button>
      </PageHead>
      <Band title="Before you come" look="split" tone="mist">
        <Rows
          items={[
            ['Apply for membership', 'Send your details online, then confirm in person.', '/membership'],
            ['Check the hours', 'Monday to Saturday, 8 AM to 9 PM.', '/contact'],
            ['Reading rare material', 'Contact the Library first about manuscripts and rare books.', '/rare-books'],
          ]}
        />
      </Band>
      <Band title="Questions about the rules" look="split"><OfficeContacts path="/rules" /></Band>
    </>
  )
}

export function ChildrenPage() {
  return (
    <div className="children">
      <PageHead title="Big stories for small readers" here="Children’s library" lead="A room of their own, with picture books, science, Islamic stories, computers and time for storytelling." tone="gold" photo={libraryPicture('facilities/young-readers.webp', 'Young readers with books at a table')}>
        <Button to="/contact">Ask about joining</Button>
      </PageHead>
      <Band>
        <Facts items={[['Books to choose from', '3,000+'], ['Ages', '7–13'], ['Days a week', '6']]} />
      </Band>
      <Band title="What happens here" look="panel" tab="What happens" tone="gold">
        <div className="columns">
          <section><h3>Read</h3><p>Science, technology, Islamic stories and picture books, on shelves a child can reach.</p></section>
          <section><h3>Explore</h3><p>Child-friendly computers support digital learning.</p></section>
          <section><h3>Make and listen</h3><p>The activity room hosts storytelling and educational activities.</p></section>
        </div>
      </Band>
      <Band title="Come along" look="split" tab="Visiting" intro="Monday to Saturday, 8:30 AM to 4:30 PM. Closed on Sunday."><OfficeContacts path="/children-library" /></Band>
    </div>
  )
}

export function NewArrivalsPage() {
  return (
    <>
      <PageHead title="Fresh on the shelf" here="New arrivals" lead="Titles added to the Library recently, listed as they are processed." photo={libraryPicture('heritage/reading-room.webp', 'Full shelves beside a bright reading room')}>
        <Button to={officialSite + 'NewArrivals.html'}>See the current list</Button>
      </PageHead>
      <Band title="Missing something?" look="split" tone="gold">
        <Rows
          items={[
            ['Search the whole catalogue', 'The book may already be here.', '/catalogue'],
            ['Suggest a title', 'Tell us what the Library should acquire.', '/feedback'],
            ['Collection Development', 'The section that selects and acquires material.', '/administration/collection-development'],
          ]}
        />
      </Band>
      <Band title="From the reading rooms">
        <Slideshow label="Library shelves" pictures={[libraryPicture('collections/archive-aisle.webp', 'A lit aisle between tall shelves'), libraryPicture('collections/collection-shelves.webp', 'Rows of books on library shelves'), libraryPicture('heritage/classic-library.webp', 'Wooden shelves around a reading hall')]} />
      </Band>
    </>
  )
}
