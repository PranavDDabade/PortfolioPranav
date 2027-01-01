import { certificates, education, experience, profile } from '../content/site'
import { SideWire } from './Lamp'
import { NewTab, external } from './Layout'

/** The internship on a printed page, with studies beside it. */
export function Experience() {
  return (
    <div className="cv">
      <div className="sheets">
        <div className="sheet">
          <h3 className="sr-only">Experience</h3>
          {experience.map((job) => (
            <div key={job.title}>
              <h4>{job.title}</h4>
              <p>{job.place}</p>
              <p className="sheet-period">{job.period}</p>
              <p className="lead">{job.text}</p>
            </div>
          ))}
          <a href={profile.resume} {...external} className="text-link">
            View my resume (PDF)
            <NewTab />
          </a>
        </div>
      </div>
      <div className="cv-studies">
        <SideWire />
        <h3 className="sr-only">Education and certificate</h3>
        <ul className="studies">
          {[...education, ...certificates].map((entry) => (
            <li key={entry.title}>
              <h4>{entry.title}</h4>
              <p>{entry.place}</p>
              <p className="quiet">{entry.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
