import ProjectCard, { type Project } from '@/components/ProjectCard'
import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import Waypoint from '@/components/Waypoint'

const INVOICEXCHANGE: Project = {
  title: 'InvoiceXchange',
  label: 'Winthrop Hackathon',
  highlight: 'Honorary Mention',
  tagline: 'A multi-sided invoice factoring platform for the agricultural supply chain.',
  description:
    "Suppliers get paid within 24 hours. Manufacturers keep their payment terms. Investors earn a predictable 8% APY on asset-backed deals. Built and pitched at Winthrop University's hackathon, where it earned an honorary mention.",
  tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
  slides: [
    { src: '/images/invoicexchange/img1.webp', alt: 'InvoiceXchange screenshot 1' },
    { src: '/images/invoicexchange/img2.webp', alt: 'InvoiceXchange screenshot 2' },
  ],
  githubUrl: 'https://github.com/juanjbsalas/invoice-exchange',
  liveUrl: 'https://invoice-exchange.vercel.app',
}

const HOTELLENS: Project = {
  title: 'HotelLens',
  label: 'Georgia Tech Hackathon',
  description:
    "A webapp helping travelers aged 18–21 find hotels that allow check-in under 21, a surprisingly difficult problem for young adults. Built at Georgia Tech's hackathon.",
  tech: ['React', 'JavaScript', 'Tailwind CSS'],
  slides: [{ src: '/images/hotellens.webp', alt: 'HotelLens project screenshot' }],
  githubUrl: 'https://github.com/juanjbsalas/hotelLens',
}

const SMART_KOOZIE: Project = {
  title: 'Smart Koozie',
  description:
    'A Bluetooth-enabled drink cooler controlled via an iPhone app. Uses a Peltier module for active cooling and an Arduino Nano ESP32 for wireless communication via the RemoteXY platform.',
  tech: ['Arduino', 'C++', 'RemoteXY', 'Peltier Module'],
  containSlides: true, // mostly diagrams, which lose their labels when cropped
  slides: [
    {
      src: '/images/smartkoozie/anatomy.webp',
      alt: 'Smart Koozie 3D model labeling the can holder, cooler slot, PCB mount, magnetic fasteners and battery compartment',
    },
    {
      src: '/images/smartkoozie/flow.webp',
      alt: "Flowchart of the Smart Koozie app: connect over Bluetooth, turn the cooler on until the drink is cool enough, then power off when it's finished",
    },
    {
      src: '/images/smartkoozie/overview.webp',
      alt: 'System diagram: the phone app talks over Bluetooth to an Arduino, which reads an IR thermometer and switches a thermoelectric cooler through a MOSFET',
    },
    {
      src: '/images/smartkoozie/prototype.webp',
      alt: 'Smart Koozie circuit board layout with the MOSFET and the battery, cooler and temperature sensor connectors',
    },
    {
      src: '/images/smartkoozie/smartkoozieapp.webp',
      alt: 'Smart Koozie phone app showing a current temperature of 52.4°F and an on/off switch',
    },
    {
      src: '/images/smartkoozie/2.mp4',
      poster: '/images/smartkoozie/poster.webp',
      alt: 'Video of the Smart Koozie skeleton',
    },
  ],
}

const OTHER_PROJECTS: Project[] = [
  {
    title: 'Upstate SC Energy System Model',
    label: 'Wofford College',
    highlight: 'Research',
    description:
      'A SysML model of the electrical grid that serves 18 counties of Upstate South Carolina: 76 generating facilities, the transmission lines and substations that connect them, 32 power providers and more than 1.5 million customers. Built with two other students under Dr. John MacCarthy on a South Carolina EPSCoR award and reviewed by advisors from Duke Energy Carolinas and three other organizations. My part was storage, customers and the environment.',
    tech: ['SysML', 'Magic Systems of Systems Architect', 'Systems engineering'],
    containSlides: true, // diagrams, which lose their labels when cropped
    slidesOnPhones: true,
    slides: [
      {
        src: '/images/upstate-energy-system-model/grid-map.webp',
        alt: 'Map of the Upstate South Carolina counties covered with small boxes joined by thin lines: one box for each power plant, storage facility, transmission line and substation in the model',
      },
      {
        src: '/images/upstate-energy-system-model/grid-detail.webp',
        alt: 'Close-up of the model over Oconee and Pickens counties: blocks for the Bad Creek and Jocassee pumped-storage facilities, transmission lines and substations, each listing its attribute values',
      },
      {
        src: '/images/upstate-energy-system-model/domain.webp',
        alt: 'SysML block definition diagram of the domain: the energy system with its generation, storage, transmission line and distribution elements, the actors and the environment',
      },
      {
        src: '/images/upstate-energy-system-model/interfaces.webp',
        alt: 'SysML internal block diagram: the energy system sends power to users and exchanges data, commands, fuel, water, weather, CO2 and other pollutants with power companies, fuel providers and the physical environment',
      },
      {
        src: '/images/upstate-energy-system-model/environment.webp',
        alt: 'SysML block definition diagram of the environment: power company, fuel providers, construction companies, maintenance companies and the physical environment, each with its attributes',
      },
    ],
    researchUrl: '/projects/upstate-energy-system-model/',
  },
  {
    title: 'Spartanburg Bus Accessibility',
    label: 'Wofford College',
    highlight: 'Research',
    description:
      'A scoring model that rates a bus stop in Spartanburg, SC by the grocery stores, pharmacies, medical facilities and other services within a 0.6-mile walk. Built with four classmates in a mathematical modeling course and presented to community members. A shopping-district stop scored 74; a residential stop scored 36.',
    tech: ['Python', 'pandas', 'Matplotlib', 'Excel'],
    containSlides: true, // maps and a table, which lose their legends when cropped
    slidesOnPhones: true,
    slides: [
      {
        src: '/images/bus-accessibility/presenting.webp',
        alt: 'Caroline Kirk and Juan Salas standing on either side of their research poster, Maximizing Accessibility in Spartanburg’s Bus System',
      },
      {
        src: '/images/bus-accessibility/dorman-centre.webp',
        alt: 'Map of the 0.6-mile circle around the Dorman Centre stop, crowded with markers for restaurants, retail stores and grocery stores',
      },
      {
        src: '/images/bus-accessibility/south-liberty.webp',
        alt: 'Map of the 0.6-mile circle around the South Liberty stop, where most of the few markers are places of worship',
      },
      {
        src: '/images/bus-accessibility/grocery-coverage.webp',
        alt: 'Map of Spartanburg’s eight bus routes with a 0.6-mile circle around every stop and a marker for every grocery store',
      },
      {
        src: '/images/bus-accessibility/model.webp',
        alt: 'Table of points per service, from 10 for a grocery store down to 1 for restaurants, above the scoring equation P = 10g + 9p + 5m + 4t + 3l + 2c + 2s + r',
      },
      {
        src: '/images/bus-accessibility/dataset.webp',
        alt: 'Spreadsheet of hand-collected medical facilities in Spartanburg with their type and address',
      },
    ],
    researchUrl: '/projects/spartanburg-bus-accessibility/',
  },
  {
    title: 'Planora',
    description:
      'A travel planning website for exploring destinations and organizing trip itineraries. Features destination browsing, trip scheduling, and a clean, map-friendly UI.',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
    slides: [{ src: '/images/planora.webp', alt: 'Planora project screenshot' }],
    githubUrl: 'https://github.com/juanjbsalas/Planora',
    liveUrl: 'https://planora-fawn.vercel.app',
  },
  {
    title: 'Open Seat',
    description:
      "A web scraper that monitors Wofford College's registration system and sends email notifications when a seat opens in a closed class section, saving students hours of manual checking.",
    tech: ['Python', 'Selenium', 'Flask', 'smtplib'],
    slides: [{ src: '/images/OpenSeat.webp', alt: 'Open Seat project screenshot' }],
    githubUrl: 'https://github.com/juanjbsalas/Open-Seat',
  },
  {
    title: 'CineScope',
    description:
      'A webapp that uses the OMDB API to fetch movie data, displaying ratings, cast, plot, and other info for any film. It makes it easy to look up what you want to watch.',
    tech: ['React', 'JavaScript', 'OMDB API', 'CSS'],
    slides: [{ src: '/images/cinescope.webp', alt: 'CineScope project screenshot' }],
    githubUrl: 'https://github.com/juanjbsalas/CineScope',
    liveUrl: 'https://cine-scope-two.vercel.app',
  },
]

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <Waypoint drawOnScroll className="pb-8">
        <SectionLabel>Projects</SectionLabel>
        <p className="mt-3 max-w-xl text-lg text-camo-900/75">
          A selection of projects across web development, embedded systems, mathematical modeling and systems engineering.
        </p>
      </Waypoint>
      <Waypoint marker="peak" drawOnScroll className="pb-12">
        <ProjectCard project={INVOICEXCHANGE} variant="featured" />
      </Waypoint>
      <Waypoint drawOnScroll className="pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <ProjectCard project={HOTELLENS} />
          <ProjectCard project={SMART_KOOZIE} />
          {OTHER_PROJECTS.map((project) => (
            <div key={project.title} className="md:col-span-2">
              <ProjectCard project={project} variant="row" />
            </div>
          ))}
        </div>
      </Waypoint>
    </SectionWrapper>
  )
}
