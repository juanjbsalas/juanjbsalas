import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'

const LINK = 'inline-flex items-center gap-1 py-2 font-mono text-sm uppercase tracking-[0.14em] text-accent underline underline-offset-4 hover:decoration-2'

/** Mono text link. In-page links get a down arrow and pages of this site a right arrow; other links open in a new tab. */
export default function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={LINK}>
        {children}
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    )
  }
  const inPage = href.startsWith('#')
  const Arrow = inPage ? ArrowDown : ArrowUpRight
  return (
    <a href={href} {...(!inPage && { target: '_blank', rel: 'noopener noreferrer' })} className={LINK}>
      {children}
      <Arrow size={14} aria-hidden="true" />
    </a>
  )
}
