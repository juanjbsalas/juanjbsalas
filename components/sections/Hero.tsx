import ContourName from '@/components/camo/ContourName'
import RotatingTitle from '@/components/RotatingTitle'
import TextLink from '@/components/TextLink'
import Waypoint from '@/components/Waypoint'

const EMPLOYERS = ['BMW Group', 'American Express', 'Red Ventures']

export default function Hero() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-24 lg:pt-28">
      <Waypoint marker="peak" className="pb-12">
        <p className="font-mono text-lg/5 font-medium uppercase tracking-[0.1em] sm:text-xl/5">
          <RotatingTitle />
        </p>
        <h1 className="relative mt-4 w-fit font-name text-[clamp(2rem,10.5vw,7.25rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
          Juan Salas
          <ContourName />
        </h1>
        <p className="mt-5 text-lg text-camo-900/75 sm:text-xl">
          Computer Science &amp; Applied Mathematics
          <span aria-hidden="true" className="hidden lg:inline"> · </span>
          <span className="block lg:inline">Wofford College</span>
        </p>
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
            <TextLink href="https://github.com/juanjbsalas">GitHub</TextLink>
            <TextLink href="https://linkedin.com/in/juanjbsalas">LinkedIn</TextLink>
          </div>
        </div>
      </Waypoint>

      <Waypoint drawOnScroll className="pb-24">
        <ul className="flex flex-col gap-x-2.5 sm:flex-row font-display text-xl font-bold">
          {EMPLOYERS.map((employer, i) => (
            <li key={employer}>
              {employer}
              {i < EMPLOYERS.length - 1 && <span aria-hidden="true" className="ml-2.5 hidden text-accent sm:inline">·</span>}
            </li>
          ))}
        </ul>
        <TextLink href="#experience">View Experience</TextLink>
      </Waypoint>
    </div>
  )
}
