import Link from 'next/link'
import MotionToggle from '@/components/MotionToggle'
import ThemeToggle from '@/components/ThemeToggle'

/** Header of pages other than the home page, whose Navbar scrolls to sections that only exist there. */
export default function SubpageHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-surface focus:text-camo-900 focus:shadow"
      >
        Skip to main content
      </a>
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          aria-label="JS, back to the home page"
          className="text-xl font-semibold tracking-tight text-camo-900 transition-colors hover:text-camo-700"
        >
          JS
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-8">
          <Link href="/#projects" className="py-2 text-base font-medium text-camo-900/70 transition-colors hover:text-camo-700">
            Projects
          </Link>
          <div className="flex items-center gap-1">
            <MotionToggle />
            <ThemeToggle />
          </div>
        </nav>
      </header>
    </>
  )
}
