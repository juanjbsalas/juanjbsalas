import type { TimelineEntry } from '@/components/Timeline'
import Waypoint from '@/components/Waypoint'

interface TimelineItemProps extends TimelineEntry {
  /** Adds the space before the next section */
  endsSection?: boolean
}

export default function TimelineItem({ role, company, dates, bullets, endsSection = false }: TimelineItemProps) {
  return (
    <Waypoint drawOnScroll className={endsSection ? 'pb-24' : 'pb-10'}>
      <div className="max-w-2xl">
        <div className="flex flex-col gap-x-6 md:flex-row md:items-baseline md:justify-between">
          <h3 className="font-sans text-base font-normal text-camo-900/75">
            <span className="font-display text-xl font-bold text-camo-900 md:mr-2">{company}</span>{' '}
            <span className="block md:inline-block">{role}</span>
          </h3>
          <p className="whitespace-nowrap font-mono text-sm text-camo-900/75">{dates}</p>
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
    </Waypoint>
  )
}
