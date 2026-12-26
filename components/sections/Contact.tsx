import { ArrowUpRight } from 'lucide-react'
import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import Waypoint from '@/components/Waypoint'

const CONTACT_LINKS = [
  { label: 'Email', href: 'mailto:jbsalas05@gmail.com', display: 'jbsalas05@gmail.com', external: false },
  { label: 'GitHub', href: 'https://github.com/juanjbsalas', display: 'github.com/juanjbsalas', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/juanjbsalas', display: 'linkedin.com/in/juanjbsalas', external: true },
]

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <Waypoint marker="peak" last className="pb-24">
        <SectionLabel number="07">Contact</SectionLabel>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-camo-900/75">
          I&apos;m always looking to learn something new and meet new people. Whether
          you have an opportunity, a question, or just want to say hi, my inbox is open.
        </p>
        <ul className="mt-8 flex max-w-md flex-col gap-4">
          {CONTACT_LINKS.map(({ label, href, display, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="group flex items-center justify-between gap-4 rounded-lg border border-camo-500 bg-surface p-4 transition-colors hover:border-camo-900"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-sm uppercase tracking-[0.14em] text-camo-900/75">{label}</span>
                  <span className="block font-medium [overflow-wrap:anywhere]">{display}</span>
                </span>
                {external && <ArrowUpRight size={16} aria-hidden="true" className="flex-shrink-0 text-accent" />}
              </a>
            </li>
          ))}
        </ul>
      </Waypoint>
    </SectionWrapper>
  )
}
