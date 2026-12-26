import type { TimelineEntry } from '@/components/Timeline'
import Waypoint from '@/components/Waypoint'

interface TimelineItemProps extends TimelineEntry {
  /** Adds the space before the next section */
  endsSection?: boolean
}

export default function TimelineItem({ role, company, logo, dates, bullets, endsSection = false }: TimelineItemProps) {
  return (
    <Waypoint drawOnScroll className={endsSection ? 'pb-24' : 'pb-10'}>
      <div className="flex max-w-2xl gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          data-company={company}
          className="h-8 w-8 flex-shrink-0 bg-camo-500 sm:h-10 sm:w-10 [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
          style={{ maskImage: `url(${logo})` }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-x-6 md:flex-row md:items-baseline md:justify-between">
            <h3 className="font-sans text-base font-normal text-camo-900/75">
              <span className="font-display text-xl font-bold text-camo-900 md:mr-2">{company}</span>{' '}
              <span className="block md:inline-block">{role}</span>
            </h3>
            <p className="font-mono text-sm text-camo-900/75 md:whitespace-nowrap">{dates}</p>
          </div>

          {bullets && (
            <ul className="mt-2 space-y-2">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex gap-2.5 leading-relaxed text-camo-900/75">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-camo-500" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Waypoint>
  )
}
