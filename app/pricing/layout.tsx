import type { Metadata } from 'next'
import { alternatesFor, openGraphFor, twitterFor } from '@/lib/seo'
import { carePlans } from '@/lib/care-plans'

export const metadata: Metadata = {
  title: 'Website Design Prices South Africa',
  description:
    `Once-off website design prices, from R2,500. Every build runs on a monthly website plan from ${carePlans[0].priceLabel}/month covering hosting, security, email and support.`,
  alternates: alternatesFor('/pricing'),
  openGraph: openGraphFor(
    '/pricing',
    'Website Design Prices South Africa',
    `Once-off website design prices, from R2,500. Every build runs on a monthly website plan from ${carePlans[0].priceLabel}/month covering hosting, security, email and support.`,
  ),
  twitter: twitterFor(
    'Website Design Prices South Africa',
    `Once-off website prices starting at R2,500, plus the monthly website plan from ${carePlans[0].priceLabel}/month that keeps every site hosted, secure and supported.`,
  ),
}

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
