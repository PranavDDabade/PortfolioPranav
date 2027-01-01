import ContactForm from '../components/ContactForm'
import { CopyEmail, LocalTime } from '../components/ContactExtras'
import { Laptop, LaptopFrame, Phone } from '../components/Devices'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Lamp, Wire } from '../components/Lamp'
import { Layout, NewTab, external } from '../components/Layout'
import { Mark } from '../components/Mark'
import { Services } from '../components/Services'
import { Skills } from '../components/Skills'
import { projects } from '../content/projects'
import type { Project } from '../content/projects'
import { about, process, profile } from '../content/site'
import { usePointer } from '../lib/usePointer'
import { vars } from '../lib/vars'

function Scene({ project }: { project: Project }) {
  const stage = usePointer<HTMLLIElement>()
  return (
    <li ref={stage} className="scene" style={vars({ tint: project.tint })}>
      <div className="scene-text frost">
        <h3>{project.name}</h3>
        <p className="card-kind">
          {project.kind}
          {(project.status === 'Live' || project.status === 'In progress') && (
            <span className={project.status === 'Live' ? 'badge badge-live' : 'badge'}>{project.status}</span>
          )}
        </p>
        <p className="lead">{project.line}</p>
        <p className="quiet">{project.stack.slice(0, 4).join(', ')}</p>
        <div className="actions">
          <a href={`/work/${project.slug}`} className="button button-solid scene-link">
            <span className="sr-only">{project.name} </span>Case study <Mark name="arrow" />
          </a>
          {project.live && (
            <a href={project.live} {...external} className="button button-line scene-live">
              Open app <Mark name="diagonal" />
              <NewTab />
            </a>
          )}
        </div>
      </div>
      <div className="scene-kit">
        <div className="scene-laptop">
          <Laptop shot={project.cover} alt="" sizes="(width >= 64rem) 40rem, 80vw" />
        </div>
        <div className="scene-phone">
          <Phone shot={project.phone} alt="" sizes="(width >= 64rem) 10rem, 22vw" />
        </div>
      </div>
    </li>
  )
}

export default function HomePage() {
  return (
    <Layout>
      <Hero />

      <section id="work" aria-labelledby="work-title" className="wrap section">
        <h2 id="work-title">Selected work</h2>
        <ul className="scenes">
          {projects.map((project) => (
            <Scene key={project.slug} project={project} />
          ))}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-title" className="wrap section about">
        <div className="portrait">
          <img
            src="/portfolio/pranav-700.webp"
            srcSet="/portfolio/pranav-400.webp 400w, /portfolio/pranav-700.webp 700w"
            sizes="(width >= 64rem) 28rem, (width >= 48rem) 20rem, 80vw"
            alt="Pranav Dabade, smiling, in a dark suit and white shirt"
            width={700}
            height={1050}
            loading="lazy"
          />
        </div>
        <div>
          <h2 id="about-title">{about.title}</h2>
          <div className="about-text">
            {about.text.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="process" aria-labelledby="process-title" className="wrap section">
        <h2 id="process-title">How I work</h2>
        <ol className="steps">
          {process.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* One desk under one lamp, from here to the contact form */}
      <div className="studio">
        <section id="services" aria-labelledby="services-title" className="wrap section">
          <div className="section-head">
            <h2 id="services-title">Services</h2>
            <p>For small businesses that need a web app, and teams that need an extra pair of hands.</p>
          </div>
          <Services />
        </section>

        <section id="skills" aria-labelledby="skills-title" className="wrap section">
          <div className="section-head">
            <h2 id="skills-title">Skills</h2>
            <p>Press a key to see where I used it, or pick a project to light up its stack.</p>
          </div>
          <Skills />
        </section>

        <section id="experience" aria-labelledby="experience-title" className="wrap section">
          <h2 id="experience-title">Experience and education</h2>
          <Experience />
        </section>

        <section id="contact" aria-labelledby="contact-title" className="finale">
          <div className="wrap finale-grid">
              <Wire />
            <h2 id="contact-title">Tell me what you need built</h2>
            <div>
              <p className="lead">
                Hiring for an internship or junior role, or need a web app for your business? Write to me here or by email.
              </p>
              <p className="contact-mail">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <CopyEmail email={profile.email} />
              </p>
              <p className="contact-more">
                <a href={profile.github} {...external}>
                  GitHub <Mark name="diagonal" />
                  <NewTab />
                </a>
                <a href={profile.linkedin} {...external}>
                  LinkedIn <Mark name="diagonal" />
                  <NewTab />
                </a>
              </p>
              <LocalTime />
            </div>
            <div className="finale-laptop on-desk">
                <Lamp />
              <LaptopFrame>
                <ContactForm email={profile.email} />
              </LaptopFrame>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
