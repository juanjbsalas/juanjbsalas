import SectionWrapper from '@/components/SectionWrapper'
import Timeline, { type TimelineEntry } from '@/components/Timeline'

export const EXPERIENCE: TimelineEntry[] = [
  {
    role: 'Software Engineer Intern',
    company: 'BMW Group',
    dates: 'August 2026 – December 2026',
    logo: '/images/BMW.webp',
    bullets: ['Digital twin dashboards + factory-floor security'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'American Express',
    dates: 'June 2026 – August 2026',
    logo: '/images/american-express-logo.png',
    bullets: ['GenAI spend intelligence + data pipelines'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Wofford College',
    dates: 'September 2025 – May 2026',
    logo: '/images/wofford-terrier.png',
    bullets: ['Campus web tools + legacy modernization'],
  },
  {
    role: 'Software Engineer Apprentice',
    company: 'Red Ventures',
    dates: 'June 2025 – August 2025',
    logo: '/images/red-ventures-logo.png',
    bullets: ['Travel tech + real-time data'],
  },
  {
    role: 'Energy Systems Research',
    company: 'Wofford College',
    dates: 'May 2024 – May 2025',
    logo: '/images/wofford-terrier.png',
    bullets: ['Energy data + peak demand'],
  },
  {
    role: 'Engineering Intern',
    company: 'Montes Electric INC',
    dates: 'June 2023 – August 2023',
    logo: '/images/montes-electic-logo.png',
    bullets: ['Solar farm planning + payroll automation'],
  },
]

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <h2 className="mb-12 text-3xl sm:text-4xl font-bold text-camo-900 tracking-tight">
        Experience
      </h2>
      <Timeline items={EXPERIENCE} />
    </SectionWrapper>
  )
}
