'use client'

import { useState } from 'react'
import Image from 'next/image'

export interface Slide {
  src: string
  alt: string
  /** Set for videos: the still shown before playback */
  poster?: string
}

interface ScreenshotsProps {
  title: string
  slides: Slide[]
  /** Show each slide whole instead of cropping it to the frame */
  contain?: boolean
}

/** Project screenshots switched by hand. Only the current slide is loaded. */
export default function Screenshots({ title, slides, contain = false }: ScreenshotsProps) {
  const [current, setCurrent] = useState(0)
  const { src, alt, poster } = slides[current]
  const fit = contain ? 'object-contain' : 'object-cover object-top'

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded border border-camo-300 bg-camo-100">
        {poster ? (
          <video src={src} poster={poster} aria-label={alt} controls muted playsInline preload="none" className={`h-full w-full ${fit}`} />
        ) : (
          <Image key={src} src={src} alt={alt} fill className={fit} sizes="(max-width: 1024px) 100vw, 50vw" />
        )}
      </div>
      {slides.length > 1 && (
        <div role="group" aria-label={`${title} screenshots`} className="mt-3 flex flex-wrap gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              onClick={() => setCurrent(i)}
              aria-label={`Show screenshot ${i + 1} of ${slides.length}`}
              aria-pressed={i === current}
              className={`h-8 w-8 rounded border font-mono text-sm transition-colors hover:border-camo-900 ${
                i === current ? 'border-camo-900 bg-camo-900 text-cream' : 'border-camo-500'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
