import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import Timeline, { type TimelineEntry } from '@/components/Timeline'
import Waypoint from '@/components/Waypoint'

const OTHER_EXPERIENCE: TimelineEntry[] = [
  {
    role: 'Head Resident Assistant',
    company: 'Wofford College',
    dates: 'August 2025 – May 2026',
    bullets: ['Managed 10+ RAs across 400+ residents; received RA of the Year award (for a second time) 🏆'],
  },
  {
    role: 'Resident Assistant',
    company: 'Wofford College',
    dates: 'August 2024 – May 2025',
    bullets: ['Received First-Year RA of the Year award 🏆'],
  },
  {
    role: 'Information Technology Help Desk',
    company: 'Wofford College',
    dates: 'October 2024 – November 2024',
    bullets: [
      'Provided technical support to students, faculty, and staff, troubleshooting hardware, software, account, and network issues across campus.',
    ],
  },
]

export default function OtherExperience() {
  return (
    <SectionWrapper id="other-experience" className="bg-camo-100/30">
      <Waypoint drawOnScroll className="pb-8">
        <SectionLabel number="04">Other Experience</SectionLabel>
      </Waypoint>
      <Timeline items={OTHER_EXPERIENCE} />
    </SectionWrapper>
  )
}
