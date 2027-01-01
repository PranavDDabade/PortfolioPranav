import { useState } from 'react'
import { findProject } from '../content/projects'
import { services } from '../content/site'
import { vars } from '../lib/vars'
import { Laptop, PhoneFrame } from './Devices'
import { Picture } from './Picture'
import { LaptopWireframe, PhoneWireframe } from './Wireframes'

/** How much of the screens is still a drawing for each service, in the order of `services`. */
const SPLITS = [0, 100, 50]

const cover = findProject('cloudvault')?.cover
const waiter = findProject('ordrika')?.shots.find((shot) => shot.file === 'ordrika-waiter')

/** One laptop and phone, part drawing and part finished app. Each service moves the line between the two, and
    the handle on the laptop moves it freely. */
export function Services() {
  const [split, setSplit] = useState(50)
  const [glide, setGlide] = useState(false)
  // Scrolling moves the line until someone moves it themselves.
  const [touched, setTouched] = useState(false)

  function move(to: number, smooth: boolean) {
    setTouched(true)
    setGlide(smooth)
    setSplit(to)
  }

  return (
    <>
      <div className={`service-stage on-desk${glide ? ' glide' : ''}${touched ? '' : ' untouched'}`} style={touched ? vars({ split: `${split}%` }) : undefined}>
        {cover && (
          <div className="stage-laptop">
            <Laptop
              shot={cover}
              alt=""
              sizes="(width >= 64rem) 49rem, 90vw"
              overlay={
                <>
                  <LaptopWireframe />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={split}
                    aria-label="Compare the wireframe with the finished screen"
                    aria-valuetext={`${split}% wireframe`}
                    onChange={(event) => move(Number(event.target.value), false)}
                  />
                  <span className="grip" aria-hidden="true" />
                </>
              }
            />
          </div>
        )}
        {waiter && (
          <div className="stage-phone">
            <PhoneFrame>
              <Picture shot={waiter} alt="" sizes="13rem" />
              <PhoneWireframe />
            </PhoneFrame>
          </div>
        )}
      </div>
      <ul className="services">
        {services.map((service, index) => (
          <li key={service.title}>
            <h3>
              <button
                type="button"
                aria-pressed={split === SPLITS[index]}
                onClick={() => move(SPLITS[index], true)}
              >
                {service.title}
              </button>
            </h3>
            <p>{service.text}</p>
            <p className="quiet">{service.with}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
