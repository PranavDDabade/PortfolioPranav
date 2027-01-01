import { useState } from 'react'
import type { FormEvent } from 'react'
import { CONTACT_FORM_URL } from '../config'
import { emailContactMessage } from '../lib/api'

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'failed'

/**
 * Emails the message through Formspree. If CONTACT_FORM_URL is empty, it opens the visitor's
 * email app with the message filled in instead.
 */
export default function ContactForm({ email }: { email: string }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const direct = Boolean(CONTACT_FORM_URL)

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
      await emailContactMessage({ ...form, _gotcha: trap })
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
    <form onSubmit={handleSubmit} className="form frost">
      <label>
        Your name
        <input name="name" required autoComplete="name" value={form.name} onChange={set('name')} />
      </label>
      <label>
        Your email
        <input name="email" type="email" required autoComplete="email" spellCheck={false} value={form.email} onChange={set('email')} />
      </label>
      <label>
        Message
        <textarea name="message" required rows={5} value={form.message} onChange={set('message')} />
      </label>
      {/* Hidden from people. Bots fill it in, and Formspree then drops the message. */}
      <input
        name="_gotcha"
        value={trap}
        onChange={(event) => setTrap(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        hidden
      />
      <div>
        <button type="submit" disabled={status === 'sending'} className="button button-sun">
          {status === 'sending' ? 'Sending…' : direct ? 'Send message' : 'Continue in your email app'}
        </button>
        <p role="status" className="form-status">
          {status === 'sent' && 'Your message was sent. Thanks for writing.'}
          {status === 'mail' &&
            `Your email app should open with the message ready to send. If it doesn’t, write to ${email}.`}
          {status === 'failed' && (
            <span>
              Your message wasn’t sent. <a href={mailto}>Send it by email instead</a>. What you wrote is kept.
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
