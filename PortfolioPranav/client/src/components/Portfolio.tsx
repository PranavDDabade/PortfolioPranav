import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { PortfolioData, ProfileData, ProjectItem } from '../types/portfolio'
import ContactForm from './ContactForm'
import HeartArt from './HeartArt'
import { Mark } from './Mark'

const nav = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
] as const

const external = { target: '_blank', rel: 'noreferrer' } as const

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

function Header({ profile }: { profile: ProfileData }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <a href="#top" className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight">
          {profile.fullName}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map(([title, href]) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center rounded-lg px-3.5 font-medium text-muted transition-colors hover:bg-tint hover:text-ink"
            >
              {title}
            </a>
          ))}
          <a href={profile.resumeUrl} {...external} className="button button-line ml-2 min-h-11">
            Résumé
            <NewTab />
          </a>
        </nav>

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="button button-line min-h-11 px-4 md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="wrap absolute inset-x-0 top-full border-b border-line bg-paper pb-4 md:hidden"
      >
        {nav.map(([title, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="flex min-h-13 items-center border-b border-line text-lg font-semibold"
          >
            {title}
          </a>
        ))}
        <a
          href={profile.resumeUrl}
          {...external}
          onClick={() => setOpen(false)}
          className="flex min-h-13 items-center text-lg font-semibold"
        >
          Résumé
          <NewTab />
        </a>
      </nav>
    </header>
  )
}

function Hero({ data }: { data: PortfolioData }) {
  const { profile, experience, education } = data
  const job = experience[0]
  const study = education[0]
  const facts = [
    job && { term: 'Latest role', value: job.role, note: job.company, when: job.period },
    study && { term: 'Studying', value: study.degree, note: study.institution, when: study.period },
    { term: profile.availabilityStatus, value: profile.remoteNote, note: profile.location },
  ].filter(Boolean) as { term: string; value: string; note: string; when?: string }[]

  return (
    <section aria-labelledby="intro" className="hero">
      <div className="hero-spill" aria-hidden="true" />
      <div className="wrap hero-frame">
        <div className="hero-stage">
          <div className="hero-screen" aria-hidden="true" />
          <img
            src="/portfolio/pranav.webp"
            alt={`Portrait of ${profile.fullName}`}
            width={700}
            height={1050}
            fetchPriority="high"
            className="hero-portrait"
          />
        </div>
        <div className="hero-copy">
          <h1 id="intro" className="hero-title">
            {profile.heroLeadBeforeName}
            {profile.heroLeadName}
            {profile.heroLeadMiddle}
            <span className="text-green">{profile.heroLeadHighlight}</span>
            {profile.heroLeadAfter}
          </h1>
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            <a href="#work" className="button button-solid">
              See my work
            </a>
            <a href="#contact" className="button button-line">
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div className="wrap relative">
        <dl className="grid border-t border-line md:grid-cols-3 md:gap-10">
          {facts.map(({ term, value, note, when }) => (
            <div key={term} className="border-b border-line py-5 md:border-0 md:py-7">
              <dt className="text-muted">{term}</dt>
              <dd className="mt-1 text-lg leading-snug font-semibold">{value}</dd>
              <dd className="mt-1 leading-relaxed text-muted">{note}</dd>
              {when && <dd className="text-muted">{when}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** A faint mirror image on the floor under a screen. Decorative, so hidden from screen readers. */
function Reflection({ src, width, height }: { src: string; width: number; height: number }) {
  return (
    <div className="reflection" aria-hidden="true">
      <img src={src} alt="" width={width} height={height} loading="lazy" />
    </div>
  )
}

/** Each project is lit by its own colour (`panel`). The CSS falls back to the site's accent without one. */
function Project({ project, first, flip }: { project: ProjectItem; first: boolean; flip: boolean }) {
  const { name, image, phoneImage, highlights = [], flow = [] } = project
  const hasScreen = Boolean(image) || project.visualType === 'heartArt'
  const stage = ['stage', phoneImage ? 'stage-pair' : '', flip ? 'stage-flip' : ''].join(' ')

  return (
    <article
      aria-label={name}
      className={hasScreen ? 'scene' : 'scene scene-plain'}
      style={project.panel ? ({ '--panel': project.panel } as CSSProperties) : undefined}
    >
      <div className="scene-light" aria-hidden="true" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h3 className="scene-title">{name}</h3>
          <p className="text-lg">{project.type}</p>
        </div>

        {hasScreen ? (
          <div className={stage}>
            <div className="screen">
              <div className="screen-face">
                {image ? (
                  <img
                    src={image}
                    alt={project.imageAlt || `${name} screenshot`}
                    width={1800}
                    height={1125}
                    loading={first ? 'eager' : 'lazy'}
                  />
                ) : (
                  <HeartArt />
                )}
              </div>
              {image && <Reflection src={image} width={1800} height={1125} />}
            </div>
            {phoneImage && (
              <div className="phone">
                <div className="phone-face">
                  <img src={phoneImage} alt={`${name} on a phone`} width={624} height={1248} loading="lazy" />
                </div>
                <Reflection src={phoneImage} width={624} height={1248} />
              </div>
            )}
          </div>
        ) : (
          <div className="h-10" />
        )}

        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <p className="max-w-[46ch] text-xl leading-relaxed text-pretty">{project.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={project.url} {...external} className="button button-solid">
                Open {name}
                <Mark name="diagonal" className="size-4" />
                <NewTab />
              </a>
              {project.source && (
                <a href={project.source} {...external} className="link inline-flex min-h-11 items-center font-semibold">
                  View the code
                  <span className="sr-only"> for {name}</span>
                  <NewTab />
                </a>
              )}
            </div>
          </div>

          <div>
            {highlights.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold">What I built</h4>
                <ul className="mt-3 grid list-disc gap-2.5 pl-5 leading-relaxed text-muted marker:text-green">
                  {highlights.map((item) => (
                    <li key={item} className="max-w-[60ch]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className={`leading-relaxed ${highlights.length ? 'mt-5' : ''}`}>
              <span className="font-semibold">Built with</span>{' '}
              <span className="text-muted">{project.tags.join(', ')}</span>
            </p>
          </div>
        </div>

        {flow.length > 0 && (
          <div className="mt-12">
            <h4 className="mb-5 text-muted">How it works, step by step</h4>
            <ol className="flow">
              {flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </article>
  )
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-5 border-t border-line py-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <h3 className="text-2xl font-[650] tracking-[-0.02em]">{title}</h3>
      <div className="grid gap-8">{children}</div>
    </div>
  )
}

function Entry({ title, period, place, children }: { title: string; period: string; place: string; children?: string }) {
  return (
    <article className="grid gap-x-8 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto]">
      <h4 className="text-lg leading-snug font-semibold">{title}</h4>
      <p className="text-muted tabular-nums max-sm:order-3">{period}</p>
      <p className="max-sm:order-2">{place}</p>
      {children && <p className="order-4 mt-1 max-w-[65ch] leading-relaxed text-muted sm:col-span-2">{children}</p>}
    </article>
  )
}

export default function Portfolio({ data }: { data: PortfolioData }) {
  const { profile, projects, skills, experience, education } = data

  return (
    <div id="top" className="cinema min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-mint focus:p-3 focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <Header profile={profile} />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero data={data} />

        <section id="work" aria-labelledby="work-title" className="pt-24 sm:pt-36">
          <div className="wrap">
            <h2 id="work-title" className="title">
              Selected work
            </h2>
            <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-muted">{profile.workSummary}</p>
          </div>
          {projects.map((project, index) => (
            <Project
              key={project._id || project.name}
              project={project}
              first={index === 0}
              flip={index % 2 === 1}
            />
          ))}
        </section>

        <section id="about" aria-labelledby="about-title" className="bg-tint">
          <div className="wrap py-24 sm:py-36">
            <h2 id="about-title" className="statement">
              {profile.introHeadline} <span className="text-green">{profile.introMutedHeadline}</span>
            </h2>
            <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-2 lg:gap-16">
              <p className="max-w-[50ch] text-xl leading-relaxed text-pretty">{profile.aboutBio}</p>
              <dl className="grid max-w-[60ch] gap-6">
                {profile.introPillars.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="wrap py-24 sm:py-36">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <h2 id="experience-title" className="title">
              Experience and skills
            </h2>
            <a href={profile.resumeUrl} download="Pranav_Dabade_Resume.pdf" className="button button-line">
              Download résumé (PDF)
            </a>
          </div>

          <Row title="Work">
            {experience.map((item) => (
              <Entry key={item._id || item.role} title={item.role} period={item.period} place={item.company}>
                {item.description}
              </Entry>
            ))}
          </Row>
          <Row title="Education">
            {education.map((item) => (
              <Entry
                key={item._id || item.degree}
                title={item.degree}
                period={item.period}
                place={`${item.institution} · ${item.score}`}
              />
            ))}
          </Row>
          <Row title="Skills">
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {skills.map((skill) => (
                <div key={skill._id || skill.title}>
                  <dt className="text-lg font-semibold">{skill.title}</dt>
                  <dd className="mt-1 leading-relaxed text-muted">{skill.description}</dd>
                </div>
              ))}
            </dl>
          </Row>
          {profile.certifications.length > 0 && (
            <Row title="Certificates">
              <ul className="grid gap-3 leading-relaxed">
                {profile.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Row>
          )}
        </section>
      </main>

      <footer id="contact" className="closing">
        <div className="closing-spill" aria-hidden="true" />
        <div className="closing-slit" aria-hidden="true" />
        <div className="wrap relative grid gap-12 pt-20 pb-20 sm:pt-32 sm:pb-28 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="title">{profile.contactHeadline}</h2>
            <p className="mt-4 max-w-[45ch] text-lg leading-relaxed text-muted">{profile.contactSubtext}</p>
            <ul className="mt-8 grid justify-items-start gap-1 text-lg font-semibold">
              <li>
                <a href={`mailto:${profile.email}`} className="link inline-flex min-h-11 items-center break-all">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.linkedin} {...external} className="link inline-flex min-h-11 items-center">
                  LinkedIn
                  <NewTab />
                </a>
              </li>
              <li>
                <a href={profile.github} {...external} className="link inline-flex min-h-11 items-center">
                  GitHub
                  <NewTab />
                </a>
              </li>
            </ul>
          </div>
          <ContactForm email={profile.email} online={data.source === 'mongodb'} />
        </div>
        <div className="wrap relative">
          <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-5 text-muted">
            <p>
              © {new Date().getFullYear()} {profile.fullName}
            </p>
            <Link to="/admin" className="link inline-flex min-h-11 items-center">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
