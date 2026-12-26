'use client'

import { useEffect, useRef } from 'react'
import { createNoise2D } from '@/components/camo/noise'

// Terrain background: contour lines (isolines) of a slowly drifting noise field, drawn with
// marching squares. The cursor raises a small hill, and scrolling moves across the terrain.

const LEVELS = 11
const FIRST_LEVEL = 0.16
const LEVEL_STEP = 0.082
const FRAME_MS = 33

export default function ContourField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const noise = createNoise2D(7)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0, amp: 0, movedAt: -Infinity }
    let width = 0
    let height = 0
    let cell = 10
    let cols = 0
    let rows = 0
    let field = new Float32Array(0)
    let lineColor = ''
    let accentColor = ''
    let raf = 0
    let last = 0
    let clock = 0
    let drawnScroll = 0

    const readColors = () => {
      const style = getComputedStyle(canvas)
      lineColor = style.color
      accentColor = `rgb(${style.getPropertyValue('--accent').trim().replace(/ /g, ', ')})`
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cell = Math.max(8, Math.min(13, width / 120))
      cols = Math.ceil(width / cell)
      rows = Math.ceil(height / cell)
      field = new Float32Array((cols + 1) * (rows + 1))
    }

    const draw = () => {
      const stride = cols + 1
      const scale = 1 / Math.max(430, width * 0.36) // feature size grows with the viewport
      const scroll = reduceMotion.matches ? 0 : window.scrollY * 0.3
      // A fixed summit to the right of the hero text gives the field a focal point
      const summitX = width * 0.78
      const summitY = height * 0.4 - scroll
      const summitR = Math.max(width, height) * 0.3

      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const x = i * cell
          const y = j * cell
          const wx = x * scale
          const wy = (y + scroll) * scale
          let value =
            0.5 +
            0.36 * noise(wx + clock * 0.012, wy - clock * 0.006) +
            0.15 * noise(wx * 2.3 - clock * 0.02, wy * 2.3 + clock * 0.014)
          const sd = ((x - summitX) ** 2 + (y - summitY) ** 2) / (summitR * summitR)
          value += 0.34 * Math.exp(-sd * 2.2)
          if (pointer.amp > 0.002) {
            const pd = ((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / (160 * 160)
            value += pointer.amp * Math.exp(-pd)
          }
          field[j * stride + i] = value
        }
      }

      ctx.clearRect(0, 0, width, height)
      for (let l = 0; l < LEVELS; l++) {
        const level = FIRST_LEVEL + l * LEVEL_STEP
        ctx.beginPath()
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const k = j * stride + i
            const a = field[k] // top left
            const b = field[k + 1] // top right
            const c = field[k + stride + 1] // bottom right
            const d = field[k + stride] // bottom left
            const code = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
            if (code === 0 || code === 15) continue
            const x = i * cell
            const y = j * cell
            const topX = x + (cell * (level - a)) / (b - a)
            const rightY = y + (cell * (level - b)) / (c - b)
            const bottomX = x + (cell * (level - d)) / (c - d)
            const leftY = y + (cell * (level - a)) / (d - a)
            switch (code) {
              case 1: case 14: ctx.moveTo(x, leftY); ctx.lineTo(bottomX, y + cell); break
              case 2: case 13: ctx.moveTo(bottomX, y + cell); ctx.lineTo(x + cell, rightY); break
              case 3: case 12: ctx.moveTo(x, leftY); ctx.lineTo(x + cell, rightY); break
              case 4: case 11: ctx.moveTo(topX, y); ctx.lineTo(x + cell, rightY); break
              case 6: case 9: ctx.moveTo(topX, y); ctx.lineTo(bottomX, y + cell); break
              case 7: case 8: ctx.moveTo(x, leftY); ctx.lineTo(topX, y); break
              case 5: ctx.moveTo(x, leftY); ctx.lineTo(topX, y); ctx.moveTo(bottomX, y + cell); ctx.lineTo(x + cell, rightY); break
              case 10: ctx.moveTo(topX, y); ctx.lineTo(x + cell, rightY); ctx.moveTo(x, leftY); ctx.lineTo(bottomX, y + cell); break
            }
          }
        }
        // Map convention: every fourth line is a heavier "index" contour. The lowest line is the waterline.
        const index = l % 4 === 3
        ctx.strokeStyle = l === 0 ? accentColor : lineColor
        ctx.globalAlpha = l === 0 ? 0.7 : index ? 0.62 : 0.32
        ctx.lineWidth = index ? 1.4 : 1
        ctx.stroke()
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      // Reduced motion keeps one static drawing, redrawn only on resize and theme change
      if (now - last < FRAME_MS || document.hidden || reduceMotion.matches) return
      const paused = document.documentElement.dataset.camoPaused === 'true'
      const elapsed = Math.min(now - last, 100) / 1000
      last = now
      if (!paused) {
        clock += elapsed
        const hovering = now - pointer.movedAt < 1800
        pointer.amp += ((hovering ? 0.3 : 0) - pointer.amp) * 0.07
      } else if (window.scrollY === drawnScroll) {
        return // nothing moved, so skip the redraw
      }
      drawnScroll = window.scrollY
      draw()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.movedAt = performance.now()
    }
    const redraw = () => { resize(); draw() }
    const onTheme = () => { readColors(); draw() }

    readColors()
    resize()
    draw()

    const resizeObserver = new ResizeObserver(redraw)
    resizeObserver.observe(canvas)
    const themeObserver = new MutationObserver(onTheme)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    reduceMotion.addEventListener('change', draw)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      themeObserver.disconnect()
      reduceMotion.removeEventListener('change', draw)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="contour-mask pointer-events-none fixed inset-0 -z-10 h-full w-full text-camo-500"
    />
  )
}
