import type { ReactNode } from 'react'
import { Laptop, Phone } from '../components/Devices'
import { Layout, NewTab, external } from '../components/Layout'
import { Mark } from '../components/Mark'
import { projects } from '../content/projects'
import { vars } from '../lib/vars'
import type { Project } from '../content/projects'
import { todo } from '../content/todo'

function Block({ title, wide = false, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section className={wide ? 'case-block case-wide' : 'case-block'}>
      <h2>{title}</h2>
      {wide ? children : <div className="prose">{children}</div>}
    </section>
  )
}

const paragraphs = (texts: string[]) => texts.map((text) => <p key={text}>{text}</p>)

export default function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <Layout>
      <article>
        <header className="wrap case-head">
          <p className="case-back">
            <a href="/#work" className="text-link">
              <Mark name="back" /> All work
            </a>
          </p>
          <h1>{project.name}</h1>
          <div className="case-intro">
            <p className="lead">{project.summary}</p>
            {(project.live || project.source) && (
              <div className="actions">
                {project.live && (
                  <a href={project.live} {...external} className="button button-solid">
                    Open {project.name} <Mark name="diagonal" />
                    <NewTab />
                  </a>
                )}
                {project.source && (
                  <a href={project.source} {...external} className="button button-line">
                    View the code <Mark name="diagonal" />
                    <NewTab />
                  </a>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="case-stage" style={vars({ tint: project.tint })}>
          <div className="wrap case-kit">
            <div className="case-laptop">
              <Laptop shot={project.cover} eager sizes="(width >= 75rem) 52rem, 78vw" />
            </div>
            <div className="case-phone">
              <Phone shot={project.phone} eager sizes="(width >= 75rem) 12rem, 20vw" />
            </div>
          </div>
        </div>

        <div className="wrap">
          <dl className="case-facts">
            <div>
              <dt>Type</dt>
              <dd>{project.kind}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.stack.join(', ')}</dd>
            </div>
          </dl>
        </div>

        <div className="wrap case-body">
          <Block title="The problem">{paragraphs(project.problem)}</Block>
          <Block title="My role">{paragraphs(project.role)}</Block>
          <Block title="Key features" wide>
            <dl className="features">
              {project.features.map(({ title, text }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title="How it works" wide>
            <ol className="flow">
              {project.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Block>
        </div>

        <section className="wrap challenge" aria-labelledby="challenge-title">
          <div className="challenge-grid glass">
            <h2 id="challenge-title">The hard part</h2>
            <div className="prose">
              <h3>{project.challenge.title}</h3>
              {paragraphs(project.challenge.text)}
            </div>
          </div>
        </section>

        {project.shots.length > 0 && (
          <section className="wrap section shots-section" aria-labelledby="shots-title">
            <h2 id="shots-title">Screenshots</h2>
            <div className="shots">
              {project.shots.map((shot) => (
                <figure
                  key={shot.file}
                  className={shot.height > shot.width ? 'shot shot-tall' : 'shot'}
                >
                  {shot.height > shot.width ? (
                    <Phone shot={shot} sizes="17rem" />
                  ) : (
                    <Laptop shot={shot} sizes="(width >= 48rem) 40rem, 80vw" />
                  )}
                  {shot.caption && <figcaption>{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {project.learned.length > 0 && (
          <div className="wrap case-body">
            <Block title="What I learned">{paragraphs(project.learned)}</Block>
          </div>
        )}

        {import.meta.env.DEV && (
          <aside className="wrap todo" aria-label="Draft notes">
            <h2>TODO before publishing (only shown in development)</h2>
            <ul>
              {todo[project.slug]?.map((item) => (
                <li key={item}>TODO: {item}</li>
              ))}
            </ul>
          </aside>
        )}

        <nav className="wrap next" aria-label="Next project">
          <a href={`/work/${next.slug}`}>
            <span>Next project</span>
            <strong>
              {next.name} <Mark name="arrow" />
            </strong>
          </a>
        </nav>
      </article>
    </Layout>
  )
}
