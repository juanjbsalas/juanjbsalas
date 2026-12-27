/** Section heading. The 24px line height centers it on the trail marker. */
export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl/6 font-bold tracking-tight sm:text-3xl/6">{children}</h2>
}
