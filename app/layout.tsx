import type { Metadata } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Mono, Inter, Unbounded } from 'next/font/google'
import './globals.css'
import ContourField from '@/components/camo/ContourField'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: '800',
  variable: '--font-name',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://juansalas.dev'),
  title: 'Juan Salas | Software Engineer',
  description:
    'Computer Science & Applied Mathematics student at Wofford College. Building full-stack web apps and software tools. Open to software engineering internships.',
  keywords: [
    'Juan Salas',
    'software engineer',
    'portfolio',
    'Wofford College',
    'internship',
    'full-stack',
    'web development',
  ],
  authors: [{ name: 'Juan Salas', url: 'https://github.com/juanjbsalas' }],
  openGraph: {
    title: 'Juan Salas | Software Engineer',
    description:
      'Computer Science & Applied Mathematics student at Wofford College. Building full-stack web apps and software tools.',
    url: 'https://juansalas.dev',
    siteName: 'Juan Salas Portfolio',
    // Preview image comes from app/opengraph-image.png
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Juan Salas | Software Engineer',
    description:
      'Computer Science & Applied Mathematics student at Wofford College. Building full-stack web apps and software tools.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const THEME_SCRIPT = `
try {
  var saved = localStorage.getItem('theme');
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
} catch (e) {}
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning: the theme script below adds the `dark` class before React loads
    <html lang="en" className={`${inter.variable} ${bricolage.variable} ${plexMono.variable} ${unbounded.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme, or the system setting, before first paint to avoid a flash */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-cream">
        <ContourField />
        {children}
      </body>
    </html>
  )
}
