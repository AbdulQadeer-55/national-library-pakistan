import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Send, Mail, ShieldCheck } from 'lucide-react'
import '@/styles/feedback.css'
const types = [
  'General enquiry',
  'Suggestion',
  'Complaint',
  'Accessibility issue',
  'Technical issue',
  'Membership or reader services',
  'ISBN or legal deposit',
]
export default function FeedbackPage() {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [success, setSuccess] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    setBusy(true)
    setStatus('')
    setSuccess(false)
    try {
      const tokenResponse = await fetch('/api/feedback.php', {
        credentials: 'same-origin',
        cache: 'no-store',
        signal: controller.signal,
      })
      if (!tokenResponse.ok) throw Error()
      const token = await tokenResponse.json()
      if (typeof token.csrf !== 'string') throw Error()
      const response = await fetch('/api/feedback.php', {
        method: 'POST',
        signal: controller.signal,
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, csrf: token.csrf }),
      })
      const data = await response.json()
      if (!response.ok || data.ok !== true) {
        setStatus(
          typeof data.message === 'string'
            ? data.message
            : 'Unable to send. Please try again later.',
        )
        return
      }
      setSuccess(true)
      setStatus(
        'Your message has been accepted by the mail service. Reference: ' +
          data.reference,
      )
      form.reset()
    } catch {
      setStatus(
        'Online submission is currently unavailable. Please email apstodg@nlp.gov.pk directly.',
      )
    } finally {
      window.clearTimeout(timeout)
      setBusy(false)
    }
  }
  return (
    <>
      <section className="nlp-page-hero">
        <div className="site-container">
          <Link to="/">Home</Link> / Feedback & complaints
          <h1>We are here to listen.</h1>
          <p>Help us improve the National Library experience.</p>
        </div>
      </section>
      <section className="site-container phase9-feedback">
        <form
          onSubmit={submit}
          className="phase9-form"
          aria-busy={busy}
          aria-describedby="feedback-notice"
        >
          <h2>Send your feedback</h2>
          <p id="feedback-notice">Fields marked * are required.</p>
          <div className="phase9-fields">
            <label>
              Full name *
              <input
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
              />
            </label>
            <label>
              Email address *
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            Category *
            <select name="category" required defaultValue="">
              <option value="" disabled>
                Select a category
              </option>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Subject *
            <input name="subject" required minLength={3} maxLength={150} />
          </label>
          <label>
            Message *
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={7}
            />
          </label>
          <div className="phase9-trap" aria-hidden="true">
            <label>
              Leave blank
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="phase9-consent">
            <input type="checkbox" name="consent" value="yes" required />I
            understand my contact details and message will be emailed to the
            responsible library office.
          </label>
          <button className="primary-button" type="submit" disabled={busy}>
            <Send size={18} />
            {busy ? 'Sending…' : 'Submit feedback'}
          </button>
          <p
            id="feedback-status"
            role="status"
            aria-live="polite"
            className={success ? 'phase9-success' : 'phase9-status'}
          >
            {status}
          </p>
        </form>
        <aside className="phase9-aside">
          <Mail size={30} />
          <h2>Director General’s office</h2>
          <p>
            Feedback, enquiries and complaints are routed to the designated
            email address.
          </p>
          <a href="mailto:apstodg@nlp.gov.pk">apstodg@nlp.gov.pk</a>
          <hr />
          <ShieldCheck size={30} />
          <h3>Protect your privacy</h3>
          <p>
            Please avoid confidential documents, passwords or identity numbers.
            No attachments are accepted.
          </p>
          <Link to="/privacy">Privacy information</Link>
          <hr />
          <Link to="/contact">View email and telephone directory</Link>
        </aside>
      </section>
    </>
  )
}
