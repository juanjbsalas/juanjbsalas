'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play, Trophy } from 'lucide-react'
import SectionWrapper from '@/components/SectionWrapper'
import ProjectCard, { ProjectLinks } from '@/components/ProjectCard'
import type { Project } from '@/components/ProjectCard'

const INVOICE_IMAGES = [
  '/images/invoicexchange/img1.png',
  '/images/invoicexchange/img2.png',
]

const SIMPLE_PROJECTS: Project[] = [
  {
    title: 'Planora',
    description:
      'A travel planning website for exploring destinations and organizing trip itineraries. Features destination browsing, trip scheduling, and a clean, map-friendly UI.',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
    image: '/images/planora.jpg',
    githubUrl: 'https://github.com/juanjbsalas/Planora',
    liveUrl: 'https://planora-fawn.vercel.app',
  },
  {
    title: 'Open Seat',
    description:
      "A web scraper that monitors Wofford College's registration system and sends email notifications when a seat opens in a closed class section, saving students hours of manual checking.",
    tech: ['Python', 'Selenium', 'Flask', 'smtplib'],
    image: '/images/OpenSeat.png',
    githubUrl: 'https://github.com/juanjbsalas/Open-Seat',
  },
  {
    title: 'CineScope',
    description:
      'A webapp that uses the OMDB API to fetch movie data, displaying ratings, cast, plot, and other info for any film. It makes it easy to look up what you want to watch.',
    tech: ['React', 'JavaScript', 'OMDB API', 'CSS'],
    image: '/images/cinescope.png',
    githubUrl: 'https://github.com/juanjbsalas/CineScope',
    liveUrl: 'https://cine-scope-two.vercel.app',
  },
]

function PauseButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const Icon = playing ? Pause : Play
  return (
    <button
      onClick={onToggle}
      aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
      className="absolute bottom-2 right-2 p-1 rounded-full bg-surface/80 hover:bg-surface text-camo-700 shadow transition-colors"
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  )
}

function InvoiceXchangeCard() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  // Depends on `current` so that picking a slide restarts the countdown
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % INVOICE_IMAGES.length)
    }, 5000)
    return () => clearInterval(id)
  }, [playing, current])

  const prev = () => setCurrent((current === 0 ? INVOICE_IMAGES.length - 1 : current - 1))
  const next = () => setCurrent((current + 1) % INVOICE_IMAGES.length)

  return (
    <div className="relative bg-surface rounded-2xl border border-camo-100 border-l-4 border-l-camo-700 shadow-sm overflow-hidden mb-6">
      <div className="p-6 lg:p-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: info */}
          <div className="flex flex-col gap-5">
            {/* Title + hackathon badge */}
            <div>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <h3 className="text-2xl font-bold text-camo-900">InvoiceXchange</h3>
                <span className="flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800 text-sm font-semibold rounded-full">
                  <Trophy size={11} />
                  Honorary Mention
                </span>
              </div>

              {/* Winthrop hackathon row */}
              <div className="flex items-center gap-2 mb-3">
                <div className="relative w-[30px] h-[30px] flex-shrink-0">
                  <Image
                    src="/images/winthrop.png"
                    alt="Winthrop University"
                    fill
                    className="object-contain"
                    sizes="30px"
                  />
                </div>
                <span className="text-sm font-semibold text-camo-700 uppercase tracking-wider">
                  Winthrop Hackathon
                </span>
              </div>

              <p className="text-camo-700 font-medium text-base mb-2">
                A multi-sided invoice factoring platform for the agricultural supply chain.
              </p>
              <p className="text-camo-900/65 text-base leading-relaxed">
                Suppliers get paid within 24 hours. Manufacturers keep their payment terms.
                Investors earn a predictable 8% APY on asset-backed deals. Built and pitched
                at Winthrop University&apos;s hackathon, where it earned an honorary mention.
              </p>
            </div>

            {/* Tech pills */}
            <div className="flex flex-wrap gap-1.5">
              {['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-camo-100 text-camo-700 text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ProjectLinks
              githubUrl="https://github.com/juanjbsalas/invoice-exchange"
              liveUrl="https://invoice-exchange.vercel.app"
            />
          </div>

          {/* Right: auto-sliding image carousel */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-camo-900/65 uppercase tracking-widest">Preview</p>
            <div className="relative rounded-lg overflow-hidden bg-camo-100 aspect-video">
              <Image
                src={INVOICE_IMAGES[current]}
                alt={`InvoiceXchange screenshot ${current + 1}`}
                fill
                className="object-cover transition-opacity duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-surface/80 hover:bg-surface text-camo-700 shadow transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-surface/80 hover:bg-surface text-camo-700 shadow transition-colors"
              >
                <ChevronRight size={16} />
              </button>
              <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                <div className="flex rounded-full bg-surface/80 shadow">
                  {INVOICE_IMAGES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      aria-label={`Go to image ${i + 1}`}
                      aria-current={i === current ? 'true' : undefined}
                      className="w-6 h-6 flex items-center justify-center"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full border border-camo-700 transition-colors ${
                          i === current ? 'bg-camo-700' : ''
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <PauseButton playing={playing} onToggle={() => setPlaying(!playing)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function HotelLensCard() {
  return (
    <article className="group flex flex-col bg-surface rounded-xl border border-camo-100 overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:border-camo-300">
      {/* Header image area with hackathon badge */}
      <div className="relative aspect-video bg-camo-100 overflow-hidden flex items-center justify-center">
        <Image
          src="/images/hotellens.jpg"
          alt="HotelLens project screenshot"
          fill
          className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Hackathon badge overlay */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 bg-surface/90 backdrop-blur-sm rounded-md shadow-sm">
          <div className="relative w-6 h-6 flex-shrink-0">
            <Image
              src="/images/gtech.png"
              alt="Georgia Tech"
              fill
              className="object-contain"
              sizes="24px"
            />
          </div>
          <span className="text-sm font-semibold text-camo-900">Georgia Tech Hackathon</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-semibold text-camo-900 text-xl leading-snug">HotelLens</h3>
        <p className="text-base text-camo-900/65 leading-relaxed flex-1">
          A webapp helping travelers aged 18–21 find hotels that allow check-in under 21,
          a surprisingly difficult problem for young adults. Built at Georgia Tech&apos;s hackathon.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {['React', 'JavaScript', 'Tailwind CSS'].map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-camo-100 text-camo-700 text-sm font-medium rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <ProjectLinks githubUrl="https://github.com/juanjbsalas/hotelLens" />
      </div>
    </article>
  )
}

const KOOZIE_SLIDES = [
  { type: 'video' as const, src: '/images/smartkoozie/2.mp4' },
  {
    type: 'image' as const,
    src: '/images/smartkoozie/anatomy.png',
    alt: 'Smart Koozie 3D model labeling the can holder, cooler slot, PCB mount, magnetic fasteners and battery compartment',
  },
  {
    type: 'image' as const,
    src: '/images/smartkoozie/flow.png',
    alt: "Flowchart of the Smart Koozie app: connect over Bluetooth, turn the cooler on until the drink is cool enough, then power off when it's finished",
  },
  {
    type: 'image' as const,
    src: '/images/smartkoozie/overview.png',
    alt: 'System diagram: the phone app talks over Bluetooth to an Arduino, which reads an IR thermometer and switches a thermoelectric cooler through a MOSFET',
  },
  {
    type: 'image' as const,
    src: '/images/smartkoozie/prototype.png',
    alt: 'Smart Koozie circuit board layout with the MOSFET and the battery, cooler and temperature sensor connectors',
  },
  {
    type: 'image' as const,
    src: '/images/smartkoozie/smartkoozieapp.png',
    alt: 'Smart Koozie phone app showing a current temperature of 52.4°F and an on/off switch',
  },
]

function SmartKoozieCard() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setCurrent((c) => (c + 1) % KOOZIE_SLIDES.length)
        setVisible(true)
      }, 300)
    }, 3000)
    return () => clearInterval(id)
  }, [playing])

  // Depends on `current` because the video element is remounted when its slide comes back
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // play() rejects if the browser blocks playback; the poster stays up
    if (playing) video.play().catch(() => {})
    else video.pause()
  }, [playing, current])

  const slide = KOOZIE_SLIDES[current]

  return (
    <article className="group flex flex-col bg-surface rounded-xl border border-camo-100 overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:border-camo-300">
      <div className="relative aspect-video bg-black overflow-hidden">
        <div className={`absolute inset-0 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        {slide.type === 'video' ? (
          <video
            key="koozie-video"
            ref={videoRef}
            src={slide.src}
            aria-label="Video of the Smart Koozie skeleton"
            poster="/images/smartkoozie/poster.png"
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        </div>
        <PauseButton playing={playing} onToggle={() => setPlaying(!playing)} />
      </div>
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-semibold text-camo-900 text-xl leading-snug">Smart Koozie</h3>
        <p className="text-base text-camo-900/65 leading-relaxed flex-1">
          A Bluetooth-enabled drink cooler controlled via an iPhone app. Uses a Peltier module
          for active cooling and an Arduino Nano ESP32 for wireless communication via the RemoteXY platform.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {['Arduino', 'C++', 'RemoteXY', 'Peltier Module'].map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-camo-100 text-camo-700 text-sm font-medium rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-camo-100/30">
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-camo-900 tracking-tight">
          Projects
        </h2>
        <p className="mt-3 text-camo-900/65 text-lg max-w-xl">
          A selection of projects across web development and embedded systems.
        </p>
      </div>

      {/* InvoiceXchange — wide featured card */}
      <InvoiceXchangeCard />

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <HotelLensCard />
        <SmartKoozieCard />
        {SIMPLE_PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionWrapper>
  )
}
