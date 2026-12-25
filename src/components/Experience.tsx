import { education, jobs } from '../content/resume.ts'
import './Experience.css'

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        {jobs.map((job) => (
          <article className="job" key={job.company}>
            <div className="job-head">
              <h3>{job.title}</h3>
              <p>{job.company}, working on {job.product}</p>
              <p className="quiet">{job.period}</p>
              <p className="quiet">{job.place}, on-site</p>
            </div>
            <ul className="job-points">
              {job.passages.map((p) => <li className="passage" id={p.id} key={p.id}>{p.text}</li>)}
            </ul>
          </article>
        ))}
        <article className="job">
          <div className="job-head"><h3>Education</h3></div>
          <ul>
            {education.map((e) => (
              <li className="passage" id={`edu-${e.degree.split(' ')[0].toLowerCase().replace('.', '')}`} key={e.degree}>
                <strong>{e.degree}</strong>, {e.school}
                <p className="quiet">{e.year}, {e.grade}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
