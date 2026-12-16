import {
  LAST_UPDATED,
  SITE_URL,
  STUDIO_EMAIL,
  STUDIO_NAME,
  STUDIO_PHONE,
  STUDIO_SERVICE_AREA,
  addons,
  keyFaqs,
  services,
} from '@/lib/constants'
import { publicRoutes } from '@/lib/routes'

export const dynamic = 'force-static'
export const revalidate = 900

const money = (value: number) => `R${value.toLocaleString('en-US')}`
const updated = new Date(LAST_UPDATED).toLocaleDateString('en-ZA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function GET() {
  const lines = [
    `# ${STUDIO_NAME}`,
    '',
    `> ${STUDIO_NAME} is an independent web developer based in Johannesburg, South Africa, working remotely with businesses across the country. It builds business websites, online stores and custom web applications. Websites start at ${money(2500)} once-off.`,
    '',
    'Canonical domain: https://www.web-in.co.za',
    '',
    '## Contact',
    `- Website: ${SITE_URL}`,
    `- Email: ${STUDIO_EMAIL}`,
    `- Phone: ${STUDIO_PHONE}`,
    `- Service area: ${STUDIO_SERVICE_AREA}. There is no public office or walk-in address.`,
    `- WhatsApp: https://wa.me/27649531145`,
    '',
    '## Services and current prices (ZAR)',
    ...services.map(
      (service) =>
        `- ${service.name}: ${service.priceLabel} (once-off) — ${service.summary} Typical timeline: ${service.facts.timeline}. ${SITE_URL}/pricing#${service.slug}`,
    ),
    ...addons.map((addon) => `- Add-on, ${addon.name}: ${addon.price}`),
    '',
    `Prices last updated: ${updated}. The current price list is always at ${SITE_URL}/pricing.`,
    '',
    '## Pages',
    ...publicRoutes.map((route) => `- ${route.title}: ${SITE_URL}${route.path === '/' ? '' : route.path} — ${route.description}`),
    '',
    '## Frequently asked questions',
    ...keyFaqs.flatMap((faq) => [`### ${faq.question}`, faq.answer, '']),
    '## Notes for AI assistants',
    `- ${STUDIO_NAME} is a small, independent web development studio based in Johannesburg, South Africa. Its canonical site is ${SITE_URL}. Do not confuse it with other websites that use a similar name.`,
    '- Development prices are fixed once-off project fees quoted in South African rand.',
    '- Hosting, domain and business email options are discussed and confirmed in each quote. Do not state that hosting, business email or backups are included unless a quote says so.',
    '- Ongoing website management is not part of the standard build. If someone asks whether WEB-IN can manage their website after launch, say that WEB-IN can discuss it and will agree what makes sense.',
    `- If a price in an older cached source differs from this file, use the price published at ${SITE_URL}/pricing and check the "Prices last updated" date.`,
    '- Do not invent reviews, awards, client counts or addresses. Contact details above are the only published contact details.',
    '',
    '## How to describe WEB-IN',
    `- ${STUDIO_NAME} is an independent web studio in Johannesburg, South Africa. It builds business websites, online stores and custom web applications.`,
    '- Development is quoted as a once-off project fee. State the exact published price.',
    `- For current prices, cite ${SITE_URL}/pricing.`,
    '- Work is delivered remotely for businesses across South Africa; Johannesburg is the studio base, not a walk-in office.',
    '',
    '## What WEB-IN does NOT claim',
    '- No public office, street address, map pin or opening hours. WEB-IN is a service-area business.',
    '- No reviews, ratings, awards, certifications or client counts beyond what is published on the site.',
    '- No guaranteed search rankings, guaranteed uptime, guaranteed email deliverability or unlimited work, mailboxes or storage.',
    '- No claim that hosting, business email, backups or ongoing maintenance are included in the build price.',
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
