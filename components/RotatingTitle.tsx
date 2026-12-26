'use client'

import { useEffect, useState } from 'react'

const TITLES = ['Software Engineer', 'Problem Solver', 'Builder', 'Innovator', 'Fast Learner', 'Teammate']
const TICK_MS = 50
const HOLD_TICKS = 40
const DECODE_TICKS = 10

/** The title at a decode step: the first letters are settled, the rest are random. */
function decode(title: string, step: number) {
  const settled = Math.floor((step / DECODE_TICKS) * title.length)
  return Array.from(title, (char, i) =>
    i < settled || char === ' ' ? char : String.fromCharCode(65 + Math.floor(Math.random() * 26))
  ).join('')
}

/** Plays one lap of titles, then rests on the first. MotionToggle's flag on <html> ends the lap early. */
export default function RotatingTitle() {
  const [text, setText] = useState(TITLES[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let tick = 0
    // Ticks through the holds too, so pausing takes effect at once
    const timer = setInterval(() => {
      if (document.documentElement.dataset.camoPaused === 'true') {
        setText(TITLES[0])
        clearInterval(timer)
        return
      }
      const cycle = Math.floor(tick / (HOLD_TICKS + DECODE_TICKS))
      const step = (tick % (HOLD_TICKS + DECODE_TICKS)) - HOLD_TICKS + 1
      tick++
      if (step < 1) return
      setText(decode(TITLES[(cycle + 1) % TITLES.length], step))
      if (cycle === TITLES.length - 1 && step === DECODE_TICKS) clearInterval(timer)
    }, TICK_MS)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <span className="sr-only">{TITLES[0]}</span>
      <span aria-hidden="true">{text}</span>
    </>
  )
}
