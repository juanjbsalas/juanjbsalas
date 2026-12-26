import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TrailRider from '@/components/TrailRider'
import Hero from '@/components/sections/Hero'
import Experience from '@/components/sections/Experience'
import Recommendations from '@/components/sections/Recommendations'
import Projects from '@/components/sections/Projects'
import CurrentlyBuilding from '@/components/sections/CurrentlyBuilding'
import Education from '@/components/sections/Education'
import OtherExperience from '@/components/sections/OtherExperience'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-surface focus:text-camo-900 focus:shadow"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="relative">
        <TrailRider />

        {/* Home */}
        <section id="home">
          <Hero />
        </section>

        {/* Experience */}
        <Experience />

        {/* Recommendations */}
        <Recommendations />

        {/* Projects */}
        <Projects />

        {/* Currently building */}
        <CurrentlyBuilding />

        {/* Education */}
        <Education />

        {/* Non-technical work */}
        <OtherExperience />

        {/* About Me */}
        <About />

        {/* Contact */}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
