import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Band, Button, PageHead, SearchField } from '@/components/ui/Kit'
import { cultures } from '@/data/cultures'
import { folios } from '@/data/folios'
import { pageLinks } from '@/data/navigation'
import { photoCredits } from '@/data/photoCredits'
import { regionPictures } from '@/data/pictures'

export function SiteDirectoryPage() {
  const [query, setQuery] = useState('')
  const list = pageLinks
    .filter(([name, path]) => path !== '/site-directory' && name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort(([a], [b]) => a.localeCompare(b))
  return (
    <>
      <PageHead title="Every page, A to Z" here="Site directory" />
      <Band>
        <SearchField id="page-filter" label="Filter pages" value={query} onChange={setQuery} placeholder="e.g. membership" />
        <ul className="index-list">{list.map(([name, path]) => <li key={path}><Link to={path}>{name}<ArrowRight size={17} aria-hidden="true" /></Link></li>)}</ul>
        {!list.length && <p role="status">No page has that name.</p>}
      </Band>
    </>
  )
}
export function PrivacyPage() {
  return (
    <>
      <PageHead title="Your details, handled with care" here="Privacy" lead="What this website asks for, and why." />
      <Band>
        <div className="prose">
          <h2>Feedback and membership forms</h2>
          <p>The feedback form asks for your name, email address, category and message. The membership form also asks for your city and occupation, and optionally your phone number, institution and reading interests.</p>
          <p>Your details are sent by email to the office of the Director General so the Library can reply or handle your application. This website keeps no copy of your message.</p>
          <h2>What to leave out</h2>
          <p>Never send CNIC numbers, passwords or confidential documents through these forms.</p>
          <h2>Preferences</h2>
          <p>If you choose reduced motion, that choice is stored in your own browser.</p>
          <p className="small">A final retention and access policy needs institutional approval.</p>
        </div>
        <div className="actions"><Button to="/feedback">Ask a question</Button></div>
      </Band>
    </>
  )
}
export function AccessibilityPage() {
  return (
    <>
      <PageHead title="Made for every reader" here="Accessibility" lead="You should be able to use this website with a keyboard, a screen reader, large text or no animation at all." />
      <Band>
        <div className="prose">
          <h2>What we do</h2>
          <p>Menus, slideshows, the manuscript viewer and the organogram work from the keyboard. Moving pictures can be paused, and animation stops when your device asks for reduced motion.</p>
          <h2>What is not finished</h2>
          <p>The website has not yet been formally certified against an accessibility standard, and some linked PDFs may be hard to read with a screen reader.</p>
        </div>
        <div className="actions"><Button to="/feedback">Report a problem</Button></div>
      </Band>
    </>
  )
}
export function PhotoCreditsPage() {
  return (
    <>
      <PageHead title="The people behind the pictures" here="Photo credits" lead="Photographs of Pakistan come from Wikimedia Commons contributors and were cropped and colour-graded for this website." />
      <Band>
        <div className="credits">
          {cultures.map((culture) => (
            <section key={culture.slug}>
              <h2>{culture.name}</h2>
              <ul>{regionPictures(culture.slug).map((picture) => (
                <li key={picture.id}><a href={picture.source} target="_blank" rel="noopener noreferrer">{picture.alt}</a> by {picture.credit}, <a href={picture.licenseUrl} target="_blank" rel="noopener noreferrer">{picture.license}</a></li>
              ))}</ul>
            </section>
          ))}
          <section>
            <h2>The Library and its events</h2>
            <p>Event photographs were published by the National Heritage &amp; Culture Division, Radio Pakistan and the Library, and are credited on each story. The dusk view on the homepage is an illustration, and the 3D building is a model drawn for this website.</p>
          </section>
          <section>
            <h2>Relief map</h2>
            <p>Elevation from <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener noreferrer">Terrain Tiles</a>, which combine SRTM, GMTED2010 and ETOPO1 data courtesy of the U.S. Geological Survey and NOAA. Rivers from <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>. The map shows land and water, not boundaries.</p>
          </section>
          <section>
            <h2>Manuscript folios</h2>
            <ul>{folios.map(({ picture, title }) => <li key={picture.id}><a href={picture.source} target="_blank" rel="noopener noreferrer">{title}</a>, {picture.credit}, {picture.license}</li>)}</ul>
          </section>
          <section>
            <h2>Illustrative photographs</h2>
            <p>These show other libraries and readers, not the National Library.</p>
            <ul>{Object.entries(photoCredits).filter(([path]) => !path.startsWith('manuscripts/')).map(([path, info]) => <li key={path}><a href={info.source} target="_blank" rel="noopener noreferrer">{info.caption.replace('; illustrative', '')}</a> by {info.credit}, {info.license}</li>)}</ul>
          </section>
        </div>
      </Band>
    </>
  )
}
export function NotFoundPage() {
  return <PageHead title="Page not found" lead="This page may have moved. Try the search, or start again from the homepage."><Button to="/">Return to homepage</Button><Button to="/site-directory" look="quiet">Every page</Button></PageHead>
}
