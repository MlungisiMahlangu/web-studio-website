import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { portfolioProjects } from '@/lib/constants'
import { alternatesFor, webPageSchema, openGraphFor, twitterFor } from '@/lib/seo'
import { JsonLd } from '@/components/seo/json-ld'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { PageHero } from '@/components/ui/page-hero'
import { CTABand } from '@/components/ui/cta-band'
import { BrowserFrame } from '@/components/ui/browser-frame'
import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/ui/reveal'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Web Design Portfolio',
  description:
    'Live websites and web applications designed and built by WEB-IN for South African businesses, from online stores to booking platforms and dashboards.',
  keywords: [
    'web development portfolio',
    'website design portfolio',
    'web design work south africa',
    'website portfolio',
    'web development case studies',
    'live website examples',
  ],
  alternates: alternatesFor('/work'),
  openGraph: openGraphFor('/work', 'Web Design Portfolio', 'Live websites and web applications designed and built by WEB-IN for South African businesses, from online stores to booking platforms and dashboards.'),
  twitter: twitterFor('Web Design Portfolio', 'Live websites and web applications designed and built by WEB-IN for South African businesses, from online stores to booking platforms and dashboards.'),
}

export default function WorkPage() {
  const pageJsonLd = webPageSchema({
    path: '/work',
    name: 'WEB-IN selected work',
    description:
      'Live websites and web applications designed and built by WEB-IN for South African businesses.',
    type: 'CollectionPage',
  })

  return (
    <>
      <JsonLd data={pageJsonLd} />
      {/* Hero */}
      <PageHero
        eyebrow="Selected Work"
        title="Work that speaks for itself."
        description="A selection of digital experiences we have designed and built — from full-stack platforms to polished interfaces. See how WEB-IN approaches design, development and the details in between."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
        ]}
        accent="speaks"
        variant="split"
        aside={
          <div className="relative h-[320px] lg:h-[400px]">
            {/* Fanned slide deck: the front card sits right, the rest fan out left
                so each back card shows its logo and hero instead of a blank edge. */}
            {portfolioProjects.slice(0, 3).map((project, i) => {
              const layout = [
                { width: '66%', height: '90%', left: '32%', top: '6%', rotate: 3, z: 3 },
                { width: '66%', height: '90%', left: '16%', top: '3%', rotate: -0.5, z: 2 },
                { width: '64%', height: '90%', left: '0%', top: '0%', rotate: -4, z: 1 },
              ][i]
              return (
                <div
                  key={project.slug}
                  className="absolute rounded-xl overflow-hidden shadow-lg border border-line transition-transform duration-500 hover:scale-[1.02] hover:-translate-y-1"
                  style={{
                    width: layout.width,
                    height: layout.height,
                    left: layout.left,
                    top: layout.top,
                    zIndex: layout.z,
                    rotate: `${layout.rotate}deg`,
                  }}
                >
                  <Image
                    src={`/screenshots/${project.slug}.png`}
                    alt={`${project.title} screenshot`}
                    fill
                    className="object-cover object-left-top"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )
            })}
          </div>
        }
      />

      {/* Projects — alternating layout */}
      {portfolioProjects.map((project, index) => {
        const screenshotFirst = index % 2 === 0
        const details = (
          <div key={`details-${project.slug}`}>
            <div className="flex flex-wrap gap-1.5 mb-3">
              <Badge variant="brand">{project.type}</Badge>
              <Badge>{project.industry}</Badge>
            </div>
            <h2 className="text-2xl font-bold text-navy mb-2">{project.title}</h2>
            <p className="text-sm text-muted font-medium mb-4">{project.subtitle}</p>
            <p className="text-base text-body leading-relaxed mb-5">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-brand text-white h-11 px-6 text-sm font-medium transition-all duration-300 hover:bg-brand-hover"
              >
                Visit Live Site
                <ExternalLink size={15} className="shrink-0" />
              </a>
            ) : null}
          </div>
        )
        const screenshot = (
          <div key={`shot-${project.slug}`}>
            <BrowserFrame
              url={project.liveUrl}
              screenshot={`/screenshots/${project.slug}.png`}
              screenshotAlt={`${project.title} website screenshot`}
              bg={project.cardBg}
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        )
        return (
          <Section key={project.slug} alt={index % 2 !== 0} tight>
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                  {screenshotFirst ? <>{screenshot}{details}</> : <>{details}{screenshot}</>}
                </div>
              </Reveal>
            </Container>
          </Section>
        )
      })}

      {/* CTA */}
      <CTABand
        eyebrow="Have a project like this?"
        title="Let's build something real."
        description="Whether you're starting a business, improving an existing website or building something completely custom, we'd love to hear what you're working on."
        primaryHref="/contact"
        primaryLabel="Start your project"
        secondaryHref="/pricing"
        secondaryLabel="See pricing"
      />
    </>
  )
}
