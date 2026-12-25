import { useEffect, useRef, useState } from 'react'
import { results } from '../content/resume.ts'
import './Results.css'

export function Results() {
  const listRef = useRef<HTMLUListElement>(null)
  const [seen, setSeen] = useState(false)

  // Bars start full, then shrink to what was left once they scroll into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: 0.3 },
    )
    if (listRef.current) observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="results">
      <div className="wrap">
        <h2>Key achievements</h2>
        <p className="lede">Measurable improvements delivered in production. Each bar shows the level remaining after my work, relative to the original baseline.</p>
        <ul className="results" ref={listRef}>
          {results.map((r) => (
            <li key={r.passage}>
              <div className="result-text">
                <h3>{r.label}</h3>
                <p>{r.how}</p>
              </div>
              <strong>{r.change}</strong>
              <div className="result-bar" role="img" aria-label={`About ${r.remaining}% of the starting value remained`}>
                <span style={{ width: seen ? `${r.remaining}%` : '100%' }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
