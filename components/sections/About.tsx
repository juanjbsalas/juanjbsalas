import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import TechList from '@/components/TechList'
import Waypoint from '@/components/Waypoint'

// Ordered roughly by how often recruiters search for each skill
const SKILLS = [
  'Python',
  'Java',
  'JavaScript',
  'TypeScript',
  'SQL',
  'React',
  'Node.js',
  'AWS Athena',
  'Docker',
  'Git',
  'C++',
  'C#',
  '.NET',
  'Next.js',
  'REST APIs',
  'CI/CD',
  'Linux',
  'Agile',
  'SQL Server',
  'PostgreSQL',
  'HTML5',
  'CSS3',
  'C',
  'Tailwind CSS',
  'GitHub',
  'ETL Pipelines',
  'Supabase',
  'Automation',
  'PowerShell',
  'Flask',
  'R',
  'Selenium',
  'Vercel',
  'Arduino',
  'VB',
  'Assembly',
  'Sourcetree',
]

export default function About() {
  return (
    <SectionWrapper id="about">
      <Waypoint drawOnScroll className="pb-24">
        <SectionLabel number="07">About Me</SectionLabel>
        <div className="mt-6 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-camo-900/75">
          <p>
            I&apos;m Juan Salas, a Computer Science and Applied Mathematics student at{' '}
            <span className="text-camo-700 font-medium">Wofford College</span>,
            passionate about building software that is both useful and well-crafted. I enjoy the full
            stack; from designing intuitive user interfaces to architecting databases and APIs that
            power them.
          </p>
          <p>
            Right now I&apos;m focused on{' '}
            <span className="text-camo-700 font-medium">EstateWatch</span>. I&apos;m also deepening my skills in
            databases, cloud architecture, and full-stack web development. My goal is to work at a
            company where I can contribute to impactful products, grow quickly, and eventually build
            my own.
          </p>
          <p>
            Outside of engineering, I competed as a swimmer for 12 years, including 3 years of
            Open Water Swimming. I bring that same work ethic and discipline to everything
            I build.
          </p>
        </div>

        <h3 className="mb-3 mt-10 font-mono text-sm font-normal uppercase tracking-[0.14em] text-camo-900/75">
          Technologies &amp; Tools
        </h3>
        <div className="max-w-2xl">
          <TechList items={SKILLS} />
        </div>
      </Waypoint>
    </SectionWrapper>
  )
}
