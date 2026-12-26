import { useState } from 'react'
import { Band, Button, Facts, Faq, PageHead, Steps, officialSite } from '@/components/ui/Kit'
import { OfficeContacts } from '@/components/contact/OfficeContacts'
import { checkIsbn } from '@/lib/isbn'

const parts = [
  ['978', 'Prefix', 'Marks the number as a book.'],
  ['969', 'Pakistan', 'The group number for publishers in Pakistan.'],
  ['0000', 'Publisher', 'Identifies who published it.'],
  ['00', 'Title', 'Identifies the edition and format.'],
  ['2', 'Check digit', 'Catches typing mistakes.'],
] as const

function Checker() {
  const [value, setValue] = useState('')
  const result = checkIsbn(value)
  return (
    <div className="isbn-check">
      <div className="field">
        <label htmlFor="isbn-check">Check an ISBN</label>
        <input id="isbn-check" inputMode="text" autoComplete="off" value={value} onChange={(event) => setValue(event.target.value)} placeholder="978-969-…" />
      </div>
      <p role="status" data-ok={result.valid}>{result.message}</p>
    </div>
  )
}

export default function IsbnPage() {
  return (
    <div className="isbn">
      <PageHead title="Thirteen digits that travel the world" here="ISBN agency" lead="The National Library is Pakistan’s ISBN agency. Register here to give each book its own number.">
        <Button to={officialSite + 'downloads.html'}>Registration forms</Button>
      </PageHead>
      <section className="isbn-anatomy" data-tab="The number" tabIndex={-1}>
        <div className="wrap">
          <ol aria-label="How a Pakistani ISBN is built (sample number)">
            {parts.map(([digits, name, text]) => (
              <li key={name} data-reveal><strong>{digits}</strong><i aria-hidden="true" /><h2>{name}</h2><p>{text}</p></li>
            ))}
          </ol>
          <Checker />
        </div>
      </section>
      <Band title="How to get one" look="split" tab="How to register" tone="mist">
        <Steps
          items={[
            ['Register once', 'First-time publishers and self-publishers complete the registration form.'],
            ['Send the original', 'Sign it, add your organization’s stamp if you have one, and post the hard copy.'],
            ['Request a number for each format', 'Fill in Form 2 separately for the paperback, hardback and e-book.'],
            ['List earlier books', 'Use Form 1, in English or Urdu, for titles you have already published.'],
            ['Stay in touch', 'Allow time for processing, and tell the agency if your contact details change.'],
          ]}
        />
      </Band>
      <Band title="Issuing numbers since 1985" look="split" tab="In numbers" tone="gold" intro="The system was introduced in 1984, when the Library was designated the national agency. Work began on 16 May 1985.">
        <Facts items={[['ISBNs issued, 1985 to 2025', '121,000+'], ['Registered publishers', '≈ 5,000']]} />
      </Band>
      <Band title="Common questions" look="split" tab="Questions" tone="mist">
        <Faq
          items={[
            { question: 'Does each format need its own number?', answer: <p>Yes. Fill in Form 2 separately for the paperback, the hardback and the e-book.</p> },
            { question: 'I publish my own books. Can I register?', answer: <p>Yes. Self-publishers register in the same way as publishing houses.</p> },
            { question: 'What about books I have already published?', answer: <p>List them on Form 1, in English or Urdu.</p> },
            { question: 'What does 969 mean?', answer: <p>It is the group number for publishers in Pakistan.</p> },
          ]}
        />
      </Band>
      <Band title="Talk to the agency" look="split" tab="Contact"><OfficeContacts path="/isbn" /></Band>
    </div>
  )
}
