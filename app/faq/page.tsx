import { FaqPage } from '@/components/sections/faq-accordion'
import { faqCategories } from '@/lib/constants'
import { alternatesFor, faqSchema, webPageSchema, openGraphFor, twitterFor } from '@/lib/seo'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/ui/page-hero'
import type { Metadata } from 'next'

const faqTitle = 'Website Design FAQ'
const faqDescription =
  'Answers about website costs, timelines, ownership, payments and business email at WEB-IN. Once-off builds from R2,500, business sites from R4,000.'

export const metadata: Metadata = {
  title: faqTitle,
  description: faqDescription,
  keywords: [
    'web development faq',
    'website design questions',
    'web development pricing faq',
    'website ownership faq',
    'business email website',
    'web design timeline',
    'website development process',
  ],
  alternates: alternatesFor('/faq'),
  openGraph: openGraphFor('/faq', faqTitle, faqDescription),
  twitter: twitterFor(faqTitle, faqDescription),
}

const faqJsonLd = [
  webPageSchema({
    path: '/faq',
    name: 'Website design FAQ',
    description:
      'Answers about website costs, timelines, ownership, payments and business email when working with WEB-IN.',
  }),
  faqSchema(faqCategories.flatMap((category) => category.items)),
]

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      {/* Hero */}
      <PageHero
        eyebrow="FAQ"
        title={<>Good questions<br />deserve clear answers.</>}
        description="Everything you need to know before starting a project with WEB-IN — from services and timelines to domains, ownership, business email and what happens after you get in touch."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'FAQ', href: '/faq' },
        ]}
        accent="clear"
      />

      {/* FAQ Content */}
      <FaqPage categories={faqCategories} />
    </>
  )
}
