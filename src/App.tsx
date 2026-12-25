import { useRef, useState } from 'react'
import { Ask } from './components/Ask.tsx'
import { Backdrop } from './components/Backdrop.tsx'
import { Contact } from './components/Contact.tsx'
import { Experience } from './components/Experience.tsx'
import { Header } from './components/Header.tsx'
import { Results } from './components/Results.tsx'
import { Skills } from './components/Skills.tsx'

export default function App() {
  const [query, setQuery] = useState('Have you built a RAG chatbot?')
  const inputRef = useRef<HTMLInputElement>(null)

  function askAbout(skill: string) {
    setQuery(skill)
    inputRef.current?.focus({ preventScroll: true })
    document.getElementById('ask')?.scrollIntoView()
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Backdrop />
      <Header />
      <main id="main">
        <Ask query={query} onQuery={setQuery} inputRef={inputRef} />
        <Results />
        <Experience />
        <Skills onAsk={askAbout} />
      </main>
      <Contact />
    </>
  )
}
