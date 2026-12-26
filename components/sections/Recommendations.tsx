import Image from 'next/image'
import SectionLabel from '@/components/SectionLabel'
import SectionWrapper from '@/components/SectionWrapper'
import TextLink from '@/components/TextLink'
import Waypoint from '@/components/Waypoint'

interface Recommendation {
  name: string
  title: string
  company: string
  meta: string
  href: string
  image: { src: string; height: number; alt: string }
  /** Phrase of the display quote to highlight */
  highlight: string
  /** Display quote when the full text is too long to be one */
  pullQuote?: string
  paragraphs: string[]
}

const RECOMMENDATIONS: Recommendation[] = [
  {
    name: 'Merritt Trier',
    title: 'Director of FinOps',
    company: 'American Express',
    meta: 'Managed Juan directly · September 2026',
    href: 'https://www.linkedin.com/in/juanjbsalas/#:~:text=managed%20Juan%20directly-,Juan,-reported%20to%20me',
    image: {
      src: '/images/recommendations/merritt-trier.webp',
      height: 581,
      alt: "Screenshot of Merritt Trier's recommendation on LinkedIn, dated September 5, 2026",
    },
    highlight: 'high regard for Juan’s capabilities',
    paragraphs: [
      'Juan reported to me this past summer as part of the intern program. His original project took a pivot when we were asked to deliver an AI Spend Insights dashboard in a short period of time. He leaned into the assignment and helped the team deliver learning many valuable lessons along the way. I have high regard for Juan’s capabilities and see him having a bright future.',
    ],
  },
  {
    name: 'Suyog Shah',
    title: 'Senior FinOps Manager',
    company: 'American Express',
    meta: 'Juan’s mentor · August 2026',
    href: 'https://www.linkedin.com/in/juanjbsalas/#:~:text=I%20had%20the%20pleasure%20of%20mentoring%20Juan',
    image: {
      src: '/images/recommendations/suyog-shah.webp',
      height: 552,
      alt: "Screenshot of Suyog Shah's recommendation on LinkedIn, dated August 28, 2026",
    },
    highlight: 'an exceptional ability to learn quickly',
    pullQuote: 'Juan possesses strong technical acumen and an exceptional ability to learn quickly.',
    paragraphs: [
      'I had the pleasure of mentoring Juan during his summer internship, and he consistently exceeded expectations throughout the program.',
      'What impressed me most was his adaptability and positive attitude. Midway through the internship, we significantly changed the scope and direction of his project, transitioning him to a completely different area focused on AI Token Management. Juan embraced the challenge with enthusiasm, quickly ramped up on new concepts, and became a valuable contributor to the team.',
      'Juan possesses strong technical acumen and an exceptional ability to learn quickly. He was able to get onboarded rapidly, understand complex technical and business requirements, and deliver several impactful components that advanced our project objectives. His problem-solving approach, curiosity, and willingness to take ownership made him stand out.',
      'Beyond his technical skills, Juan is a fantastic team player. He consistently demonstrated professionalism, collaboration, and a positive mindset, even when navigating ambiguity and changing priorities. I am confident that Juan will be successful in any role he pursues. Any organization would be fortunate to have someone with his combination of technical capability, adaptability, work ethic, and positive attitude. I wholeheartedly recommend him and look forward to seeing all that he accomplishes in the future.',
    ],
  },
]

export default function Recommendations() {
  return (
    <SectionWrapper id="recommendations">
      <Waypoint drawOnScroll className="pb-8">
        <SectionLabel number="02">Recommendations</SectionLabel>
      </Waypoint>
      {RECOMMENDATIONS.map(({ name, title, company, meta, href, image, highlight, pullQuote, paragraphs }, i) => {
        const [beforeMark, afterMark] = (pullQuote ?? paragraphs[0]).split(highlight)
        return (
          <Waypoint key={name} drawOnScroll className={i === RECOMMENDATIONS.length - 1 ? 'pb-24' : 'pb-12'}>
            <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-16">
              <figure className="max-w-2xl">
                <blockquote>
                  <p className="quote font-display text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed">
                    {beforeMark}
                    <mark>{highlight}</mark>
                    {afterMark}
                  </p>
                  {paragraphs.length > 1 && (
                    <details className="mt-4">
                      <summary className="w-fit cursor-pointer py-2 font-mono text-sm uppercase tracking-[0.14em] text-accent underline underline-offset-4 hover:decoration-2">
                        Read the full recommendation
                      </summary>
                      <div className="mt-2 space-y-4 leading-relaxed text-camo-900/75">
                        {paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </details>
                  )}
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-display text-xl font-bold">{name}</p>
                  <p className="text-camo-900/75">{title}, {company}</p>
                  <p className="font-mono text-sm text-camo-900/75">{meta}</p>
                </figcaption>
              </figure>

              <div className="flex-shrink-0">
                {/* The shadow sits on a wrapper because the mask would clip it */}
                <div className={`w-[280px] max-w-full drop-shadow-lg ${i % 2 === 0 ? '-rotate-2' : 'rotate-1'}`}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={560}
                    height={image.height}
                    className="h-auto w-full rounded-lg border border-camo-300 [mask-image:linear-gradient(#000_75%,transparent)] dark:brightness-90"
                  />
                </div>
                {/* The backing keeps contour lines from lowering the link's contrast */}
                <div className="mt-2 w-fit rounded bg-cream/80">
                  <TextLink href={href}>
                    View on LinkedIn<span className="sr-only">: {name}’s recommendation</span>
                  </TextLink>
                </div>
              </div>
            </div>
          </Waypoint>
        )
      })}
    </SectionWrapper>
  )
}
