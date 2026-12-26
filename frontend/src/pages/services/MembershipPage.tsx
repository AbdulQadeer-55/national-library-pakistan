import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Printer, Send } from 'lucide-react'
import { Band, Button, Faq, Notice, PageHead, Rows, Steps, officialSite } from '@/components/ui/Kit'
import { siteConfig } from '@/config/site'
import { membershipCategory } from '@/data/feedback'
import { sendMessage } from '@/lib/sendMessage'

const occupations = ['Student', 'Researcher or scholar', 'Teacher', 'Government employee', 'Professional', 'Senior citizen', 'Parent of a child aged 7 to 13', 'Other']
const subjects = ['Literature', 'History & Pakistan studies', 'Law', 'Science & technology', 'Social sciences', 'Religion & philosophy', 'Competitive examinations', 'Children’s books']
const stages = ['About you', 'Your reading', 'Check and send'] as const
type Details = { name: string; email: string; phone: string; city: string; occupation: string; institution: string; subjects: string[]; note: string }
const blank: Details = { name: '', email: '', phone: '', city: '', occupation: '', institution: '', subjects: [], note: '' }

function Card({ details }: { details: Details }) {
  return (
    <div className="member-card" data-tilt aria-hidden="true">
      <div className="member-card-top">
        <img src={import.meta.env.BASE_URL + 'images/optimized/nlp-logo.webp'} alt="" width={44} height={44} />
        <span>National Library of Pakistan<small lang="ur" dir="rtl">قومی کتب خانہ پاکستان</small></span>
      </div>
      <strong>{details.name || 'Your name'}</strong>
      <dl>
        <div><dt>Reader</dt><dd>{details.occupation || 'Your occupation'}</dd></div>
        <div><dt>City</dt><dd>{details.city || 'Your city'}</dd></div>
      </dl>
      <p>Application preview, not a membership card</p>
    </div>
  )
}

export default function MembershipPage() {
  const [stage, setStage] = useState(0)
  const [details, setDetails] = useState(blank)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [reference, setReference] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const set = <K extends keyof Details>(key: K, value: Details[K]) => setDetails((previous) => ({ ...previous, [key]: value }))
  function move(next: number) {
    setStage(next)
    setProblem('')
    window.requestAnimationFrame(() => heading.current?.focus())
  }
  const summary: [string, string][] = [
    ['Full name', details.name], ['Email', details.email], ['Phone', details.phone], ['City', details.city],
    ['Occupation', details.occupation], ['Institution', details.institution], ['Interests', details.subjects.join(', ')], ['Note', details.note],
  ]
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (stage < 2) return move(stage + 1)
    const website = String(new FormData(event.currentTarget).get('website') ?? '')
    setBusy(true)
    setProblem('')
    const outcome = await sendMessage({
      name: details.name,
      email: details.email,
      category: membershipCategory,
      subject: `Membership application: ${details.name}`.slice(0, 150),
      message: summary.map(([label, value]) => `${label}: ${value || 'Not given'}`).join('\n').slice(0, 3000),
      consent: 'yes',
      website,
    })
    setBusy(false)
    if (outcome.ok) setReference(outcome.reference)
    else setProblem(outcome.reason)
  }
  return (
    <div className="membership">
      <PageHead title="Become a member" here="Membership portal" lead="Tell us who you are and what you read. The reader services team confirms your membership at the Library." aside={<Card details={details} />}>
        <Button to={siteConfig.memberUrl} look="quiet">Already a member? Sign in</Button>
      </PageHead>

      <section className="band membership-apply" data-tab="Apply" tabIndex={-1}>
        <div className="wrap">
          <ol className="progress" aria-label="Application steps">
            {stages.map((name, i) => (
              <li key={name} aria-current={stage === i && !reference ? 'step' : undefined} data-done={i < stage || Boolean(reference)}>
                <i aria-hidden="true">{i < stage || reference ? <Check size={16} /> : i + 1}</i>{name}
              </li>
            ))}
          </ol>
          {reference ? (
            <div className="form-panel" role="status">
              <h2>Your application is on its way</h2>
              <p>Reference: <strong>{reference}</strong>. Keep it, and quote it when you contact or visit us.</p>
              <div className="actions"><Button to="/contact">Hours and directions</Button></div>
            </div>
          ) : (
            <form className="form-panel" onSubmit={submit} ref={form} aria-busy={busy}>
              <h2 ref={heading} tabIndex={-1}>{stages[stage]}</h2>
              {stage === 0 && (
                <div className="form-grid">
                  <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} value={details.name} onChange={(e) => set('name', e.target.value)} /></label>
                  <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} value={details.email} onChange={(e) => set('email', e.target.value)} /></label>
                  <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30} value={details.phone} onChange={(e) => set('phone', e.target.value)} /></label>
                  <label>City<input name="city" autoComplete="address-level2" required maxLength={60} value={details.city} onChange={(e) => set('city', e.target.value)} /></label>
                </div>
              )}
              {stage === 1 && (
                <div className="form-grid">
                  <label>Which describes you best?
                    <select required value={details.occupation} onChange={(e) => set('occupation', e.target.value)}>
                      <option value="" disabled>Choose one</option>
                      {occupations.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <label>Institution or employer (optional)<input maxLength={120} autoComplete="organization" value={details.institution} onChange={(e) => set('institution', e.target.value)} /></label>
                  <fieldset>
                    <legend>What do you like to read?</legend>
                    {subjects.map((item) => (
                      <label key={item} className="choice">
                        <input type="checkbox" checked={details.subjects.includes(item)} onChange={(e) => set('subjects', e.target.checked ? [...details.subjects, item] : details.subjects.filter((x) => x !== item))} />
                        <span>{item}</span>
                      </label>
                    ))}
                  </fieldset>
                  <label className="wide">Anything we should know? (optional)<textarea rows={4} maxLength={1500} value={details.note} onChange={(e) => set('note', e.target.value)} /></label>
                </div>
              )}
              {stage === 2 && (
                <>
                  <dl className="summary">{summary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || 'Not given'}</dd></div>)}</dl>
                  <label className="choice consent"><input type="checkbox" required /><span>I agree that the Library may use these details to handle my application.</span></label>
                </>
              )}
              <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              {problem && (
                <div className="form-problem" role="alert">
                  <p>{problem}</p>
                  <button type="button" className="text-link" onClick={() => window.print()}>Print this application and bring it with you <Printer size={17} aria-hidden="true" /></button>
                </div>
              )}
              <div className="form-actions">
                {stage > 0 && <button type="button" className="button button-quiet" onClick={() => move(stage - 1)}><span>Back</span><i aria-hidden="true"><ArrowLeft size={18} /></i></button>}
                <button type="submit" className="button button-solid" disabled={busy}>
                  <span>{stage < 2 ? 'Continue' : busy ? 'Sending…' : 'Send application'}</span>
                  <i aria-hidden="true">{stage < 2 ? <ArrowRight size={18} /> : <Send size={17} />}</i>
                </button>
              </div>
              <p className="small">Do not enter your CNIC number or any password. We never ask for them online.</p>
            </form>
          )}
        </div>
      </section>

      <Band title="After you apply" look="split" tab="After you apply" tone="mist">
        <Steps
          items={[
            ['We receive your details', 'Your application goes to the Library by email with a reference number.'],
            ['Confirm in person', 'Reader services tell you which documents and fee apply under the current rules.'],
            ['Start reading', 'Use the reading halls and reference service, and follow your account in the online catalogue.'],
          ]}
        />
        <Notice title="Before you travel">Eligibility and fees are set by the Library’s membership rules, which can change. Read them first or call reader services.</Notice>
      </Band>
      <Band title="Common questions" look="split" tab="Questions">
        <Faq
          items={[
            { question: 'Is this my membership card?', answer: <p>No. This form sends your application. Reader services confirm the membership itself at the Library.</p> },
            { question: 'Do I pay online?', answer: <p>No payment is taken on this website. Any fee is set by the Library’s current rules and explained by reader services.</p> },
            { question: 'Can my child join?', answer: <p>Children aged 7 to 13 have their own library. Choose “Parent of a child aged 7 to 13” in the form.</p> },
            { question: 'What if the form does not send?', answer: <p>Print the application from the message that appears and bring it with you, or write to apstodg@nlp.gov.pk.</p> },
          ]}
        />
      </Band>
      <Band title="Good to know" look="split" tab="Rules" tone="gold">
        <Rows
          items={[
            ['Membership rules', 'The published rules, as a PDF.', officialSite + 'downloads/membership_rules.pdf'],
            ['Children’s membership', 'For ages 7 to 13, with their own library and activity room.', '/children-library'],
            ['Reader services', 'Reference help, photocopying, microfilm and internet access.', '/administration/reader-services'],
          ]}
        />
      </Band>
    </div>
  )
}
