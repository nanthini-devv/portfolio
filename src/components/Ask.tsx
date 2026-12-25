import { useMemo, type RefObject } from 'react'
import { person } from '../content/resume.ts'
import { highlight, search } from '../lib/search.ts'
import './Ask.css'

const SUGGESTIONS = [
  'Have you built a RAG chatbot?',
  'Can you make a slow API faster?',
  'How do you handle security?',
  'Where have you used Celery?',
]

interface Props {
  query: string
  onQuery: (query: string) => void
  inputRef: RefObject<HTMLInputElement | null>
}

export function Ask({ query, onQuery, inputRef }: Props) {
  const hits = useMemo(() => search(query), [query])
  const count = hits.length

  return (
    <section className="hero">
      <div className="wrap">
        <div className="intro">
          <div className="photo">
            <img src="/nanthini.webp" width="1000" height="1250" alt={`Portrait of ${person.name}`} fetchPriority="high" />
          </div>
          <div>
            <h1>
              <span>Hi, I’m Nanthini.</span> I build scalable software and AI-powered applications
              that solve real-world problems.
            </h1>
            <p className="lede">
              I’m a backend developer in {person.location} with nearly 3 years of experience building production
              REST APIs with Django and Django REST Framework. I also developed a RAG chatbot that
              gives donors answers backed by cited sources.
            </p>
            <p className="availability">{person.availability}</p>
            <div className="links">
              <a className="primary" href={person.resume} download>Download resume (PDF)</a>
              <a href="#contact">Contact me</a>
            </div>
          </div>
        </div>

        <div className="ask" id="ask">
          <div className="ask-side">
            <label htmlFor="question">Ask my resume</label>
            <input
              ref={inputRef}
              id="question"
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Try a skill, like Redis"
              autoComplete="off"
            />
            <ul className="ask-suggestions" aria-label="Suggested questions">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <button type="button" aria-pressed={s === query} onClick={() => onQuery(s)}>{s}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="ask-answers">
            <p className="ask-count" role="status">
              {count > 0
                ? `${count} closest ${count === 1 ? 'line' : 'lines'}`
                : query.trim() ? 'No matching lines' : 'Waiting for a question'}
            </p>
            {count > 0 ? (
              <ol key={hits.map((h) => h.id).join()}>
                {hits.map((hit) => (
                  <li key={hit.id} className="hit">
                    <span className="hit-strength" aria-hidden="true">
                      <span style={{ height: `${Math.round(hit.strength * 100)}%` }} />
                    </span>
                    <div>
                      <p>
                        {highlight(hit.text, query).map((part, i) =>
                          part.match ? <mark key={i}>{part.text}</mark> : part.text,
                        )}
                      </p>
                      <a href={`#${hit.id}`}>{hit.source}</a>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="ask-empty">
                {query.trim()
                  ? <>I couldn’t find that in my resume. Try a skill like Django or Redis, or <a href={`mailto:${person.email}`}>email me</a>.</>
                  : 'Type a question or pick one of the suggestions.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
