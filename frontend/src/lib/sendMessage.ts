export type Message = { name: string; email: string; category: string; subject: string; message: string; consent: 'yes'; website?: string }
export type Outcome = { ok: true; reference: string } | { ok: false; reason: string }

const unavailable = 'Online submission is currently unavailable. Please email apstodg@nlp.gov.pk directly.'

/** Sends a message through the Library's mail endpoint (backend/feedback). */
export async function sendMessage(message: Message): Promise<Outcome> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 20000)
  const options: RequestInit = { credentials: 'same-origin', signal: controller.signal }
  try {
    const token = await fetch('/api/feedback.php', { ...options, cache: 'no-store' })
    if (!token.ok) throw Error()
    const { csrf } = await token.json()
    if (typeof csrf !== 'string') throw Error()
    const response = await fetch('/api/feedback.php', {
      ...options,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...message, csrf }),
    })
    const data = await response.json()
    if (!response.ok || data.ok !== true)
      return { ok: false, reason: typeof data.message === 'string' ? data.message : 'Unable to send. Please try again later.' }
    return { ok: true, reference: String(data.reference) }
  } catch {
    return { ok: false, reason: unavailable }
  } finally {
    window.clearTimeout(timeout)
  }
}
