import { useState } from 'react'
import type { FormEvent } from 'react'
import { Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from '@/components/ui/Kit'
import { feedbackCategories } from '@/data/feedback'
import { sendMessage } from '@/lib/sendMessage'
import type { Message } from '@/lib/sendMessage'

export default function FeedbackPage() {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [success, setSuccess] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form)) as unknown as Message
    setBusy(true)
    setStatus('')
    const outcome = await sendMessage(values)
    setBusy(false)
    setSuccess(outcome.ok)
    if (outcome.ok) {
      setStatus('Thank you. Your message has been accepted. Reference: ' + outcome.reference)
      form.reset()
    } else setStatus(outcome.reason)
  }
  return (
    <>
      <PageHead title="Tell us how we did" here="Feedback & complaints" lead="Questions, praise and complaints all go to the Director General’s office." />
      <section className="band">
        <div className="wrap split-form">
          <form onSubmit={submit} className="form-panel" aria-busy={busy}>
            <div className="form-grid">
              <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label>Category
                <select name="category" required defaultValue="">
                  <option value="" disabled>Choose a category</option>
                  {feedbackCategories.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>Subject<input name="subject" required minLength={3} maxLength={150} /></label>
              <label className="wide">Message<textarea name="message" required minLength={10} maxLength={3000} rows={7} /></label>
            </div>
            <label className="trap" aria-hidden="true">Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <label className="choice consent"><input type="checkbox" name="consent" value="yes" required /><span>I understand my contact details and message will be emailed to the responsible office.</span></label>
            <div className="form-actions">
              <button className="button button-solid" type="submit" disabled={busy}><span>{busy ? 'Sending…' : 'Submit feedback'}</span><i aria-hidden="true"><Send size={17} /></i></button>
            </div>
            <p role="status" aria-live="polite" className="form-status" data-ok={success}>{status}</p>
          </form>
          <aside className="side-note">
            <h2>Prefer email?</h2>
            <p>Write to <a href="mailto:feedback@nlp.gov.pk">feedback@nlp.gov.pk</a>.</p>
            <h2>Keep it safe</h2>
            <p>Please leave out CNIC numbers, passwords and confidential documents. <Link to="/privacy">How we use your details</Link>.</p>
            <h2>Need a department?</h2>
            <p>The <Link to="/contact">contact directory</Link> lists every office.</p>
          </aside>
        </div>
      </section>
    </>
  )
}
