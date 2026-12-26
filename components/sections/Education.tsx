import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import Timeline, { type TimelineEntry } from '@/components/Timeline'
import Waypoint from '@/components/Waypoint'

const EDUCATION: TimelineEntry[] = [
  {
    role: 'BS Computer Science & Applied Mathematics',
    company: 'Wofford College',
    logo: '/images/logos/wofford.webp',
    dates: '2023-2027',
    bullets: [
      'Relevant courses: Data Structures & Algorithms, Algorithm Design & Analysis, Embedded Systems, Computer Architecture, Operating Systems, Theory of Computation, Applied AI, Complex Analysis, Modern Physics.',
    ],
  },
]

export default function Education() {
  return (
    <SectionWrapper id="education">
      <Waypoint drawOnScroll className="pb-8">
        <SectionLabel number="05">Education</SectionLabel>
      </Waypoint>
      <Timeline items={EDUCATION} />
    </SectionWrapper>
  )
}
