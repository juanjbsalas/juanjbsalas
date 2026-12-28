import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import Footer from '@/components/Footer'
import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import SubpageHeader from '@/components/SubpageHeader'
import TextLink from '@/components/TextLink'
import Waypoint from '@/components/Waypoint'

const TITLE = 'Maximizing Accessibility in Spartanburg’s Bus System'
const DESCRIPTION =
  'A scoring model that rates a bus stop in Spartanburg, SC by the everyday services within walking distance. A mathematical modeling research project at Wofford College.'
const REPORT_PDF = '/papers/spartanburg-bus-accessibility.pdf'
const IMAGES = '/images/bus-accessibility'

export const metadata: Metadata = {
  title: `${TITLE} | Juan Salas`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/projects/spartanburg-bus-accessibility/',
    siteName: 'Juan Salas Portfolio',
    locale: 'en_US',
    type: 'article',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const STATS = [
  { value: '8', label: 'service categories, weighted 1 to 10' },
  { value: '0.6 mi', label: 'walking radius around each stop' },
  { value: '74 vs 36', label: 'score of a shopping-district stop vs a residential stop' },
  { value: '20.8%', label: 'of the county’s workers have one vehicle or none' },
]

const WEIGHTS = [
  { service: 'Grocery store', symbol: 'g', points: 10 },
  { service: 'Pharmacy', symbol: 'p', points: 9 },
  { service: 'Medical facilities', symbol: 'm', points: 5 },
  { service: 'Places of worship', symbol: 't', points: 4 },
  { service: 'Laundromats', symbol: 'l', points: 3 },
  { service: 'Community centers', symbol: 'c', points: 2 },
  { service: 'Retail stores', symbol: 's', points: 2 },
  { service: 'Restaurants', symbol: 'r', points: 1 },
]

interface StopScore {
  score: number
  stop: string
  found: string
}

const FULL_MODEL: StopScore[] = [
  {
    score: 74,
    stop: 'Dorman Centre Stop 2 Inbound',
    found: 'Shopping district: 4 grocery stores, 3 medical facilities, 2 places of worship, 14 retail stores and 13 restaurants.',
  },
  {
    score: 36,
    stop: 'South Liberty Stop 2 Inbound',
    found: 'Residential: 7 places of worship, 1 laundromat, 1 retail store, 1 community center and 1 restaurant.',
  },
]

const TOP_THREE: StopScore[] = [
  {
    score: 49,
    stop: 'North Church Stop 3 Outbound',
    found: 'Beside a medical complex: 1 grocery store, 5 pharmacies and 6 medical facilities.',
  },
  {
    score: 24,
    stop: 'Hillcrest Stop 2 Inbound',
    found: 'Shopping district: 4 grocery stores, 4 pharmacies and 1 medical facility.',
  },
  {
    score: 15,
    stop: 'Hillcrest Stop 2 Outbound',
    found: 'Mostly residential: 1 grocery store and 1 medical facility.',
  },
  {
    score: 0,
    stop: 'Crestview Stop 2 Inbound',
    found: 'Residential: no grocery store, pharmacy or medical facility.',
  },
]

const PROSE = 'mt-6 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-camo-900/75'
const SUBHEADING = 'mt-10 font-mono text-sm font-normal uppercase tracking-[0.14em] text-camo-900/75'

function ReportLink() {
  return (
    <a
      href={REPORT_PDF}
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

function Figure({ src, alt, width, height, priority, children }: FigureProps) {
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

function Bullets({ items }: { items: React.ReactNode[] }) {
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

function Scores({ items }: { items: StopScore[] }) {
  return (
    <ul className="mt-4 max-w-2xl divide-y divide-camo-300 border-y border-camo-300">
      {items.map(({ score, stop, found }) => (
        <li key={stop} className="flex items-baseline gap-4 py-3">
          <p className="w-12 flex-shrink-0 text-right font-display text-3xl font-extrabold">
            <span className="sr-only">Score </span>
            {score}
          </p>
          <div>
            <p className="font-display text-lg font-bold">{stop}</p>
            <p className="leading-relaxed text-camo-900/75">{found}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

const Strong = ({ children }: { children: React.ReactNode }) => (
  <strong className="font-medium text-camo-900">{children}</strong>
)

export default function BusAccessibility() {
  return (
    <>
      <SubpageHeader />
      <main id="main" className="pt-8 lg:pt-12">
        <SectionWrapper id="overview">
          <Waypoint marker="peak" className="pb-12">
            <p className="font-mono text-sm uppercase tracking-[0.14em] text-camo-900/75">
              Research<span className="text-accent"> · Wofford College · May 2024</span>
            </p>
            <h1 className="mt-4 max-w-2xl text-[clamp(2rem,6vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight">
              {TITLE}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-camo-900/75 sm:text-xl">
              A scoring model that rates a bus stop in Spartanburg, South Carolina by the everyday services a rider
              can walk to from it. I built it with four classmates in MATH 320, Mathematical Modeling, at Wofford
              College, and we presented it to community members.
            </p>
            <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              {STATS.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug text-camo-900/75">{label}</dt>
                  <dd className="font-display text-2xl font-extrabold sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <ReportLink />
            </div>
          </Waypoint>
          {/* flow-root keeps the figure's top margin inside the waypoint, or the trail breaks */}
          <Waypoint drawOnScroll className="flow-root pb-16">
            <Figure
              src={`${IMAGES}/presenting.webp`}
              alt="Caroline Kirk and Juan Salas standing on either side of their research poster, which is clipped to an easel"
              width={1600}
              height={900}
              priority
            >
              Caroline Kirk and I presenting our poster at an off-campus community event, May 2024.
            </Figure>
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="problem">
          <Waypoint drawOnScroll className="pb-16">
            <SectionLabel>Why it matters</SectionLabel>
            <div className={PROSE}>
              <p>
                Spartanburg is growing, and its public transportation has to grow with it. In 2022 Census Bureau data
                for Spartanburg County, about 33,000 of 160,000 workers (20.8%) had one vehicle or none available to
                them, and about 2,700 had none.
              </p>
              <p>
                A community partner and our professor asked the class to find a way to maximize access to services
                and amenities through the city’s bus system. My team’s answer was a score for how useful a stop’s
                location is, so that existing stops can be compared and locations for new stops can be evaluated.
              </p>
            </div>
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="data">
          <Waypoint drawOnScroll className="pb-16">
            <SectionLabel>Data</SectionLabel>
            <Bullets
              items={[
                <>
                  <Strong>Services and amenities.</Strong> Spreadsheets of the city’s grocery stores (39), medical
                  facilities (21), pharmacies (16) and laundromats (15), plus restaurants, retail stores, places of
                  worship and community centers, collected by hand from Google Maps and City of Spartanburg websites.
                </>,
                <>
                  <Strong>Bus stops.</Strong> The name and coordinates of every stop on the system’s 8 routes.
                </>,
                <>
                  <Strong>Vehicle access.</Strong> The Census Bureau’s 2022 table of means of transportation to work
                  by vehicles available, summarized in a Python notebook with pandas and Matplotlib.
                </>,
                <>
                  <Strong>Maps.</Strong> Every stop with a 0.6-mile circle around it, over the city’s grocery stores,
                  pharmacies and medical facilities, plus detailed maps of two stops. Made by Elizabeth Jordan and
                  Michael Long.
                </>,
              ]}
            />
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="model">
          <Waypoint drawOnScroll className="pb-16">
            <SectionLabel>Model</SectionLabel>
            <div className={PROSE}>
              <p>
                A stop’s accessibility score <span className="font-mono">P</span> is a weighted count of the services
                within 0.6 miles of it, about a 15-minute walk at an older adult’s pace.
              </p>
            </div>
            <p className="mt-6 max-w-2xl font-mono text-lg text-camo-900 sm:text-xl">
              P = 10g + 9p + 5m + 4t + 3l + 2c + 2s + r
            </p>
            <table className="mt-6 w-full max-w-md text-left">
              <caption className="sr-only">Points per service in the accessibility score</caption>
              <thead>
                <tr className="border-b border-camo-500 font-mono text-sm text-camo-900/75">
                  <th scope="col" className="py-2 pr-4 font-normal">Service</th>
                  <th scope="col" className="py-2 pr-4 font-normal">Symbol</th>
                  <th scope="col" className="py-2 text-right font-normal">Points</th>
                </tr>
              </thead>
              <tbody>
                {WEIGHTS.map(({ service, symbol, points }) => (
                  <tr key={symbol} className="border-b border-camo-300">
                    <th scope="row" className="py-2 pr-4 font-normal">{service}</th>
                    <td className="py-2 pr-4 font-mono">{symbol}</td>
                    <td className="py-2 text-right font-mono">{points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={PROSE}>
              <p>
                The weights follow how often people use a service and how essential it is, so groceries, pharmacies
                and medical care rank highest. Grocery stores and pharmacies count once, however many are in range,
                because they cluster along the routes and several in one circle would skew the score. Every other
                service counts once per location.
              </p>
            </div>
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="results">
          <Waypoint drawOnScroll className="pb-16">
            <SectionLabel>Results</SectionLabel>
            <h3 className={SUBHEADING}>Full model: two opposite stops</h3>
            <Scores items={FULL_MODEL} />
            <Figure
              src={`${IMAGES}/dorman-centre.webp`}
              alt="Map of the 0.6-mile circle around the Dorman Centre stop, crowded with markers for restaurants, retail stores and grocery stores"
              width={1172}
              height={712}
            >
              Dorman Centre Stop 2 Inbound, in one of the city’s densest shopping districts. Score: 74.
            </Figure>
            <Figure
              src={`${IMAGES}/south-liberty.webp`}
              alt="Map of the 0.6-mile circle around the South Liberty stop, where most of the few markers are places of worship"
              width={1172}
              height={719}
            >
              South Liberty Stop 2 Inbound, in a residential district in the south of the city. Score: 36.
            </Figure>

            <h3 className={SUBHEADING}>Three highest-weighted services: four more stops</h3>
            <Scores items={TOP_THREE} />
            <Figure
              src={`${IMAGES}/grocery-coverage.webp`}
              alt="Map of Spartanburg’s eight bus routes with a 0.6-mile circle around every stop and a marker for every grocery store"
              width={1171}
              height={682}
            >
              Grocery stores against the 0.6-mile circle around every stop. The same map exists for pharmacies and
              medical facilities.
            </Figure>

            <h3 className={SUBHEADING}>Sensitivity check</h3>
            <div className={PROSE}>
              <p>
                Scored on those three services alone, Dorman Centre gets 25 and South Liberty 0. The order holds, so
                the short version of the model ranks these two stops the same way as the full one.
              </p>
              <p>
                The model separated commercial stops from residential ones as we expected, and it showed how uneven
                access is from stop to stop: from the Crestview stop, a rider cannot walk to a grocery store, a
                pharmacy or a medical facility.
              </p>
            </div>
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="role">
          <Waypoint drawOnScroll className="pb-16">
            <SectionLabel>My role</SectionLabel>
            <Bullets
              items={[
                <>
                  <Strong>Scoring model.</Strong> Worked on its design: the service categories, their weights, the
                  once-only rule for grocery stores and pharmacies, and the walking radius.
                </>,
                <>
                  <Strong>Data collection.</Strong> Gathered names and addresses of services by hand from Google Maps
                  and city websites.
                </>,
                <>
                  <Strong>Census analysis.</Strong> Wrote the Python notebook (pandas, Matplotlib) behind the
                  vehicle-access figures.
                </>,
                <>
                  <Strong>Presenting.</Strong> Presented the poster to community members with Caroline Kirk.
                </>,
              ]}
            />
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="limits">
          <Waypoint drawOnScroll className="pb-16">
            <SectionLabel>Limits and next steps</SectionLabel>
            <Bullets
              items={[
                'The weights are our own estimates of importance. We did not have time to ask riders where they need to go.',
                'The score measures what is near a stop, not who lives near it. Residential areas are not an input.',
                'A circle ignores walkability: a highway or a missing sidewalk inside it counts the same as an easy walk. The walking pace is one value, for older adults, and does not account for riders with physical disabilities.',
                'We scored six stops. The next step is to score every stop, use the median to set the line between a good and a bad stop, and take the weights to the community before recommending changes to the county.',
              ]}
            />
          </Waypoint>
        </SectionWrapper>

        <SectionWrapper id="credits">
          <Waypoint last className="pb-24">
            <SectionLabel>Team and credits</SectionLabel>
            <div className={PROSE}>
              <p>
                <Strong>Team:</Strong> Townshend Gillespie, Caroline Kirk, Aidan Langston-Smith, Ryan Methot and Juan
                Salas. <Strong>Advisor:</Strong> Dr. Rachel Grotheer, Department of Mathematics, Wofford College.{' '}
                <Strong>Maps:</Strong> Elizabeth Jordan and Michael Long.
              </p>
              <p>The full method, data tables and references are in the technical report.</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ReportLink />
              <TextLink href="/#projects">More projects</TextLink>
            </div>
          </Waypoint>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  )
}
