import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { PortfolioData, ProfileData, ProjectItem } from '../types/portfolio'
import { Mark } from './Mark'
import HeartArt from './HeartArt'
import { SplitWords } from './SplitWords'

gsap.registerPlugin(ScrollTrigger)

const nav = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Expertise', '#stack'],
  ['Contact', '#contact'],
] as const

const wrap = 'mx-auto w-full max-w-[1760px] px-5 sm:px-8 xl:px-10'
const mono = 'font-mono text-sm font-medium tracking-[.045em] uppercase'
const headline = 'text-[clamp(2.75rem,6.1vw,6.3rem)] leading-[.94] font-semibold tracking-[-.075em]'
const space = 'py-20 sm:py-27 lg:py-32'

function ArrowLink({
  href,
  children,
  tone = 'dark',
  download,
  external = false,
}: {
  href: string
  children: ReactNode
  tone?: 'light' | 'dark'
  download?: string
  external?: boolean
}) {
  const light = tone === 'light'
  return (
    <a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`group inline-flex min-h-12 items-center justify-between gap-3 rounded-full py-1 pr-1 pl-4 text-sm font-semibold transition ${
        light
          ? 'bg-[var(--cream)] text-[var(--ink)] hover:bg-white'
          : 'bg-[var(--ink)] text-[var(--cream)] hover:bg-[#3A0C1E]'
      }`}
    >
      {children}
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--ink)]">
        <Mark
          name={external ? 'diagonal' : 'arrow'}
          className="size-[18px] transition-transform motion-safe:group-hover:translate-x-0.5"
        />
      </span>
    </a>
  )
}

function ArrowActionButton({
  onClick,
  children,
  tone = 'dark',
}: {
  onClick: () => void
  children: ReactNode
  tone?: 'light' | 'dark'
}) {
  const light = tone === 'light'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-full py-1 pr-1 pl-4 text-sm font-semibold transition ${
        light
          ? 'bg-[var(--cream)] text-[var(--ink)] hover:bg-white'
          : 'bg-[var(--ink)] text-[var(--cream)] hover:bg-[#3A0C1E]'
      }`}
    >
      {children}
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--ink)]">
        <Mark
          name="arrow"
          className="size-[18px] transition-transform motion-safe:group-hover:translate-x-0.5"
        />
      </span>
    </button>
  )
}

function Picture({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string
  alt: string
  className: string
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div className={`${className} grid place-items-center bg-[var(--card-tint)] p-3 text-center text-sm text-[var(--ink)]`}>
      {alt || 'PD'}
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}

function BriefcaseNav({
  className = '',
  onSelect,
}: {
  className?: string
  onSelect?: (href: string) => void
}) {
  return (
    <nav aria-label="Main navigation" className={className}>
      {nav.map(([title, href]) => (
        <a
          key={href}
          href={href}
          onClick={() => onSelect?.(href)}
          className="inline-flex min-h-11 items-center justify-center rounded-full px-3 text-sm font-semibold transition hover:bg-[var(--card-tint)] hover:text-[var(--ink)]"
        >
          {title}
        </a>
      ))}
    </nav>
  )
}

function Hero({ profile }: { profile: ProfileData }) {
  const [menu, setMenu] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const mobileNav = useRef<HTMLDivElement>(null)
  const letters = Array.from(profile.shortName)

  useEffect(() => {
    if (menu) mobileNav.current?.querySelector('a')?.focus()
  }, [menu])

  function movePortrait(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType === 'touch' ||
      !matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)').matches
    )
      return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--portrait-x', `${((event.clientX - left) / width - 0.5) * 20}px`)
    event.currentTarget.style.setProperty('--portrait-y', `${((event.clientY - top) / height - 0.5) * 12}px`)
  }

  function resetPortrait(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty('--portrait-x')
    event.currentTarget.style.removeProperty('--portrait-y')
  }

  return (
    <header data-hero-pin className="p-2 sm:p-3">
      <div className="grid gap-2 overflow-hidden rounded-[22px] bg-[var(--bg-from)] p-2 text-[var(--cream)] lg:min-h-[max(640px,calc(100svh-24px))] lg:grid-cols-[minmax(0,1fr)_clamp(350px,26%,470px)] lg:gap-0 lg:p-3">
        <div
          data-surface="dark"
          onPointerMove={movePortrait}
          onPointerLeave={resetPortrait}
          onPointerCancel={resetPortrait}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menu) {
              setMenu(false)
              button.current?.focus()
            }
          }}
          className="relative isolate -m-2 min-h-[max(515px,73svh)] overflow-hidden rounded-t-[20px] bg-[linear-gradient(135deg,var(--bg-from),var(--bg-to))] [container-type:inline-size] lg:-my-3 lg:-ml-3 lg:mr-0 lg:min-h-full lg:rounded-none"
        >
          <svg
            width="100%"
            height="100%"
            className="pointer-events-none absolute inset-0 z-[1] opacity-15 mix-blend-multiply"
            aria-hidden="true"
          >
            <filter id="hero-grain">
              <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#hero-grain)" />
          </svg>

          <div
            className="pointer-events-none absolute inset-x-[3%] top-[16%] z-[3] sm:top-[14%] lg:inset-x-[5%] lg:top-[15%]"
            style={{ perspective: '900px' }}
          >
            <span aria-hidden="true" className="absolute -top-5 left-1 hidden font-mono text-xs text-[var(--accent)]/85 sm:block">
              &lt;h1&gt;
            </span>
            <h1
              aria-label={profile.shortName}
              className="text-center font-display text-[30.5cqw] leading-[.81] font-extrabold tracking-[-.018em] text-[var(--cream)] uppercase motion-safe:animate-[letter-rise_.85s_cubic-bezier(.16,1,.3,1)_both] lg:text-[28.3cqw]"
            >
              {letters.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  aria-hidden="true"
                  data-hero-letter
                  className="inline-block will-change-[transform,opacity]"
                >
                  {char}
                </span>
              ))}
            </h1>
            <span aria-hidden="true" className="absolute right-0 -bottom-6 hidden font-mono text-xs text-[var(--accent)]/85 sm:block">
              &lt;/h1&gt;
            </span>
          </div>

          <div
            data-hero-photo
            className="pointer-events-none absolute inset-0 z-10 will-change-[transform,opacity] motion-safe:animate-[portrait-rise_.9s_cubic-bezier(.16,1,.3,1)_both]"
          >
            <Picture
              src="/portfolio/pranav-cutout.webp"
              alt={`Illustrated portrait of ${profile.fullName}`}
              eager
              className="absolute bottom-[-1%] left-[52%] h-[73%] w-[min(95%,690px)] max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[8px_3px_0_rgba(46,7,22,0.6)] motion-safe:[transform:translate(var(--portrait-x,0px),var(--portrait-y,0px))] motion-safe:transition-transform motion-safe:duration-300 sm:left-[54%] sm:h-[78%] lg:left-[58%] lg:h-[84%] lg:w-[76%]"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(31,6,16,0.94)_0%,rgba(31,6,16,0.52)_18%,transparent_44%)]"
          />

          <a
            href="#top"
            className="absolute top-5 left-5 z-30 inline-flex min-h-11 items-center gap-3 rounded-full pr-3 text-base font-bold text-[var(--cream)] [text-shadow:0_1px_7px_rgba(31,6,16,0.7)] sm:top-7 sm:left-7"
          >
            <Picture
              src="/portfolio/pranav.webp"
              alt=""
              eager
              className="size-9 rounded-full object-cover object-[50%_27%] ring-2 ring-[var(--cream)]"
            />{' '}
            {profile.shortName}
          </a>

          <button
            ref={button}
            type="button"
            aria-controls="mobile-navigation"
            aria-expanded={menu}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            onClick={() => setMenu(!menu)}
            className="absolute top-5 right-5 z-30 grid size-11 place-items-center rounded-full bg-[var(--cream)] text-[var(--ink)] sm:top-7 sm:right-7 lg:hidden"
          >
            <Mark name={menu ? 'close' : 'menu'} />
          </button>

          <div
            ref={mobileNav}
            id="mobile-navigation"
            hidden={!menu}
            className="absolute top-[4.65rem] right-5 z-30 rounded-2xl bg-[var(--cream)] p-2 text-[var(--ink)] shadow-xl sm:right-7 lg:hidden"
          >
            <BriefcaseNav
              className="grid"
              onSelect={(href) => {
                setMenu(false)
                document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true })
              }}
            />
          </div>

          <div data-hero-ui className="absolute right-4 bottom-6 left-5 z-20 will-change-[transform,opacity] sm:bottom-8 sm:left-8">
            <p className={`${mono} flex items-center gap-3 text-[var(--cream)]`}>
              <span className="h-px w-5 bg-[var(--accent)]" /> {profile.role}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ArrowLink href="#work" tone="light">
                View my work
              </ArrowLink>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-[var(--accent)] underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--cream)]"
              >
                Get in touch
              </a>
            </div>
            <p className="mt-5 hidden text-sm text-[var(--cream)]/90 sm:block">
              {profile.location} <span className="mx-1.5 text-[var(--accent)]">·</span> {profile.remoteNote}
            </p>
          </div>
        </div>

        <aside
          data-hero-aside
          className="relative z-20 flex min-w-0 flex-col rounded-2xl bg-[var(--cream)] px-5 pt-7 pb-4 text-[var(--ink)] will-change-transform sm:px-7 lg:pt-5"
        >
          <BriefcaseNav className="hidden flex-wrap justify-end gap-0.5 lg:flex" />
          <p className="mt-1 max-w-[15em] text-[clamp(1.65rem,2.3vw,2.5rem)] leading-[1.07] font-semibold tracking-[-.05em] text-balance lg:mt-[clamp(26px,6vh,70px)]">
            {profile.heroLeadBeforeName}
            <strong className="font-semibold text-[var(--accent-on-light)]">{profile.heroLeadName}</strong>
            {profile.heroLeadMiddle}
            <strong className="font-semibold text-[var(--accent-on-light)]">{profile.heroLeadHighlight}</strong>
            {profile.heroLeadAfter}
          </p>
          <ul className={`mt-6 grid gap-2.5 text-muted ${mono}`}>
            {profile.heroHighlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[var(--accent-on-light)]" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10 lg:pt-14">
            <p className={`${mono} mb-3 text-muted`}>Résumé</p>
            <div className="rounded-[14px] bg-[var(--card-tint)] p-4">
              <p className="text-lg font-bold tracking-tight">{profile.fullName}</p>
              <p className="mt-1 text-sm leading-5 text-muted">{profile.tagline}</p>
              <div className="mt-4 grid">
                <ArrowLink href={profile.resumeUrl} download="Pranav_Dabade_Resume.pdf">
                  Download CV
                </ArrowLink>
              </div>
            </div>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted hover:text-[var(--accent-on-light)]"
            >
              View PDF · 1 page <Mark name="diagonal" className="size-4" />
            </a>
          </div>
          <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-2 border-t border-line pt-4 lg:mt-5">
            <span className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-on-light)]">
              <i className="size-2 rounded-full bg-[var(--accent-on-light)]" /> {profile.availabilityStatus}
            </span>
            <span className="text-sm text-muted">{profile.availabilityLocation}</span>
          </div>
        </aside>
      </div>
    </header>
  )
}

function ProjectCard({
  project,
  index,
  total,
  isActive,
}: {
  project: ProjectItem
  index: number
  total: number
  isActive: boolean
}) {
  const isLight = index % 2 === 0
  return (
    <article
      data-project-card
      data-surface={isLight ? undefined : 'dark'}
      className={`grid gap-3 rounded-[20px] border p-2.5 transition-[box-shadow,border-color] duration-300 will-change-[transform,filter] lg:sticky lg:top-[12vh] lg:min-h-[min(66svh,670px)] lg:grid-cols-[.79fr_1.21fr] ${
        isLight ? 'border-line bg-white' : 'border-[var(--ink)] bg-[var(--ink)] text-[var(--cream)]'
      } ${
        isActive
          ? 'border-[var(--accent)]/65 shadow-[0_0_0_1px_rgba(245,193,108,0.4),0_22px_50px_-16px_rgba(245,193,108,0.22)]'
          : ''
      }`}
      style={{ transformOrigin: 'top center' }}
    >
      <div className="flex flex-col justify-between gap-8 p-4 sm:p-7">
        <div className={`flex flex-wrap justify-between gap-2 ${mono} ${isLight ? 'text-muted' : 'text-[var(--accent)]'}`}>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span>{project.type}</span>
        </div>
        <div>
          <h3 className="text-[clamp(2.1rem,5.4vw,5rem)] leading-none font-semibold tracking-[-.07em] [overflow-wrap:anywhere]">
            {project.name}
          </h3>
          <p className={`mt-4 max-w-md leading-relaxed ${isLight ? 'text-muted' : 'text-[#EAD7DE]'}`}>
            {project.description}
          </p>
          <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className={`rounded-full border px-3 py-1 text-sm ${
                  isLight ? 'border-line' : 'border-[#5A2438]'
                }`}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <ArrowLink href={project.url} external tone={isLight ? 'dark' : 'light'}>
            View live project
            <span className="sr-only">: {project.name} (opens in a new tab)</span>
          </ArrowLink>
          {project.source && (
            <a
              href={project.source}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4 transition ${
                isLight ? 'hover:text-[var(--accent-on-light)]' : 'hover:text-[var(--accent)]'
              }`}
            >
              Source code <Mark name="diagonal" className="size-4" />
            </a>
          )}
        </div>
      </div>

      <div
        className={`relative order-first grid aspect-[4/3] place-items-center overflow-hidden rounded-[12px] p-[8%] lg:order-none lg:aspect-auto ${
          isLight
            ? 'bg-[radial-gradient(ellipse_at_52%_32%,#F6E3DB,#C98A99)]'
            : 'bg-[radial-gradient(ellipse_at_52%_40%,#6E1632,#2E0716)]'
        }`}
      >
        <div className="w-full overflow-hidden rounded-[10px] shadow-[0_22px_60px_rgba(31,6,16,0.4)]">
          {project.visualType === 'heartArt' ? (
            <HeartArt />
          ) : (
            <Picture
              src={project.image || '/portfolio/cloudvault.webp'}
              alt={project.imageAlt || `${project.name} preview`}
              className="aspect-[1.55] w-full object-cover"
            />
          )}
        </div>
      </div>
    </article>
  )
}

export default function Portfolio({
  data,
  onOpenContact,
}: {
  data: PortfolioData
  onOpenContact: () => void
}) {
  const { profile, projects, skills, experience, education } = data
  const rootRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [activeCardIndex, setActiveCardIndex] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !rootRef.current) return

    // 1. Lenis smooth scroll wired into GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // 2. Fixed top gold scroll progress bar
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        )
      }

      const mm = gsap.matchMedia()

      // Desktop (>= 768px): full pinned hero exit, stacked 3D cards, and perspective reveals
      mm.add('(min-width: 768px)', () => {
        // Hero exit animation (100vh pin)
        const heroPin = rootRef.current?.querySelector<HTMLElement>('[data-hero-pin]')
        const letters = gsap.utils.toArray<HTMLElement>('[data-hero-letter]')
        const photo = rootRef.current?.querySelector<HTMLElement>('[data-hero-photo]')
        const heroUi = rootRef.current?.querySelector<HTMLElement>('[data-hero-ui]')
        const aside = rootRef.current?.querySelector<HTMLElement>('[data-hero-aside]')

        if (heroPin) {
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroPin,
              start: 'top top',
              end: () => `+=${window.innerHeight}`,
              pin: true,
              pinSpacing: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          // Right-hand cream card scrolls away smoothly at 1:1 scroll velocity
          if (aside) {
            heroTl.to(aside, { y: () => -window.innerHeight, ease: 'none' }, 0)
          }

          // Split "PRANAV" letters fan apart horizontally & rotate on Y axis
          const mid = (letters.length - 1) / 2
          letters.forEach((letter, i) => {
            const offset = i - mid
            const rot = offset === 0 ? 0 : Math.sign(offset) * Math.min(25, Math.abs(offset) * 12)
            heroTl.to(
              letter,
              {
                x: offset * 56,
                rotationY: rot,
                opacity: 0,
                ease: 'power1.in',
                duration: 0.85,
              },
              0
            )
          })

          if (photo) {
            heroTl
              .to(photo, { scale: 1.08, y: -32, ease: 'none', duration: 0.72 }, 0)
              .to(photo, { opacity: 0, ease: 'power1.in', duration: 0.45 }, 0.55)
          }

          if (heroUi) {
            heroTl.to(heroUi, { y: -24, opacity: 0, ease: 'power1.in', duration: 0.45 }, 0.52)
          }
        }

        // Stacked 3D project cards
        const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]')
        cards.forEach((card, i) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 35%',
            end: 'bottom 35%',
            onEnter: () => setActiveCardIndex(i),
            onEnterBack: () => setActiveCardIndex(i),
          })

          const nextCard = cards[i + 1]
          if (nextCard) {
            gsap.to(card, {
              scale: 0.92,
              rotateX: -6,
              filter: 'brightness(0.85)',
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 88%',
                end: 'top 14vh',
                scrub: true,
              },
            })
          }
        })

        // Perspective section heading word reveals (About, Expertise, Contact)
        const headings = gsap.utils.toArray<HTMLElement>('[data-reveal-heading]')
        headings.forEach((heading) => {
          const words = heading.querySelectorAll<HTMLElement>('[data-word]')
          if (words.length === 0) return
          gsap.fromTo(
            words,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: heading,
                start: 'top 80%',
                once: true,
              },
            }
          )
        })

        // Perspective content block reveals
        const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal-block]')
        blocks.forEach((block) => {
          gsap.fromTo(
            block,
            {
              rotateX: -12,
              y: 40,
              opacity: 0,
              transformPerspective: 1000,
              transformOrigin: 'top center',
            },
            {
              rotateX: 0,
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 80%',
                once: true,
              },
            }
          )
        })
      })

      // Mobile (< 768px): simplified fade-up reveals only (no pin, no letter split, no 3D tilt)
      mm.add('(max-width: 767px)', () => {
        const simpleTargets = gsap.utils.toArray<HTMLElement>('[data-reveal-heading], [data-reveal-block]')
        simpleTargets.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          )
        })
      })
    }, rootRef)

    return () => {
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [projects.length])

  function handleAnchorClick(event: MouseEvent<HTMLDivElement>) {
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!anchor) return
    const hash = anchor.getAttribute('href')
    if (!hash || hash === '#') return

    const lenis = lenisRef.current
    if (!lenis) return

    event.preventDefault()
    if (hash === '#top') {
      lenis.scrollTo(0, { duration: 1.1 })
      return
    }
    const target = document.querySelector<HTMLElement>(hash)
    if (target) {
      lenis.scrollTo(target, { duration: 1.1 })
    }
  }

  return (
    <div id="top" ref={rootRef} onClick={handleAnchorClick} className="min-h-screen bg-paper text-[var(--ink)]">
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-[var(--accent)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--cream)] focus:p-3"
      >
        Skip to content
      </a>

      <Hero profile={profile} />

      <main id="main" tabIndex={-1}>
        <section className={`${wrap} ${space}`} aria-labelledby="approach">
          <div data-reveal-block className="will-change-[transform,opacity]">
            <p className={`${mono} mb-6 text-[var(--accent-on-light)]`}>{profile.introEyebrow}</p>
            <h2
              id="approach"
              className="max-w-[1060px] text-[clamp(3rem,8vw,8.2rem)] leading-[.93] font-semibold tracking-[-.075em]"
            >
              {profile.introHeadline}{' '}
              <span className="text-muted">{profile.introMutedHeadline}</span>
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2.5 sm:mt-12" aria-label="Technologies">
              {profile.introBadges.map((tool) => (
                <li key={tool} className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
                  {tool}
                </li>
              ))}
            </ul>
            <div className="mt-12 grid gap-6 border-t border-line pt-5 sm:grid-cols-3 lg:mt-16">
              {profile.introPillars.map(({ title, text }) => (
                <div key={title}>
                  <h3 className="mb-2 text-base font-bold">{title}</h3>
                  <p className="max-w-xs leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" tabIndex={-1} className={`${wrap} scroll-mt-6 pb-20 sm:pb-28`}>
          <div
            data-reveal-block
            className="mb-8 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-8 will-change-[transform,opacity]"
          >
            <h2 className={headline}>
              Selected work
              <sup className="relative -top-[.9em] ml-2 font-mono text-[.23em] font-medium tracking-normal text-[var(--accent-on-light)]">
                ({projects.length})
              </sup>
            </h2>
            <p className="max-w-[285px] leading-relaxed text-muted">{profile.workSummary}</p>
          </div>
          <div className="space-y-5" style={{ perspective: '1200px' }}>
            {projects.map((project, index) => (
              <ProjectCard
                key={project._id || project.name}
                project={project}
                index={index}
                total={projects.length}
                isActive={activeCardIndex === index}
              />
            ))}
          </div>
        </section>

        <section id="stack" tabIndex={-1} className="scroll-mt-6 bg-[var(--card-tint)]">
          <div className={`${wrap} ${space}`}>
            <p className={`${mono} mb-5 text-[var(--accent-on-light)]`}>02 / Expertise</p>
            <h2
              data-reveal-heading
              aria-label="What I build with"
              className={`${headline} mb-8`}
            >
              <SplitWords text="What I build with" />
            </h2>
            <div data-reveal-block className="border-t border-line will-change-[transform,opacity]">
              {skills.map((skill) => (
                <details key={skill._id || skill.title} className="group border-b border-line">
                  <summary className="grid min-h-[76px] cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-3 sm:gap-8 [&::-webkit-details-marker]:hidden">
                    <span className={`${mono} text-[var(--accent-on-light)]`}>{skill.number}</span>
                    <h3 className="text-[clamp(1.4rem,3.9vw,3.4rem)] leading-tight font-semibold tracking-[-.06em]">
                      {skill.title}
                    </h3>
                    <span className="grid size-11 place-items-center rounded-full border border-line group-open:bg-[var(--cream)]">
                      <Mark name="plus" className="size-5 transition-transform group-open:rotate-45" />
                    </span>
                  </summary>
                  <p className="pb-5 pl-8 leading-relaxed text-muted sm:pl-12">{skill.description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="about" tabIndex={-1} className={`${wrap} ${space} scroll-mt-6`}>
          <div className="grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
            <div data-reveal-block className="overflow-hidden rounded-[20px] bg-[var(--card-tint)] will-change-[transform,opacity]">
              <Picture
                src="/portfolio/pranav.webp"
                alt={`Portrait of ${profile.fullName}`}
                className="aspect-[1.05] w-full object-cover object-[50%_31%]"
              />
            </div>
            <div>
              <p className={`${mono} mb-5 text-[var(--accent-on-light)]`}>{profile.aboutEyebrow}</p>
              <h2
                data-reveal-heading
                aria-label={profile.aboutHeadline}
                className={headline}
              >
                <SplitWords text={profile.aboutHeadline} />
              </h2>
              <div data-reveal-block className="will-change-[transform,opacity]">
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.aboutBio}</p>
                <a
                  href="#experience"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--accent-on-light)] hover:underline"
                >
                  Experience & education <Mark name="down" />
                </a>
              </div>
            </div>
          </div>

          <div
            id="experience"
            tabIndex={-1}
            data-reveal-block
            className="mt-15 grid scroll-mt-8 gap-8 border-t border-line pt-8 will-change-[transform,opacity] lg:grid-cols-[.68fr_1.32fr] lg:gap-14"
          >
            <div>
              <h3 className="text-4xl font-semibold tracking-[-.065em] sm:text-5xl">My résumé</h3>
              <p className="mt-3 max-w-xs text-muted">The short version: experience, education, and tools.</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ArrowLink href={profile.resumeUrl} download="Pranav_Dabade_Resume.pdf">
                  Download CV
                </ArrowLink>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center px-1 text-sm font-semibold underline underline-offset-4"
                >
                  View in browser
                </a>
              </div>
            </div>

            <div>
              <h3 className={`${mono} mb-3 text-[var(--accent-on-light)]`}>Experience</h3>
              {experience.map((item) => (
                <article key={item._id || item.role} className="border-b border-line py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                    <h4 className="text-xl font-bold tracking-tight">{item.role}</h4>
                    <p className="font-mono text-sm text-muted">{item.period}</p>
                  </div>
                  <p className="mt-1 font-semibold">{item.company}</p>
                  <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
                </article>
              ))}

              <h3 id="education" className={`${mono} mt-8 mb-3 text-[var(--accent-on-light)]`}>
                Education
              </h3>
              {education.map((item) => (
                <article key={item._id || item.degree} className="border-b border-line py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                    <h4 className="text-lg font-bold tracking-tight">{item.degree}</h4>
                    <p className="font-mono text-sm text-muted">{item.period}</p>
                  </div>
                  <p className="mt-1 text-muted">
                    {item.institution} · {item.score}
                  </p>
                </article>
              ))}

              <details className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                  Certifications{' '}
                  <Mark name="plus" className="mr-2 size-5 transition-transform group-open:rotate-45" />
                </summary>
                <ul className="grid gap-2 pb-5 text-muted">
                  {profile.certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </section>

        <section
          id="contact"
          data-surface="dark"
          tabIndex={-1}
          className="mx-2 mb-3 grid scroll-mt-3 overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,var(--bg-from),var(--bg-to))] text-[var(--cream)] sm:mx-3 lg:grid-cols-[1fr_.8fr]"
        >
          <div className="relative z-10 px-6 pt-12 pb-8 sm:px-10 lg:p-16">
            <p className={`${mono} mb-5 text-[var(--accent)]`}>{profile.contactEyebrow}</p>
            <h2
              data-reveal-heading
              aria-label={profile.contactHeadline}
              className={headline}
            >
              <SplitWords text={profile.contactHeadline} />
            </h2>
            <div data-reveal-block className="will-change-[transform,opacity]">
              <p className="mt-5 max-w-sm font-medium text-[var(--cream)]/90">{profile.contactSubtext}</p>
              <div className="mt-6">
                <ArrowActionButton onClick={onOpenContact} tone="light">
                  Write to me
                </ArrowActionButton>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 inline-flex min-h-11 max-w-full items-center text-sm font-semibold break-all underline decoration-[var(--accent)] underline-offset-4 transition hover:text-[var(--accent)]"
              >
                {profile.email}
              </a>
            </div>
          </div>
          <div className="relative isolate min-h-[260px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(245,193,108,0.22),transparent_69%)] lg:min-h-full">
            <Picture
              src="/portfolio/pranav-cutout.webp"
              alt={`Illustrated portrait of ${profile.shortName}`}
              className="absolute inset-x-0 bottom-0 mx-auto h-full w-full max-w-[600px] object-contain object-bottom drop-shadow-[8px_3px_0_rgba(46,7,22,0.6)] lg:h-[92%]"
            />
          </div>
        </section>
      </main>

      <footer data-surface="dark" className="bg-[var(--ink)] text-[var(--cream)]">
        <div className={`${wrap} pt-9 pb-5`}>
          <div className="flex flex-wrap justify-between gap-5 border-b border-[#47182B] pb-6">
            <p className="text-xl font-semibold">
              {profile.fullName}{' '}
              <span className="block text-sm font-normal text-[#DEC4CD]">
                Full Stack Developer · India
              </span>
            </p>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm hover:text-[var(--accent)] hover:underline"
              >
                GitHub <Mark name="diagonal" className="size-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm hover:text-[var(--accent)] hover:underline"
              >
                LinkedIn <Mark name="diagonal" className="size-4" />
              </a>
              <a href="#top" className="inline-flex min-h-11 items-center text-sm hover:text-[var(--accent)] hover:underline">
                Back to top ↑
              </a>
            </nav>
          </div>
          <p
            aria-hidden="true"
            className="pt-5 text-center font-display text-[29vw] leading-[.85] font-extrabold tracking-[-.025em] uppercase sm:text-[27vw] xl:text-[min(26vw,420px)]"
          >
            {profile.shortName}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#DEC4CD]">
            <p>
              © {new Date().getFullYear()} {profile.fullName}.
            </p>
            <Link to="/admin" className="text-xs text-[#DEC4CD]/75 transition hover:text-[var(--accent)] hover:underline">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
