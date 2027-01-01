import { useState } from 'react'
import { projects } from '../content/projects'
import type { Project } from '../content/projects'
import { experience, mainStack, skills } from '../content/site'
import { usePointer } from '../lib/usePointer'
import { Mark } from './Mark'
import { Picture } from './Picture'

const uses = (project: Project, skill: string) =>
  project.stack.includes(skill) ||
  Boolean(project.alsoUses?.includes(skill)) ||
  (skill === 'MongoDB Atlas' && project.stack.includes('MongoDB'))

const allSkills = skills.flatMap((group) => group.items)
const list = new Intl.ListFormat('en-GB', { type: 'conjunction' })

type Choice = { skill: string } | { project: Project } | null

/** A keyboard of skills. A key shows which projects use it, and a project lights up the keys it uses. */
export function Skills() {
  const board = usePointer<HTMLDivElement>()
  const [choice, setChoice] = useState<Choice>(null)
  const skill = choice && 'skill' in choice ? choice.skill : undefined
  const project = choice && 'project' in choice ? choice.project : undefined

  const lit = (item: string) => (skill ? item === skill : project ? uses(project, item) : mainStack.includes(item))

  const places = skill
    ? [
        ...projects.filter((item) => uses(item, skill)).map((item) => item.name),
        ...(experience.some((job) => job.stack.includes(skill)) ? ['my internship'] : []),
      ]
    : []

  return (
    <div className="on-desk">
      <div ref={board} className="keyboard">
        <p role="status" className="key-status">
          {!choice && (
            <>
              <strong>My main stack</strong> {list.format(mainStack)}, lit in amber.
            </>
          )}
          {skill && (
            <>
              <strong>{skill}</strong>{' '}
              {places.length
                ? `Used in ${list.format(places)}.`
                : `In my toolkit under ${skills.find((group) => group.items.includes(skill))?.title}.`}
            </>
          )}
          {project && (
            <>
              <strong>{project.name}</strong> Uses {allSkills.filter((item) => uses(project, item)).length} of these
              keys.{' '}
              <a href={`/work/${project.slug}`}>
                <span className="sr-only">{project.name} </span>Case study <Mark name="arrow" />
              </a>
            </>
          )}
        </p>
        <div className="key-projects" role="group" aria-label="Light up the keys a project uses">
          {projects.map((item) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={item === project}
              className={(skill && !uses(item, skill)) || (project && item !== project) ? 'mini mini-off' : 'mini'}
              onClick={() => setChoice(item === project ? null : { project: item })}
            >
              <Picture shot={item.cover} alt="" sizes="(width >= 64rem) 12rem, 45vw" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <dl className="key-rows">
          {skills.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        aria-pressed={item === skill}
                        className={lit(item) ? 'key key-main' : 'key'}
                        onClick={() => setChoice(item === skill ? null : { skill: item })}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
