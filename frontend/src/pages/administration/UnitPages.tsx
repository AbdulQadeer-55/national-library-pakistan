import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { OfficeContacts } from '@/components/contact/OfficeContacts'
import { Band, Button, PageHead, TextLink } from '@/components/ui/Kit'
import { Icon, iconFor } from '@/components/ui/Icon'
import Slideshow from '@/components/ui/Slideshow'
import { DeveloperCard } from '@/pages/about/AboutPages'
import { organization, reportingPath } from '@/data/organization'
import { libraryPicture } from '@/data/pictures'
import { sections } from '@/data/sections'
import { unitPhotos, unitPosts, unitWork } from '@/data/units'

const wings = [
  ['Administration', 'Runs the institution', [['Director General office', '/dg-office', 'Leads the Library.']]],
  ['Technical Services Wing', 'Builds and protects the collection', [['ISBN Agency', '/isbn', 'Numbers for every Pakistani publisher.']]],
  ['Readers Services Wing', 'Opens the collection to you', []],
] as const

export function AdministrationPage() {
  return (
    <>
      <PageHead title="Three wings, one library" here="Departments" lead="Find the section you need, meet its work and write to it directly.">
        <Button to="/administration/organizational-structure">Open the organogram</Button>
      </PageHead>
      <div className="wings">
        {wings.map(([wing, purpose, extra], i) => (
          <section key={wing} data-tone={(['mist', 'white', 'gold'] as const)[i]}>
            <div className="wrap">
              <div><h2>{wing}</h2><p>{purpose}</p></div>
              <ul>
                {extra.map(([name, path, text]) => <li key={path}><Link to={path}><Icon name={iconFor(path)} size={40} /><h3>{name}</h3><p>{text}</p></Link></li>)}
                {sections.filter((section) => section[2] === wing).map(([name, slug]) => (
                  <li key={slug}><Link to={'/administration/' + slug}><Icon name={iconFor('/administration/' + slug)} size={40} /><h3>{name}</h3><p>{unitWork[slug].lead}</p></Link></li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export function UnitPage({ slug }: { slug: string }) {
  const index = sections.findIndex((section) => section[1] === slug)
  const [name, , wing] = sections[index]
  const previous = sections[(index + sections.length - 1) % sections.length]
  const next = sections[(index + 1) % sections.length]
  const work = unitWork[slug]
  const line = unitPosts[slug] ? reportingPath(organization, unitPosts[slug]) : []
  return (
    <div className="unit">
      <PageHead title={name} lead={work.lead} crumbs={[['Departments', '/administration']]} />
      <section className="unit-body">
        <div className="wrap">
          <Slideshow label={`Photographs: ${name}`} pictures={unitPhotos[slug].map(([path, alt]) => libraryPicture(path, alt))} />
          <div className="unit-side">
            <h2>What it looks after</h2>
            <ul className="plain-list">{work.points.map((point) => <li key={point}>{point}</li>)}</ul>
            {line.length > 0 && (
              <>
                <h2>Reporting line</h2>
                <ol className="reporting">{line.map((post) => <li key={post.id}>{post.title}{post.unit && <small>{post.unit}</small>}</li>)}</ol>
                <TextLink to="/administration/organizational-structure">Full organogram</TextLink>
              </>
            )}
          </div>
        </div>
      </section>
      <Band title="Contact the section" look="split" tone="mist"><OfficeContacts path={'/administration/' + slug} /></Band>
      {slug === 'computer-section' && <Band className="developer-band"><DeveloperCard /></Band>}
      <nav className="unit-next wrap" aria-label="Other departments">
        <Link to={'/administration/' + previous[1]}><ArrowLeft size={22} aria-hidden="true" /><span><small>Previous</small>{previous[0]}</span></Link>
        <Link to={'/administration/' + next[1]}><span><small>Next</small>{next[0]}</span><ArrowRight size={22} aria-hidden="true" /></Link>
      </nav>
      <p className="sr-only">Part of {wing}</p>
    </div>
  )
}
