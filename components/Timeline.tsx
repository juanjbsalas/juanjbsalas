import TimelineItem from '@/components/TimelineItem'

export interface TimelineEntry {
  role: string
  company: string
  /** Shape only: TimelineItem fills it with a palette color */
  logo: string
  dates: string
  bullets?: string[]
}

export default function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ol>
      {items.map((item, i) => (
        <li key={i}>
          <TimelineItem {...item} endsSection={i === items.length - 1} />
        </li>
      ))}
    </ol>
  )
}
