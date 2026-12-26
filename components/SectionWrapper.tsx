interface SectionWrapperProps {
  id: string
  className?: string
  children: React.ReactNode
}

/** Section with consistent vertical padding and a centered max width. */
export default function SectionWrapper({ id, className = '', children }: SectionWrapperProps) {
  return (
    <section id={id} className={`py-24 px-6 lg:px-8 ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  )
}
