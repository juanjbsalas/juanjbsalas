interface WaypointProps {
  marker?: 'ring' | 'peak'
  last?: boolean
  drawOnScroll?: boolean
  className?: string
  children: React.ReactNode
}

/** One stop on the trail: a marker on the left spine and a winding segment down to the next stop. */
export default function Waypoint({ marker = 'ring', last = false, drawOnScroll = false, className = '', children }: WaypointProps) {
  return (
    <div className={`relative pl-10 sm:pl-14 ${className}`}>
      {!last && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 100"
          preserveAspectRatio="none"
          className={`trail absolute left-0 top-3 h-full w-6 text-accent ${drawOnScroll ? 'trail-scroll' : ''}`}
        >
          <path
            d="M12 0C23 26 1 64 12 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
      {marker === 'peak' ? (
        <svg aria-hidden="true" viewBox="0 0 16 14" className="absolute left-1 top-1 h-3.5 w-4 text-accent">
          <path d="M8 1 15 13H1Z" fill="currentColor" />
        </svg>
      ) : (
        <span aria-hidden="true" className="absolute left-[6px] top-[6px] h-3 w-3 rounded-full border-2 border-accent bg-cream" />
      )}
      {children}
    </div>
  )
}
