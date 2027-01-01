import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { profile } from '../content/site'

const nav = [
  ['Work', '/#work'],
  ['Services', '/#services'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
] as const

export const external = { target: '_blank', rel: 'noreferrer' } as const

export function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const [section, setSection] = useState('')

  // Marks the menu link of the section in the middle of the window.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setSection(entry.target.id)),
      { rootMargin: '-45% 0px -54% 0px' }
    )
    document.querySelectorAll('main section').forEach((element) => seen.observe(element))
    return () => seen.disconnect()
  }, [])

  // The dialog is phone-only, so close it if the window grows past the breakpoint.
  useEffect(() => {
    const wide = window.matchMedia('(width >= 48rem)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  return (
    <header className="site-header">
      <div className="site-top frost">
        <div className="wrap site-bar">
          <a href="/" className="site-name">
            {profile.name}
          </a>
          <nav aria-label="Main" className="site-nav">
            {nav.map(([title, href]) => (
              <a
                key={href}
                href={href}
                className="nav-link"
                aria-current={section && href === `/#${section}` ? 'location' : undefined}
              >
                {title}
              </a>
            ))}
          </nav>
          <a href={profile.resume} {...external} className="button button-line site-resume">
            Resume
            <NewTab />
          </a>
          <button
            type="button"
            className="button button-line site-menu-button"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => {
              menu.current?.showModal()
              setOpen(true)
            }}
          >
            Menu
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="wrap site-bar">
          <span className="site-name">{profile.name}</span>
          <button type="button" className="button button-sun" onClick={() => menu.current?.close()}>
            Close
          </button>
        </div>
        <nav aria-label="Main" className="wrap menu-links">
          {nav.map(([title, href]) => (
            <a key={href} href={href} onClick={() => menu.current?.close()}>
              {title}
            </a>
          ))}
          <a href={profile.resume} {...external}>
            Resume
            <NewTab />
          </a>
        </nav>
      </dialog>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>
          {profile.name}, {profile.place}
        </p>
        <ul className="footer-links">
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
          <li>
            <a href={profile.github} {...external}>
              GitHub
              <NewTab />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} {...external}>
              LinkedIn
              <NewTab />
            </a>
          </li>
          <li>
            <a href={profile.resume} download={profile.resumeFile}>
              Download resume (PDF)
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
