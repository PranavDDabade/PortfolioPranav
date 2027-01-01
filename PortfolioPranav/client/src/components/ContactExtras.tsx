import { useEffect, useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2500)
    return () => clearTimeout(timer)
  }, [state])

  const copy = () =>
    navigator.clipboard.writeText(email).then(
      () => setState('copied'),
      () => setState('failed')
    )

  return (
    <>
      <button type="button" className="button button-line copy" onClick={() => void copy().catch(() => setState('failed'))}>
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Not copied' : 'Copy'}
        <span className="sr-only"> email address</span>
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' && 'Email address copied'}
        {state === 'failed' && 'The email address could not be copied'}
      </span>
    </>
  )
}

const clock = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' })

/** Filled in by the browser, because the page is built long before it is read. */
export function LocalTime() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = setInterval(tick, 10_000)
    return () => clearInterval(timer)
  }, [])

  return <p className="local-time quiet">{time && `It’s ${time} for me in Sangli, India.`}</p>
}
