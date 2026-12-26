import { Button, Trail } from '@/components/ui/Kit'
import { Figure } from '@/components/ui/Photo'
import { OfficeContacts } from '@/components/contact/OfficeContacts'
import { libraryPicture } from '@/data/pictures'

export default function NewspapersPage() {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Karachi' })
  return (
    <div className="newspaper">
      <div className="wrap">
        <Trail here="Newspapers & periodicals" />
        <header className="newspaper-head">
          <p><span>Islamabad</span><span>{today}</span><span>Serial Division</span></p>
          <h1>The Daily Record</h1>
          <p className="newspaper-sub">Newspapers and periodicals at the National Library of Pakistan</p>
        </header>
        <div className="newspaper-grid">
          <article className="newspaper-lead">
            <h2>56,000 bound volumes keep the nation’s mornings</h2>
            <div className="newspaper-columns">
              <p>Long after a paper has been read, folded and forgotten, someone will need to know what it said. The Library binds the country’s newspapers and keeps them for the student, the lawyer, the historian and the family looking for a name.</p>
              <p>The Serial Division looks after the collection. Its home is in the basement, close to the branch that receives new books and newspapers.</p>
              <p>If you know the title and the date, you have what you need. Send both to the division before you visit and staff can tell you what is available.</p>
            </div>
          </article>
          <Figure picture={libraryPicture('digital-services/book-digitization.webp', 'A printed page being scanned by hand')} />
          <aside>
            <h2>In numbers</h2>
            <dl>
              <div><dt>Current newspaper titles</dt><dd>380</dd></div>
              <div><dt>Magazines and journals each month</dt><dd>1,300</dd></div>
              <div><dt>Bound volumes of the Gazette of Pakistan</dt><dd>1,300</dd></div>
            </dl>
          </aside>
          <article>
            <h2>The Gazette, since 1949</h2>
            <p>Laws, notifications and appointments appear in the Gazette of Pakistan. The Library holds 1,300 bound volumes in sequence.</p>
          </article>
          <article>
            <h2>Publishers: send your copies</h2>
            <p>Newspapers are part of legal deposit. The Delivery of Books and Newspapers Branch receives them.</p>
            <Button to="/legal-deposit" look="quiet">Legal deposit</Button>
          </article>
          <article>
            <h2>Looking for a date?</h2>
            <p>Write with the newspaper’s title, language, city and the dates you need.</p>
            <Button to="/administration/serial-division" look="quiet">Serial Division</Button>
          </article>
        </div>
        <OfficeContacts path="/newspapers" />
      </div>
    </div>
  )
}
