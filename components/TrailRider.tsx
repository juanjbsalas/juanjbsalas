'use client'

import { useEffect, useRef } from 'react'

const PATH_SAMPLES = 60
/** From the first segment's top to the car's tail: 5px of peak triangle, then a 6px gap */
const START_GAP = 11
const FADE_PX = 48

/** The trail segments from the hero down to the BMW entry, whose logo reacts when the car arrives. */
function findRoute() {
  const logo = document.querySelector<HTMLElement>('#experience [data-company="BMW Group"]')
  const destination = logo?.closest('li')?.querySelector('svg.trail')
  if (!logo || !destination) return null
  const trails = Array.from(document.querySelectorAll('main svg.trail'))
  return { logo, segments: trails.slice(0, trails.indexOf(destination) + 1) }
}

/** Points along the path every Waypoint segment shares, in its 24 by 100 viewBox. */
function samplePath(segment: Element) {
  const path = segment.querySelector('path')!
  const length = path.getTotalLength()
  return Array.from({ length: PATH_SAMPLES + 1 }, (_, i) => path.getPointAtLength((i / PATH_SAMPLES) * length))
}

/** Decorative car that drives down the trail with the scroll position and parks at the BMW entry. */
export default function TrailRider() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const car = ref.current
    let route = findRoute()
    if (!car || !route || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const points = samplePath(route.segments[0])
    let frame = 0

    const update = () => {
      frame = 0
      if (!route) return
      const rects = route.segments.map((segment) => segment.getBoundingClientRect())
      const main = car.parentElement!.getBoundingClientRect()

      /** X of the trail at a viewport Y */
      const trailX = (y: number) => {
        const rect = rects.find(({ bottom }) => y <= bottom) ?? rects[rects.length - 1]
        const pathY = ((y - rect.top) / rect.height) * 100
        const next = Math.max(1, points.findIndex((point) => point.y >= pathY))
        const [a, b] = [points[next - 1], points[next]]
        const pathX = a.x + ((b.x - a.x) * (pathY - a.y)) / (b.y - a.y)
        return rect.left + (pathX * rect.width) / 24
      }

      const start = rects[0].top + START_GAP + car.offsetHeight / 2
      const end = rects[rects.length - 1].top
      // Arrive when the BMW marker is 40% down the screen
      const endScroll = end + window.scrollY - window.innerHeight * 0.4
      const progress = endScroll > 0 ? Math.min(Math.max(window.scrollY / endScroll, 0), 1) : 1
      const y = start + progress * (end - start)

      // Lean along the line between the axles, which smooths the joins between segments
      const axle = car.offsetHeight / 3
      const angle = -Math.atan2(trailX(y + axle) - trailX(y - axle), axle * 2)
      const scale = Math.min((end - y) / FADE_PX, 1)
      car.style.transform = `translate(${trailX(y) - main.left}px, ${y - main.top}px) translate(-50%, -50%) rotate(${angle}rad) scale(${scale})`
      car.style.opacity = String(scale)

      if (progress === 1) route.logo.dataset.arrived = 'true'
      else delete route.logo.dataset.arrived
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onResize = () => {
      route = findRoute()
      schedule()
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="trail-rider pointer-events-none absolute left-0 top-0 z-10 h-[30px] w-[14px] opacity-0 motion-reduce:hidden sm:h-[42px] sm:w-5"
    >
      {/* Top-down SUV with its nose pointing down */}
      <svg viewBox="0 0 20 42" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="headlight-beam" x1="0" y1="0" x2="0" y2="1" className="text-accent">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M3.5 40 0 64H9L6.5 40ZM13.5 40 11 64H20L16.5 40Z" fill="url(#headlight-beam)" className="hidden dark:block" />
        {/* Mirrors, then body */}
        <path d="M0.5 26.5h3v2.2h-2.4zM19.5 26.5h-3v2.2h2.4z" className="fill-camo-900" />
        <path
          d="M5.5 0.5h9Q17.6 0.5 17.9 4L18.2 13V31L17.7 37Q17 41.5 12.5 41.5H7.5Q3 41.5 2.3 37L1.8 31V13L2.1 4Q2.4 0.5 5.5 0.5Z"
          className="fill-camo-900"
        />
        {/* Windshield, rear window, side windows */}
        <path
          d="M3.8 30.2Q10 33.2 16.2 30.2L14.8 25.4Q10 26.8 5.2 25.4ZM4.8 3.6H15.2L14.2 7H5.8ZM3.3 9.5 4.6 10.6V23.4L3.3 26.6ZM16.7 9.5 15.4 10.6V23.4L16.7 26.6Z"
          className="fill-cream"
        />
        <path d="M2.9 35.6 7.6 39 7 41.1Q3.5 40.7 2.9 35.6ZM17.1 35.6 12.4 39 13 41.1Q16.5 40.7 17.1 35.6Z" className="fill-accent" />
      </svg>
    </div>
  )
}
