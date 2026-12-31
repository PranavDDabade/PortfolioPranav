import { useState } from 'react'
import type { FormEvent } from 'react'
import { CONTACT_FORM_URL } from '../config'
import { emailContactMessage, submitContactMessage } from '../lib/api'

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'failed'

/**
 * Emails the message straight from the page when CONTACT_FORM_URL is set, and also keeps a copy in
 * the admin inbox if the server is running. Without that link it uses the server alone, and without
 * either it opens the visitor's email app with the message filled in.
 */
export default function ContactForm({ email, online }: { email: string; online: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const direct = Boolean(CONTACT_FORM_URL) || online

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    `Message from ${form.name || 'your portfolio'}`
  )}&body=${encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)}`

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (status === 'sending') return
    if (!direct) {
      window.location.href = mailto
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const copy = { ...form, subject: 'Portfolio message' }
      if (CONTACT_FORM_URL) {
        await emailContactMessage({ ...form, _gotcha: trap })
        if (online && !trap) submitContactMessage(copy).catch(() => {})
      } else {
        await submitContactMessage(copy)
      }
      setForm({ name: '', email: '', message: '' })
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const set = (key: keyof typeof form) => (event: { target: { value: string } }) => {
    setForm({ ...form, [key]: event.target.value })
    if (status !== 'sending') setStatus('idle')
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 font-semibold">
          Your name
          <input className="field font-normal" required autoComplete="name" value={form.name} onChange={set('name')} />
        </label>
        <label className="grid gap-2 font-semibold">
          Your email
          <input
            className="field font-normal"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
          />
        </label>
      </div>
      <label className="grid gap-2 font-semibold">
        Message
        <textarea className="field font-normal" required rows={5} value={form.message} onChange={set('message')} />
      </label>
      {/* Hidden from people. Bots fill it in, and Formspree then drops the message. */}
      <input
        name="_gotcha"
        value={trap}
        onChange={(event) => setTrap(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="button button-solid disabled:cursor-default disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : direct ? 'Send message' : 'Continue in your email app'}
        </button>
        <p role="status" className="mt-4 max-w-prose leading-relaxed text-muted empty:hidden">
          {status === 'sent' && 'Your message was sent. Thanks for writing.'}
          {status === 'mail' &&
            `Your email app should open with the message ready to send. If it doesn’t, write to ${email}.`}
          {status === 'failed' && (
            <span>
              Your message wasn’t sent.{' '}
              <a href={mailto} className="link font-semibold text-ink">
                Send it by email instead
              </a>
              . What you wrote is kept.
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
