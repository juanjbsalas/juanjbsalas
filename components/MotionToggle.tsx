'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

/** Pauses the drifting background. ContourField reads the flag on <html> each frame. */
export default function MotionToggle() {
  const [paused, setPaused] = useState(false)

  const toggle = () => {
    document.documentElement.dataset.camoPaused = String(!paused)
    setPaused(!paused)
  }

  const label = paused ? 'Play background motion' : 'Pause background motion'
  return (
    // Hidden under reduced motion because nothing is moving
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className="p-2 rounded-lg text-camo-900/70 hover:text-camo-700 hover:bg-camo-100 transition-colors motion-reduce:hidden"
    >
      {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
    </button>
  )
}
