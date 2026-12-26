/** Numbered section heading, e.g. "01 / EXPERIENCE". The number is decorative, so screen readers skip it. */
export default function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-sm uppercase tracking-[0.14em] text-camo-900/75">
      <span aria-hidden="true">{number} / </span>
      {children}
    </h2>
  )
}
