import { person } from '../content/resume.ts'
import './Contact.css'

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Let’s talk about your backend or AI project</h2>
        <p className="lede">I’m based in {person.location} and open to relocating. Send me an email or connect with me on LinkedIn.</p>
        <div className="links">
          <a className="primary" href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a>
        </div>
      </div>
    </footer>
  )
}
