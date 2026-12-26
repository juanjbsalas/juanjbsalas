import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import Timeline, { type TimelineEntry } from '@/components/Timeline'
import Waypoint from '@/components/Waypoint'

const EXPERIENCE: TimelineEntry[] = [
  {
    role: 'Software Engineer Intern',
    company: 'BMW Group',
    logo: '/images/logos/bmw.webp',
    dates: 'August 2026 – December 2026',
    bullets: ['Digital twin dashboards + factory-floor security'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'American Express',
    logo: '/images/logos/american-express.webp',
    dates: 'June 2026 – August 2026',
    bullets: ['GenAI spend intelligence + data pipelines'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Wofford College',
    logo: '/images/logos/wofford.webp',
    dates: 'September 2025 – May 2026',
    bullets: ['Campus web tools + legacy modernization'],
  },
  {
    role: 'Software Engineer Apprentice',
    company: 'Red Ventures',
    logo: '/images/logos/red-ventures.webp',
    dates: 'June 2025 – August 2025',
    bullets: ['Travel tech + real-time data'],
  },
  {
    role: 'Energy Systems Research',
    company: 'Wofford College',
    logo: '/images/logos/wofford.webp',
    dates: 'May 2024 – May 2025',
    bullets: ['Energy data + peak demand'],
  },
  {
    role: 'Engineering Intern',
    company: 'Montes Electric INC',
    logo: '/images/logos/montes-electric.webp',
    dates: 'June 2023 – August 2023',
    bullets: ['Solar farm planning + payroll automation'],
  },
]

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <Waypoint drawOnScroll className="pb-8">
        <SectionLabel number="01">Experience</SectionLabel>
      </Waypoint>
      <Timeline items={EXPERIENCE} />
    </SectionWrapper>
  )
}
