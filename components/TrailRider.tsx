'use client'

import { useEffect, useRef } from 'react'

const PATH_SAMPLES = 60
/** From the first segment's top to the car's tail: 5px of peak triangle, then a 6px gap */
const START_GAP = 11
/** How far above the logo the car leaves the trail */
const SWERVE_PX = 60
/** Lean of the car when it hits the logo */
const CRASH_ANGLE = -0.95
/** Scrolling back above this share of the drive puts the car back on the trail */
const RESET_PROGRESS = 0.9
const SPARK_ANGLES = [-100, -62, -30, 8, 38, 74, 112]

/** The trail segments from the hero down to the BMW entry, whose logo the car hits. */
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

/** Decorative car that drives down the trail with the scroll position, then crashes into the BMW logo. */
export default function TrailRider() {
  const ref = useRef<HTMLDivElement>(null)
  const crashRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const car = ref.current
    const crash = crashRef.current
    let route = findRoute()
    if (!car || !crash || !route || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const points = samplePath(route.segments[0])
    let frame = 0
    let crashed = false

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

      // The logo's own box moves while it wobbles, so measure the row it starts
      const logo = route.logo.parentElement!.getBoundingClientRect()
      const start = rects[0].top + START_GAP + car.offsetHeight / 2
      const end = logo.top - SWERVE_PX
      // Crash when the logo is 40% down the screen
      const endScroll = logo.top + window.scrollY - window.innerHeight * 0.4
      const progress = endScroll > 0 ? Math.min(Math.max(window.scrollY / endScroll, 0), 1) : 1
      const wasCrashed = crashed
      crashed = progress === 1 || (crashed && progress > RESET_PROGRESS)

      const hitX = logo.left + route.logo.offsetWidth * 0.12
      const hitY = logo.top + route.logo.offsetHeight * 0.4
      let y = start + progress * (end - start)
      let x = trailX(y)
      // Lean along the line between the axles, which smooths the joins between segments
      const axle = car.offsetHeight / 3
      let angle = -Math.atan2(trailX(y + axle) - trailX(y - axle), axle * 2)
      if (crashed) {
        angle = CRASH_ANGLE
        x = hitX + (Math.sin(angle) * car.offsetHeight) / 2
        y = hitY - (Math.cos(angle) * car.offsetHeight) / 2
      }

      const from = getComputedStyle(car).transform
      car.style.transform = `translate(${x - main.left}px, ${y - main.top}px) translate(-50%, -50%) rotate(${angle}rad)`
      car.style.opacity = '1'
      crash.style.transform = `translate(${hitX - main.left}px, ${hitY - main.top}px)`

      if (crashed !== wasCrashed) {
        // Speeds up into the logo; the effects in globals.css are timed to this
        const easing = crashed ? 'cubic-bezier(0.55, 0.06, 0.68, 0.19)' : 'cubic-bezier(0.23, 1, 0.32, 1)'
        car.animate([{ transform: from }, {}], { duration: 360, easing })
        for (const element of [car, crash, route.logo]) element.toggleAttribute('data-crashed', crashed)
      }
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
    <>
      <div
        ref={ref}
        aria-hidden="true"
        className="trail-rider pointer-events-none absolute left-0 top-0 z-10 h-[30px] w-[14px] opacity-0 motion-reduce:hidden sm:h-[42px] sm:w-5"
      >
        {/* Top-down SUV with its nose pointing down */}
        <svg viewBox="0 0 20 42" className="car h-full w-full origin-bottom overflow-visible">
          <defs>
            <linearGradient id="headlight-beam" x1="0" y1="0" x2="0" y2="1" className="text-accent">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M3.5 40 0 64H9L6.5 40ZM13.5 40 11 64H20L16.5 40Z" fill="url(#headlight-beam)" className="headlights hidden dark:block" />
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
      {/* Drawn around the point of impact, which is 0,0 */}
      <div ref={crashRef} aria-hidden="true" className="crash pointer-events-none absolute left-0 top-0 z-10 motion-reduce:hidden">
        <svg viewBox="-40 -80 80 100" className="absolute -left-8 -top-16 h-20 w-16 overflow-visible sm:-left-10 sm:-top-20 sm:h-[100px] sm:w-20">
          <g className="fill-camo-700">
            <circle className="smoke" cx="-6" cy="-10" r="6" />
            <circle className="smoke" cx="3" cy="-12" r="7" />
            <circle className="smoke" cx="-3" cy="-9" r="5" />
          </g>
          <g className="fire">
            <path className="flame fill-orange-600" d="M-13 6C-19-4-12-11-12-20-6-16-5-12-4-9-3-18 1-23 0-31 8-24 9-15 8-9 10-11 11-13 11-16 17-8 17 0 12 6 6 11-8 11-13 6Z" />
            <path className="flame fill-orange-400" d="M-8 6C-12-1-7-6-7-12-3-9-2-6-1-4 0-10 2-13 1-18 7-12 6-6 6-3 8-5 8-6 8-8 12-2 11 3 8 6 4 9-5 9-8 6Z" />
            <path className="flame fill-amber-200" d="M-4 6C-6 2-3-1-2-5 0-3 0-1 1 0 2-3 3-4 3-6 7-1 6 3 4 6 2 8-2 8-4 6Z" />
          </g>
          <g className="stroke-orange-500" strokeWidth="2" strokeLinecap="round">
            {SPARK_ANGLES.map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <path className="spark" d="M0-10V-16" />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </>
  )
}
