import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import Footer from '@/components/Footer'
import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import SubpageHeader from '@/components/SubpageHeader'
import TextLink from '@/components/TextLink'
import Waypoint from '@/components/Waypoint'

// Parts shared by the research summary pages in app/projects/.
// Text stays inside max-w-2xl, where .contour-mask fades the background lines; only figures go wider.

export const PROSE = 'mt-6 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-camo-900/75'
export const SUBHEADING = 'mt-10 font-mono text-sm font-normal uppercase tracking-[0.14em] text-camo-900/75'

/** Metadata of a research page. Setting openGraph drops the site's preview image, so the page folder needs its own opengraph-image file. */
export function researchMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: `${title} | Juan Salas`,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Juan Salas Portfolio',
      locale: 'en_US',
      type: 'article',
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

/** Button that opens the report. A plain anchor: next/link must not point at a file. */
export function ReportLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md bg-camo-900 px-6 py-3 font-medium text-cream transition-colors hover:bg-camo-700"
    >
      Read the technical report (PDF)
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

interface FigureProps {
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
  children: React.ReactNode
}

export function Figure({ src, alt, width, height, priority, children }: FigureProps) {
  return (
    <figure className="mt-8 max-w-3xl">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full rounded-lg border border-camo-300 dark:brightness-90"
      />
      <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-camo-900/75">{children}</figcaption>
    </figure>
  )
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-6 max-w-2xl space-y-3 text-lg leading-relaxed text-camo-900/75">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-camo-500" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export const Strong = ({ children }: { children: React.ReactNode }) => (
  <strong className="font-medium text-camo-900">{children}</strong>
)

interface TableProps {
  caption: string
  /** The first column holds the row headings. The others are set in mono; `right` is for numbers. */
  columns: { label: string; right?: boolean }[]
  rows: (string | number)[][]
  /** Tailwind max-width class */
  width: string
}

/** Data table. Its header has no wide letter-spacing: with it the table overflows at 320px. */
export function Table({ caption, columns, rows, width }: TableProps) {
  const cell = (i: number) => `py-2 ${i < columns.length - 1 ? 'pr-4 ' : ''}${columns[i].right ? 'text-right ' : ''}`
  return (
    <table className={`mt-6 w-full ${width} text-left`}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-camo-500 font-mono text-sm text-camo-900/75">
          {columns.map(({ label }, i) => (
            <th key={label} scope="col" className={`${cell(i)}font-normal`}>{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([heading, ...values]) => (
          <tr key={heading} className="border-b border-camo-300">
            <th scope="row" className={`${cell(0)}font-normal`}>{heading}</th>
            {values.map((value, i) => (
              <td key={i} className={`${cell(i + 1)}font-mono`}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

interface ResearchSectionProps {
  id: string
  title: string
  children: React.ReactNode
}

/** One titled section on the trail. */
export function ResearchSection({ id, title, children }: ResearchSectionProps) {
  return (
    <SectionWrapper id={id}>
      <Waypoint drawOnScroll className="pb-16">
        <SectionLabel>{title}</SectionLabel>
        {children}
      </Waypoint>
    </SectionWrapper>
  )
}

interface ResearchPageProps {
  /** When the work was done, shown after "Research · Wofford College" */
  date: string
  title: string
  lead: React.ReactNode
  stats: { value: string; label: string }[]
  /** Path of the report PDF in public/ */
  reportHref: string
  /** The Figure under the overview */
  hero: React.ReactNode
  /** Paragraphs of the closing "Team and credits" section */
  credits: React.ReactNode
  /** The sections between the overview and the credits */
  children: React.ReactNode
}

/** Research summary page: header, overview, the page's own sections, credits with the report link, footer. */
export function ResearchPage({ date, title, lead, stats, reportHref, hero, credits, children }: ResearchPageProps) {
  return (
    <>
      <SubpageHeader />
      <main id="main" className="pt-8 lg:pt-12">
        <SectionWrapper id="overview">
          <Waypoint marker="peak" className="pb-12">
            <p className="font-mono text-sm uppercase tracking-[0.14em] text-camo-900/75">
              Research<span className="text-accent">{` · Wofford College · ${date}`}</span>
            </p>
            <h1 className="mt-4 max-w-2xl text-[clamp(2rem,6vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-camo-900/75 sm:text-xl">{lead}</p>
            <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug text-camo-900/75">{label}</dt>
                  <dd className="font-display text-2xl font-extrabold sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <ReportLink href={reportHref} />
            </div>
          </Waypoint>
          {/* flow-root keeps the figure's top margin inside the waypoint, or the trail breaks */}
          <Waypoint drawOnScroll className="flow-root pb-16">
            {hero}
          </Waypoint>
        </SectionWrapper>

        {children}

        <SectionWrapper id="credits">
          <Waypoint last className="pb-24">
            <SectionLabel>Team and credits</SectionLabel>
            <div className={PROSE}>{credits}</div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ReportLink href={reportHref} />
              <TextLink href="/#projects">More projects</TextLink>
            </div>
          </Waypoint>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  )
}
