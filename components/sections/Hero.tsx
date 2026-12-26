import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Waypoint from '@/components/Waypoint'
import { EXPERIENCE } from '@/components/sections/Experience'

const HIGHLIGHTED_COMPANIES = ['BMW Group', 'American Express', 'Red Ventures']
const HIGHLIGHTS = EXPERIENCE.filter(({ company }) => HIGHLIGHTED_COMPANIES.includes(company))

const TEXT_LINK =
  'inline-flex items-center gap-1 py-2 font-mono text-sm uppercase tracking-[0.14em] text-accent underline underline-offset-4 hover:decoration-2'

export default function Hero() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-24 lg:pt-28 pb-16">
      <Waypoint marker="peak" className="pb-12">
        <p className="font-mono text-sm uppercase tracking-[0.14em] text-camo-900/75">Software Engineer</p>
        <h1 className="mt-4 text-[clamp(3.25rem,10.5vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
          Juan Salas
        </h1>
        <p className="mt-5 text-xl sm:text-2xl font-medium">CS &amp; Applied Math · Wofford College</p>
        <p className="mt-3 flex items-start gap-2.5 text-camo-900/75">
          <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Open for Spring 2027, Summer 2027, and Fall 2027 opportunities
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="#contact"
            className="rounded-md bg-camo-900 px-6 py-3 font-medium text-cream transition-colors hover:bg-camo-700"
          >
            Contact Me
          </a>
          <div className="flex gap-6">
            <a href="https://github.com/juanjbsalas" target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="https://linkedin.com/in/juanjbsalas" target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Waypoint>

      <ul>
        {HIGHLIGHTS.map(({ company, role, dates }) => (
          <li key={company}>
            <Waypoint className="pb-6">
              <div className="flex max-w-2xl flex-col gap-x-6 md:flex-row md:items-baseline md:justify-between">
                <p>
                  <span className="font-display text-xl font-bold">{company}</span>
                  <span className="block text-camo-900/75 md:ml-3 md:inline">{role}</span>
                </p>
                <p className="whitespace-nowrap font-mono text-sm text-camo-900/75">{dates}</p>
              </div>
            </Waypoint>
          </li>
        ))}
      </ul>
      <Waypoint last>
        <a href="#experience" className={`${TEXT_LINK} -mt-2`}>
          View Experience
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </Waypoint>
    </div>
  )
}
