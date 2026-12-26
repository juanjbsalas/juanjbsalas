import ProjectCard, { type Project } from '@/components/ProjectCard'
import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import Waypoint from '@/components/Waypoint'

const PROJECTS: Project[] = [
  {
    title: '🌅 SunsetWatch',
    label: 'iOS App',
    highlight: 'In Progress',
    description:
      "An iOS app that tracks and notifies users of the best time to go outside for a sunset. Uses the device's location alongside live weather models to predict optimal sunset conditions throughout the day.",
    tech: ['Swift', 'SwiftUI', 'CoreLocation', 'WeatherKit'],
  },
  {
    title: '🏡 EstateWatch',
    label: 'Startup',
    highlight: 'Stealth',
    description:
      'A startup focused on streamlining the estate probate process end-to-end. More details are limited for business reasons, so stay tuned.',
    privateNote: 'Details withheld for business reasons',
  },
]

export default function CurrentlyBuilding() {
  return (
    <SectionWrapper id="building">
      <Waypoint drawOnScroll className="pb-8">
        <SectionLabel number="03">Currently Building</SectionLabel>
      </Waypoint>
      <Waypoint drawOnScroll className="pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Waypoint>
    </SectionWrapper>
  )
}
