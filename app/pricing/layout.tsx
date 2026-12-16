import type { Metadata } from 'next'
import { alternatesFor, openGraphFor, twitterFor } from '@/lib/seo'

const pricingTitle = 'Website Design Prices South Africa'
const pricingDescription =
  'Once-off website design prices in South Africa, from R2,500. Clear starting prices for websites, online stores and redesigns.'

export const metadata: Metadata = {
  title: pricingTitle,
  description: pricingDescription,
  alternates: alternatesFor('/pricing'),
  openGraph: openGraphFor('/pricing', pricingTitle, pricingDescription),
  twitter: twitterFor(pricingTitle, pricingDescription),
}

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
