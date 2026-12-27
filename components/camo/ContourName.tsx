'use client'

import { useEffect, useRef } from 'react'
import { traceContour } from '@/components/camo/contour'
import { createNoise2D } from '@/components/camo/noise'

const LEVELS = 9
const CELL = 5
const FRAME_MS = 33

/** Contour lines that drift inside the letters of the parent heading. The blend mode hides them outside the letters. */
export default function ContourName() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const noise = createNoise2D(11)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let last = 0
    let clock = 0

    const draw = () => {
      const { clientWidth: width, clientHeight: height } = canvas
      const cols = Math.ceil(width / CELL)
      const rows = Math.ceil(height / CELL)
      const scale = 1 / Math.max(height * 1.1, 85) // about one hill per letter, wider on phones
      const field = new Float32Array((cols + 1) * (rows + 1))
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const x = i * CELL * scale
          const y = j * CELL * scale
          field[j * (cols + 1) + i] = noise(x + clock * 0.07, y - clock * 0.03) + 0.3 * noise(x * 2 - clock * 0.05, y * 2)
        }
      }

      ctx.clearRect(0, 0, width, height)
      const style = getComputedStyle(canvas)
      for (let l = 0; l < LEVELS; l++) {
        ctx.beginPath()
        traceContour(ctx, field, cols, rows, CELL, (l - (LEVELS - 1) / 2) * 0.13)
        // The middle line is the waterline, in the accent like the background's
        const waterline = l === (LEVELS - 1) / 2
        ctx.strokeStyle = waterline ? `rgb(${style.getPropertyValue('--accent')})` : style.color
        ctx.lineWidth = Math.max(1, height / 90) * (waterline ? 1.6 : 1)
        ctx.stroke()
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (now - last < FRAME_MS || document.hidden || reduceMotion.matches) return
      const elapsed = Math.min(now - last, 100) / 1000
      last = now
      if (document.documentElement.dataset.camoPaused === 'true' || canvas.getBoundingClientRect().bottom < 0) return
      clock += elapsed
      draw()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const themeObserver = new MutationObserver(draw)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      themeObserver.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-camo-500 mix-blend-lighten dark:mix-blend-darken"
    />
  )
}
