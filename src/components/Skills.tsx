import { skills } from '../content/resume.ts'
import './Skills.css'

export function Skills({ onAsk }: { onAsk: (skill: string) => void }) {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <p className="lede">Select a skill to see where it appears in my resume.</p>
        <dl className="skills">
          {skills.map((s) => (
            <div className="skill-row" id={`skill-${s.group.toLowerCase().replaceAll(' ', '-')}`} key={s.group}>
              <dt>{s.group}</dt>
              <dd>
                {s.items.map((item) => (
                  <button type="button" key={item} onClick={() => onAsk(item)}>{item}</button>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
