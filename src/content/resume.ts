/** Every fact on the site lives here. Edit this file to update the portfolio. */

export const person = {
  name: 'Nanthini Panthamuthu',
  role: 'Python backend developer',
  location: 'Chennai',
  availability: 'Open to relocate',
  email: 'nanthini.p.dev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nanthini-backend-dev',
  /** Lives in public/. Replace that file to update the download. */
  resume: '/Nanthini-Panthamuthu-Resume.pdf',
}

export interface Passage {
  id: string
  text: string
  /** Extra search terms that mean the same thing but aren't in the text. */
  aliases?: string
}

export interface Job {
  title: string
  company: string
  product: string
  period: string
  place: string
  passages: Passage[]
}

export const jobs: Job[] = [
  {
    title: 'Backend developer',
    company: 'Francium Tech',
    product: 'Purecharity',
    period: 'May 2025 to present',
    place: 'Chennai',
    passages: [
      {
        id: 'rag-chatbot',
        text: 'Built a production RAG chatbot for donors using FastAPI, LangChain and pgvector on PostgreSQL, answering help-center questions with source citations.',
        aliases: 'llm ai retrieval augmented generation genai embeddings vector postgres python shipped',
      },
      {
        id: 'chatbot-tools',
        text: 'Added authenticated, read-only chatbot tools for donors to view their recurring gifts and next charge dates, escalating refunds and disputes to human support.',
        aliases: 'llm ai agent tool calling auth secure handoff',
      },
      {
        id: 'response-time',
        text: 'Improved backend API response time by 87%, reducing latency from 1.5 seconds to 200ms through N+1 query elimination, SQL optimization, database indexing, and Redis caching.',
        aliases: 'performance fast faster speed slow latency optimize optimization cache api',
      },
      {
        id: 'fake-signups',
        text: 'Reduced bot-driven fake signups by ~97% by implementing Cloudflare Turnstile and rate limiting.',
        aliases: 'security spam abuse captcha prevent',
      },
      {
        id: 'fundraiser-validation',
        text: 'Added LLM-based validation of fundraiser titles and descriptions, reducing low-quality submissions by ~20% through automated relevance checks.',
        aliases: 'ai genai moderation quality',
      },
      {
        id: 'payments',
        text: 'Developed Django and PostgreSQL backend features for core workflows, including a secure link-based flow to update payment methods via Braintree.',
        aliases: 'python postgres payment billing security api',
      },
      {
        id: 'claude-code',
        text: 'Used Claude Code as an AI coding assistant to improve development efficiency.',
        aliases: 'tools productivity workflow',
      },
    ],
  },
  {
    title: 'Junior developer',
    company: 'Sense7ai Data Solutions',
    product: 'Zita',
    period: 'April 2024 to March 2025',
    place: 'Coimbatore',
    passages: [
      {
        id: 'access-control',
        text: 'Implemented JWT authentication and role-based access control, restricting access to candidate data and recruiter actions.',
        aliases: 'security auth login permissions rbac secure',
      },
      {
        id: 'candidate-search',
        text: 'Built candidate search and filtering features using Django ORM and MySQL, along with an event-driven notification system for in-app and email alerts using Celery and Redis.',
        aliases: 'python async background queue tasks jobs',
      },
      {
        id: 'job-descriptions',
        text: 'Implemented LLM-based job description generation, speeding up job posting by ~40% and reducing recruiter workload.',
        aliases: 'ai genai',
      },
      {
        id: 'resume-parsing',
        text: 'Built an LLM-powered resume parsing pipeline that extracts structured candidate data from uploaded resumes, auto-populating candidate profiles and reducing manual data entry by 83%.',
        aliases: 'ai genai extraction documents automation cv',
      },
    ],
  },
]

/** Before and after, as a share of the starting value. */
export const results = [
  { passage: 'fake-signups', label: 'Bot-driven fake signups', change: '~97% improvement', remaining: 3, how: 'Cloudflare Turnstile and rate limiting' },
  { passage: 'response-time', label: 'Backend response time', change: '1.5s to 200ms', remaining: 13, how: 'N+1 query fixes, SQL tuning, database indexes and Redis caching' },
  { passage: 'resume-parsing', label: 'Candidate resume parsing', change: '83% less manual work', remaining: 17, how: 'LLM-powered pipeline that auto-populates candidate profiles' },
  { passage: 'fundraiser-validation', label: 'Low-quality fundraiser submissions', change: '~20% fewer', remaining: 80, how: 'LLM-based relevance checks on titles and descriptions' },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL'] },
  { group: 'Frameworks and libraries', items: ['Django', 'Django REST Framework', 'FastAPI', 'Celery'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'Redis'] },
  { group: 'Vector search', items: ['pgvector', 'ChromaDB'] },
  { group: 'Generative AI', items: ['LLMs', 'RAG', 'LangChain', 'Embeddings'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Swagger', 'Claude Code'] },
]

export const education = [
  { degree: 'MCA (Master of Computer Applications)', school: 'Kongu Engineering College', year: 'May 2024', grade: 'CGPA 8.92' },
  { degree: 'B.Sc Mathematics', school: 'Vellalar College for Women', year: 'May 2022', grade: 'CGPA 8.3' },
]
