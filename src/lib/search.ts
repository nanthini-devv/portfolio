import { education, jobs, skills } from '../content/resume.ts'

/** A small BM25 index over the resume. No network, no model. */

export interface Doc {
  id: string
  text: string
  source: string
  aliases: string
}

export interface Hit extends Doc {
  /** Score relative to the best hit, from 0 to 1. */
  strength: number
}

export interface Part {
  text: string
  match: boolean
}

const STOPWORDS = new Set(
  ('a an and any build built are as at be been by can could did do does for from had has have how i in into is it its me my of on or ' +
    'she he they that the their them there this to using use used uses was were what when where which who why with worked work ' +
    'would you your tell about ever experience know nanthini').split(' '),
)

/** Light stemming, enough to match "queries" with "query" and "caching" with "cache". */
function stem(word: string): string {
  if (word.length <= 4) return word.length === 4 && /[^s]s$/.test(word) ? word.slice(0, -1) : word
  return word
    .replace(/ies$/, 'y')
    .replace(/(?:ing|ed|es|s)$/, '')
    .replace(/e$/, '')
}

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !STOPWORDS.has(w)).map(stem)
}

const docs: Doc[] = [
  ...jobs.flatMap((job) =>
    job.passages.map((p) => ({
      id: p.id,
      text: p.text,
      source: `${job.product}, ${job.company}`,
      aliases: `${p.aliases ?? ''} ${job.product} ${job.company}`,
    })),
  ),
  ...skills.map((s) => ({
    id: `skill-${s.group.toLowerCase().replaceAll(' ', '-')}`,
    text: `${s.group}: ${s.items.join(', ')}.`,
    source: 'Skills',
    aliases: 'skills stack technologies',
  })),
  ...education.map((e) => ({
    id: `edu-${e.degree.split(' ')[0].toLowerCase().replace('.', '')}`,
    text: `${e.degree}, ${e.school}, ${e.year}, ${e.grade}.`,
    source: 'Education',
    aliases: 'education degree college study studied university qualification graduate math',
  })),
]

const K1 = 1.2
const B = 0.75
/** An alias match counts for less than a match in the text itself. */
const ALIAS_WEIGHT = 0.6
/** Work that used a skill is a better answer than the skill being listed. */
const SKILL_LIST_WEIGHT = 0.4

const index = docs.map((doc) => {
  const words = tokenize(doc.text)
  const counts = new Map<string, number>()
  for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1)
  for (const w of new Set(tokenize(doc.aliases))) if (!counts.has(w)) counts.set(w, ALIAS_WEIGHT)
  return { doc, counts, length: words.length }
})
const averageLength = index.reduce((sum, d) => sum + d.length, 0) / index.length

export function search(query: string, limit = 3): Hit[] {
  const terms = [...new Set(tokenize(query))]
  const scored = index
    .map(({ doc, counts, length }) => {
      let score = 0
      for (const term of terms) {
        const tf = counts.get(term)
        if (!tf) continue
        const df = index.filter((d) => d.counts.has(term)).length
        const idf = Math.log(1 + (index.length - df + 0.5) / (df + 0.5))
        score += (idf * tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * length) / averageLength))
      }
      return { doc, score: doc.source === 'Skills' ? score * SKILL_LIST_WEIGHT : score }
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
  return scored.map(({ doc, score }) => ({ ...doc, strength: score / scored[0].score }))
}

/** Split text into matching and non-matching parts, for highlighting. */
export function highlight(text: string, query: string): Part[] {
  const terms = new Set(tokenize(query))
  return text
    .split(/([a-z0-9]+)/i)
    .filter(Boolean)
    .map((part) => ({ text: part, match: tokenize(part).some((t) => terms.has(t)) }))
}
