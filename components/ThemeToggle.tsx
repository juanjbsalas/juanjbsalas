'use client'

import { useState, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { Sun, Moon } from 'lucide-react'

/**
 * Light/dark switch. Follows the system setting until the visitor picks a theme,
 * then remembers their choice in localStorage. The new theme spreads out from the button
 * where View Transitions are supported (see globals.css).
 */
export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))

    // Keep following the system setting while the visitor hasn't chosen
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null
      try { saved = localStorage.getItem('theme') } catch {}
      if (saved) return
      document.documentElement.classList.toggle('dark', e.matches)
      setDark(e.matches)
    }
    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [])

  useEffect(() => {
    // While a view transition runs, the browser sends clicks to <html> instead of the page.
    // Forward the ones over the button, so a quick second click still counts.
    const forwardClick = (event: MouseEvent) => {
      const button = buttonRef.current
      if (!button || event.target !== document.documentElement) return
      const { left, right, top, bottom } = button.getBoundingClientRect()
      const { clientX: x, clientY: y } = event
      if (x >= left && x <= right && y >= top && y <= bottom) button.click()
    }
    document.addEventListener('click', forwardClick)
    return () => document.removeEventListener('click', forwardClick)
  }, [])

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const apply = () => {
      const next = root.classList.toggle('dark')
      try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch {}
      // flushSync: the icon has to change inside the transition's snapshot
      flushSync(() => setDark(next))
    }

    if (!('startViewTransition' in document) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return apply()
    }
    const rect = event.currentTarget.getBoundingClientRect()
    root.style.setProperty('--ring-x', `${rect.left + rect.width / 2}px`)
    root.style.setProperty('--ring-y', `${rect.top + rect.height / 2}px`)
    // `ready` rejects when a quick second click replaces this transition, which is fine
    document.startViewTransition(apply).ready.catch(() => {})
  }

  return (
    <button
      ref={buttonRef}
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="p-2 rounded-lg text-camo-900/70 hover:text-camo-700 hover:bg-camo-100 transition-colors"
    >
      {/* Render nothing until mounted so the icon matches the real theme */}
      {dark === null ? <span className="block w-5 h-5" /> : dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
