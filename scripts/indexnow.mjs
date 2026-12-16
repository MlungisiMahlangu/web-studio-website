// Submits the live sitemap to IndexNow (Bing, Yandex, Seznam and partners).
// Reads SITE_URL and INDEXNOW_KEY from lib/constants.ts so there is one source of truth.
// Usage: pnpm indexnow                                submit every URL in the sitemap
//        pnpm indexnow --extra=/old-path --extra /x  add URLs that are no longer in the sitemap
//        pnpm indexnow --dry-run                      print the payload without sending
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const constants = await readFile(join(root, 'lib/constants.ts'), 'utf8')

function readConstant(name) {
  const match = constants.match(new RegExp(`export const ${name}\\s*=\\s*['"]([^'"]+)['"]`))
  if (!match) throw new Error(`Could not read ${name} from lib/constants.ts`)
  return match[1]
}

const siteUrl = readConstant('SITE_URL')
const key = readConstant('INDEXNOW_KEY')
const host = new URL(siteUrl).host
const dryRun = process.argv.includes('--dry-run')

const sitemapUrl = `${siteUrl}/sitemap.xml`
const response = await fetch(sitemapUrl)
if (!response.ok) {
  throw new Error(`Could not fetch ${sitemapUrl}: ${response.status} ${response.statusText}`)
}

const sitemap = await response.text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
if (urlList.length === 0) throw new Error('Sitemap contained no URLs')

const extras = []
const args = process.argv.slice(2)
for (let i = 0; i < args.length; i++) {
  let value = ''
  if (args[i].startsWith('--extra=')) value = args[i].slice('--extra='.length)
  else if (args[i] === '--extra' && args[i + 1] && !args[i + 1].startsWith('--')) {
    value = args[++i]
  }
  if (!value.trim()) continue
  extras.push(value.trim().startsWith('http') ? value.trim() : `${siteUrl}${value.trim().startsWith('/') ? '' : '/'}${value.trim()}`)
}
for (const extra of extras) {
  if (!urlList.includes(extra)) urlList.push(extra)
}

const payload = {
  host,
  key,
  keyLocation: `${siteUrl}/${key}.txt`,
  urlList,
}

console.log(`IndexNow: ${urlList.length} URLs for ${host}`)
if (dryRun) {
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

const submit = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})

console.log(`IndexNow responded ${submit.status} ${submit.statusText}`)
if (!submit.ok) {
  console.error(await submit.text())
  process.exit(1)
}
