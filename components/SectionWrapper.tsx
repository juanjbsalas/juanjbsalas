interface SectionWrapperProps {
  id: string
  children: React.ReactNode
}

/** Section with a centered max width. Its last Waypoint sets the space below, so the trail runs on unbroken. */
export default function SectionWrapper({ id, children }: SectionWrapperProps) {
  return (
    <section id={id}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">{children}</div>
    </section>
  )
}
