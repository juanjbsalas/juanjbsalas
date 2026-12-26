import { ArrowDown, ArrowUpRight } from 'lucide-react'

/** Mono text link. In-page links get a down arrow; other links open in a new tab. */
export default function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const inPage = href.startsWith('#')
  const Arrow = inPage ? ArrowDown : ArrowUpRight
  return (
    <a
      href={href}
      {...(!inPage && { target: '_blank', rel: 'noopener noreferrer' })}
      className="inline-flex items-center gap-1 py-2 font-mono text-sm uppercase tracking-[0.14em] text-accent underline underline-offset-4 hover:decoration-2"
    >
      {children}
      <Arrow size={14} aria-hidden="true" />
    </a>
  )
}
