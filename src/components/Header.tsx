import { person } from '../content/resume.ts'
import './Header.css'

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-name" href="#main">{person.name}</a>
        <nav aria-label="Sections">
          <a href="#results">Achievements</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}
