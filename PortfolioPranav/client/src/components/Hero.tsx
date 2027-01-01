import { useRef, useState } from 'react'
import { findProject, projects } from '../content/projects'
import type { Project, Shot } from '../content/projects'
import { profile } from '../content/site'
import { HERO_PROJECT, HERO_SIZES } from '../lib/hero'
import { usePointer } from '../lib/usePointer'
import { LaptopFrame, PhoneFrame } from './Devices'
import { Mark } from './Mark'
import { Picture, sourceSet } from './Picture'

// The page opens on a project that is not first in the list below, so the same screenshot never appears twice
// in a row. prerender.tsx preloads its laptop screenshot.
const featured = findProject(HERO_PROJECT) ?? projects[0]
const choices = [featured, ...projects.filter((project) => project !== featured)]

const PHONE_SIZES = '(width >= 64rem) 12rem, 24vw'
const phoneShot = (project: Project) => project.shots.find((shot) => shot.width / shot.height <= 0.5) ?? project.phone

async function load(shot: Shot, sizes: string) {
  const image = new Image()
  image.sizes = sizes
  image.srcset = sourceSet(shot)
  // A picture that fails to load should not block the switch.
  await image.decode().catch(() => undefined)
}

const loadProject = (project: Project) =>
  Promise.all([load(project.cover, HERO_SIZES), load(phoneShot(project), PHONE_SIZES)])

/** The chosen project is on both screens. The one before it stays underneath while the new one wipes across. */
export function Hero() {
  const stage = usePointer<HTMLElement>()
  const wanted = useRef(featured)
  const [chosen, setChosen] = useState(featured)
  const [shown, setShown] = useState<Project[]>([featured])
  const current = shown[shown.length - 1]

  async function choose(project: Project) {
    wanted.current = project
    setChosen(project)
    await loadProject(project)
    // Someone may have picked another project while this one was loading.
    if (wanted.current !== project) return
    setShown((before) => {
      const last = before[before.length - 1]
      return last === project ? before : [last, project]
    })
  }

  return (
    <section ref={stage} aria-labelledby="intro" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 id="intro">{profile.headline}</h1>
          <p className="lead">{profile.intro}</p>
          <p className="hero-open">{profile.availability}</p>
          <div className="actions">
            <a href="#work" className="button button-solid">
              View my work
            </a>
            <a href="#contact" className="button button-line">
              Contact me
            </a>
          </div>
        </div>
        <div className="hero-kit">
          <div className="hero-laptop">
            <LaptopFrame>
              {shown.map((project) => (
                <div key={project.slug} className={shown.length > 1 && project === current ? 'layer layer-new' : 'layer'}>
                  <Picture shot={project.cover} alt="" eager sizes={HERO_SIZES} />
                </div>
              ))}
            </LaptopFrame>
          </div>
          <div className="hero-phone">
            <PhoneFrame>
              {shown.map((project) => (
                <div key={project.slug} className={shown.length > 1 && project === current ? 'layer layer-new' : 'layer'}>
                  <Picture shot={phoneShot(project)} alt="" eager sizes={PHONE_SIZES} />
                </div>
              ))}
            </PhoneFrame>
          </div>
          <a href={`/work/${current.slug}`} className="hero-pane frost">
            <span>
              <strong>{current.name}</strong>
              {current.kind}
            </span>
            <Mark name="arrow" />
          </a>
        </div>
        <div className="switch" role="group" aria-label="Project shown on the laptop and phone">
          {choices.map((project) => (
            <button
              key={project.slug}
              type="button"
              aria-pressed={project === chosen}
              onPointerEnter={() => void loadProject(project)}
              onClick={() => void choose(project)}
            >
              {project.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
