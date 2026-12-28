import { Lock } from 'lucide-react'
import Screenshots, { type Slide } from '@/components/Screenshots'
import TechList from '@/components/TechList'
import TextLink from '@/components/TextLink'

export interface Project {
  title: string
  description: string
  tech?: string[]
  slides?: Slide[]
  containSlides?: boolean
  /** Row cards hide their slides on phones unless this is set */
  slidesOnPhones?: boolean
  /** Small line above the title, such as the event, with an accented second part */
  label?: string
  highlight?: string
  tagline?: string
  /** Path of the project's research summary page on this site */
  researchUrl?: string
  githubUrl?: string
  liveUrl?: string
  /** Shown with a lock icon when details can't be shared */
  privateNote?: string
}

interface ProjectCardProps {
  project: Project
  /** featured: large, on offset strata. row: screenshot beside the text, hidden on phones. */
  variant?: 'featured' | 'card' | 'row'
}

const STRATUM = 'absolute inset-0 rounded-lg border border-camo-300 transition-transform duration-300'

const LAYOUT = {
  featured: 'gap-8 p-4 sm:p-8 lg:grid-cols-2 lg:gap-12',
  card: 'h-full content-start gap-5 p-4 sm:p-5',
  row: 'gap-5 p-4 sm:grid-cols-[2fr_3fr] sm:gap-6 sm:p-5 lg:grid-cols-[1fr_2fr] lg:gap-8',
}

export default function ProjectCard({ project, variant = 'card' }: ProjectCardProps) {
  const { title, description, tech, slides, containSlides, slidesOnPhones, label, highlight, tagline, researchUrl, githubUrl, liveUrl, privateNote } = project
  const featured = variant === 'featured'

  return (
    <article className="group relative h-full">
      {featured && (
        // Offset outlines read as strata under the card and spread apart on hover
        <>
          <span aria-hidden="true" className={`${STRATUM} translate-x-3 translate-y-3 motion-safe:group-hover:translate-x-5 motion-safe:group-hover:translate-y-5`} />
          <span aria-hidden="true" className={`${STRATUM} translate-x-1.5 translate-y-1.5 bg-cream motion-safe:group-hover:translate-x-2.5 motion-safe:group-hover:translate-y-2.5`} />
        </>
      )}
      <div className={`relative grid rounded-lg border border-camo-500 bg-surface ${LAYOUT[variant]}`}>
        {slides && (
          <div className={variant === 'row' && !slidesOnPhones ? 'hidden sm:block' : ''}>
            <Screenshots title={title} slides={slides} contain={containSlides} />
          </div>
        )}
        <div className={`flex min-w-0 flex-col ${featured ? 'gap-5' : 'gap-3'}`}>
          {label && (
            <p className="font-mono text-sm uppercase tracking-[0.14em] text-camo-900/75">
              {label}
              {highlight && <span className="text-accent"> · {highlight}</span>}
            </p>
          )}
          <h3 className={`font-extrabold tracking-tight ${featured ? 'text-[clamp(1.5rem,7.5vw,3rem)] leading-none' : 'text-2xl'}`}>
            {title}
          </h3>
          {tagline && <p className="text-lg font-medium">{tagline}</p>}
          <p className="leading-relaxed text-camo-900/75">{description}</p>
          {tech && (
            <div className="border-t border-camo-300 pt-3">
              <TechList items={tech} />
            </div>
          )}
          {privateNote && (
            <p className="flex items-center gap-2 border-t border-camo-300 pt-3 text-sm text-camo-900/75">
              <Lock size={14} aria-hidden="true" />
              {privateNote}
            </p>
          )}
          {(researchUrl || githubUrl || liveUrl) && (
            <div className="flex flex-wrap gap-x-6">
              {researchUrl && <TextLink href={researchUrl}>Research summary</TextLink>}
              {githubUrl && <TextLink href={githubUrl}>Code</TextLink>}
              {liveUrl && <TextLink href={liveUrl}>Live site</TextLink>}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
