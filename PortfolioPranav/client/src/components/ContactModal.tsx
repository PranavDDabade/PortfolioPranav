import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { submitContactMessage } from '../lib/api'
import { Mark } from './Mark'

export default function ContactModal({
  open,
  email,
  onClose,
}: {
  open: boolean
  email: string
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setError('')
    const timer = window.setTimeout(() => nameRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await submitContactMessage({
        name,
        email: senderEmail,
        subject: subject || 'Portfolio Inquiry',
        message,
      })
      setSent(true)
      setName('')
      setSenderEmail('')
      setSubject('')
      setMessage('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleResetAndClose() {
    setSent(false)
    setError('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-[var(--ink)]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose()
      }}
    >
      <div className="w-full max-w-lg rounded-[22px] border border-line bg-[var(--cream)] p-6 text-[var(--ink)] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-xs font-medium tracking-[.06em] text-[var(--accent-on-light)] uppercase">
              Direct message
            </p>
            <h2 id="contact-modal-title" className="mt-1 text-2xl font-semibold tracking-tight">
              Write to Pranav
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact form"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-[var(--ink)] transition hover:bg-[var(--card-tint)]"
          >
            <Mark name="close" className="size-4" />
          </button>
        </div>

        {sent ? (
          <div className="py-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--card-tint)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-on-light)] uppercase">
              Message saved
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">
              Thanks for reaching out!
            </h3>
            <p className="mt-2 leading-relaxed text-muted">
              Your inquiry has been stored in the portfolio inbox. You can also email{' '}
              <a href={`mailto:${email}`} className="font-semibold text-[var(--ink)] underline underline-offset-4">
                {email}
              </a>{' '}
              directly anytime.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSent(false)}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line px-5 text-sm font-semibold transition hover:bg-[var(--card-tint)]"
              >
                Send another
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--cream)] transition hover:bg-[#3A0C1E]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">
                Name
                <input
                  ref={nameRef}
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="min-h-11 rounded-xl border border-line bg-white px-3.5 text-sm font-normal text-ink placeholder:text-muted/60"
                />
              </label>

              <label className="grid gap-1.5 text-sm font-semibold">
                Email
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-11 rounded-xl border border-line bg-white px-3.5 text-sm font-normal text-ink placeholder:text-muted/60"
                />
              </label>
            </div>

            <label className="grid gap-1.5 text-sm font-semibold">
              Subject
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration, full-stack role..."
                className="min-h-11 rounded-xl border border-line bg-white px-3.5 text-sm font-normal text-ink placeholder:text-muted/60"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold">
              Message
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about what you're building..."
                className="rounded-xl border border-line bg-white p-3.5 text-sm font-normal text-ink placeholder:text-muted/60"
              />
            </label>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${email}`}
                className="text-xs font-medium text-muted underline underline-offset-4 hover:text-[var(--accent-on-light)]"
              >
                Or open mail app
              </a>
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-[var(--ink)] py-1 pr-1 pl-5 text-sm font-semibold text-[var(--cream)] transition hover:bg-[#3A0C1E] disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send message'}
                <span className="grid size-10 place-items-center rounded-full bg-[var(--accent)] text-[var(--ink)]">
                  <Mark name="arrow" className="size-[18px]" />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
