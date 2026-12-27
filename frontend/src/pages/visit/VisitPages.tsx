import { ArrowUpRight, Phone } from 'lucide-react'
import { Band, Button, Facts, Faq, Notice, PageHead, Rows, TextLink, officialSite } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import { OfficeDirectory } from '@/components/contact/OfficeContacts'
import OpenStatus from '@/components/contact/OpenStatus'
import { reception } from '@/data/officeContacts'
import { libraryPlaces } from '@/data/libraries'
import SocialLinks from '@/components/contact/SocialLinks'
import { siteConfig } from '@/config/site'
import LibraryScene from '@/components/ui/LibraryScene'
import { libraryAtDusk, libraryByDay, libraryPicture } from '@/data/pictures'

export function ContactPage() {
  return (
    <div className="contact">
      <PageHead title="Come in, call or write" here="Contact" lead="Constitution Avenue, G-5/3, Islamabad." />
      <section className="contact-hours">
        <div className="wrap">
          <div data-tone="night">
            <OpenStatus />
            <dl className="hours">
              <div><dt>Monday to Saturday</dt><dd>8 AM to 9 PM</dd></div>
              <div><dt>Daily break</dt><dd>1 to 1:30 PM</dd></div>
              <div><dt>Friday break</dt><dd>12:30 to 2 PM</dd></div>
              <div><dt>Sunday</dt><dd>Closed</dd></div>
            </dl>
            <p className="small">Call before a long journey. Hours can change on public holidays.</p>
          </div>
          <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" data-cursor="Map">
            <Photo picture={libraryByDay} sizes="(max-width: 900px) 100vw, 55vw" />
            <span>Open in Google Maps <ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
      </section>
      <section className="main-line" data-tone="gold" aria-labelledby="main-line-title">
        <div className="wrap">
          <div>
            <h2 id="main-line-title">Main public number</h2>
            <p>Reception and Security Office, for general enquiries. Also for help during holidays, emergencies and Library closures.</p>
          </div>
          <a href={'tel:+9251' + reception}><Phone aria-hidden="true" />+92 51 {reception}</a>
        </div>
      </section>
      <Band title="Find the right office"><OfficeDirectory /></Band>
      <Band title="Say something" look="split" tone="gold">
        <div className="actions"><Button to="/feedback">Send feedback or a complaint</Button></div>
        <SocialLinks />
      </Band>
      <Band title="Common questions" look="split" tone="mist">
        <Faq
          items={[
            { question: 'When is the Library open?', answer: <p>Monday to Saturday, 8 AM to 9 PM, with a break from 1 to 1:30 PM. On Friday the break is from 12:30 to 2 PM. It is closed on Sunday.</p> },
            { question: 'Who can use it?', answer: <p>The Library serves citizens and foreigners residing in Islamabad. The membership rules explain who can join.</p> },
            { question: 'Can I bring my child?', answer: <p>Yes. The children’s library is for ages 7 to 13 and opens Monday to Saturday, 8:30 AM to 4:30 PM.</p> },
            { question: 'Is there internet and photocopying?', answer: <p>The published reader services include photocopying, microfilming and internet access for eligible members.</p> },
          ]}
        />
      </Band>
      <LibraryScene title="Bring your curiosity" text="Send your membership application before you come." to="/membership" button="Membership" />
    </div>
  )
}

const floors = [
  ['Second floor', ['General stacks', '14 research rooms']],
  ['First floor', ['Online catalogue', 'Reading halls', 'Manuscripts & rare books', 'Seminar room', 'Offices']],
  ['Ground floor', ['Reception', 'Digital information', 'ISBN agency', 'Model Children Library', 'Acquisition', 'Canteen']],
  ['Basement', ['Serials Division', 'Books & newspapers delivery', 'Utilities', 'Telephone exchange']],
] as const

export function BuildingPage() {
  return (
    <div className="building">
      <PageHead title="Four floors of quiet" here="Inside the building" lead="A white building with a wide arch, designed for books and opened to readers in 1993." photo={libraryByDay} />
      <Band title="What is where" tab="Floors">
        <ol className="cutaway">
          {floors.map(([name, rooms]) => (
            <li key={name} data-reveal>
              <h3>{name}</h3>
              <ul>{rooms.map((room) => <li key={room}>{room}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Band>
      <Band title="The building in figures" look="split" tab="In figures" tone="gold">
        <Facts items={[['Covered area in square feet', '168,844'], ['Reading seats', '500'], ['Research rooms', '14'], ['Auditorium seats, approximately', '400']]} />
      </Band>
      <Band title="Plan around it" look="split" tab="Plan">
        <Rows
          items={[
            ['Hours and directions', 'When we open, when we pause and how to find us.', '/contact'],
            ['Children’s library', 'On the ground floor, for ages 7 to 13.', '/children-library'],
            ['Manuscripts and rare books', 'On the first floor. Write before you visit.', '/rare-books'],
          ]}
        />
      </Band>
    </div>
  )
}

const community = [
  ['National Library of Pakistan', 'Constitution Avenue', 'G-5'],
  ['Islamabad Public Library', '9th Avenue', 'H-9'],
  ['Children Library', '9th Avenue', 'H-9'],
  ['Quaid Public Library', 'Fatima Jinnah Park', 'F-9'],
  ['Islamabad Community Library', 'F-11 Markaz', 'F-11'],
  ['Islamabad Community Library', 'Near Iqbal Hall', 'G-7'],
  ['Islamabad Community Library', 'Street 9', 'G-8/2'],
  ['Islamabad Community Library', 'G-11 Markaz', 'G-11'],
  ['Islamabad Community Library', 'I-8 Markaz', 'I-8'],
  ['Islamabad Community Library', 'Street 57', 'I-10/1'],
] as const

export function CommunityLibrariesPage() {
  return (
    <>
      <PageHead title="A library near you" here="Community libraries" lead="Ten libraries across the sectors of Islamabad, as listed by the National Library." />
      <Band>
        <ul className="sectors">
          {community.map(([name, street, sector]) => (
            <li key={street + sector} data-reveal><strong>{sector}</strong><div><h2>{name}</h2><p>{street}</p></div></li>
          ))}
        </ul>
        <Notice>Check the address and opening times before you visit.</Notice>
        <div className="actions"><Button to={officialSite + 'isb_public_library.html'} look="quiet">Published directory</Button></div>
      </Band>
    </>
  )
}

export function IslamabadPublicLibraryPage() {
  return (
    <>
      <PageHead title="The city’s own library" here="Islamabad Public Library" lead="Opened to residents on 1 July 1996, when the Central Secretariat Library became the Islamabad Public Library." photo={libraryPicture('students/study-group.webp', 'Readers working among full shelves')} />
      <Band>
        <Facts items={[['Books recorded in its published history', '34,000'], ['Year it opened to the public', '1996']]} />
      </Band>
      <Band title="Joining and borrowing" look="panel" tone="gold">
        <div className="columns">
          <section><h3>Security fee</h3><p>The published rules set a security fee of Rs. 500 and yearly renewal.</p></section>
          <section><h3>Who is exempt</h3><p>Government servants and senior citizens do not pay the fee under those rules.</p></section>
          <section><h3>Students</h3><p>College and university students bring a recommendation from their institution.</p></section>
        </div>
        <Notice title="Rules can change">Confirm the present fee, address and hours with the library.</Notice>
        <div className="actions">
          <Button to={officialSite + 'Islamabad%20_pub_lib.html'} look="quiet">Published rules and history</Button>
          <Button to="/community-libraries" look="quiet">Community libraries</Button>
        </div>
      </Band>
    </>
  )
}

export function LibraryDirectoryPage() {
  return (
    <>
      <PageHead title="Libraries across Pakistan" here="Library directory" lead="Look up libraries by province in the Electronic Directory of Libraries in Pakistan.">
        <Button to={officialSite + 'visual_search.html'}>Open the directory</Button>
      </PageHead>
      <Band title="Nine cities to begin with" tone="mist" look="split" intro="Notable public libraries, from the coast to the mountains.">
        <Faq
          items={libraryPlaces.flatMap(({ city, libraries }) =>
            libraries.map((library) => ({
              question: `${library.name}, ${city}`,
              answer: <><p>{library.text}</p><TextLink to={library.source}>Source</TextLink></>,
            })),
          )}
        />
      </Band>
      <Band title="Closer to Islamabad" look="split" tone="mist">
        <Rows items={[['Community libraries', 'Ten libraries listed by sector.', '/community-libraries'], ['Islamabad Public Library', 'Membership, history and borrowing.', '/islamabad-public-library'], ['Cultures of Pakistan', 'Read about each region before you travel.', '/cultures']]} />
      </Band>
    </>
  )
}
