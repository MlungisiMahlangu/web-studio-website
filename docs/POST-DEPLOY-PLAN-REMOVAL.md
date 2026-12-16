# Post-deploy: monthly website plans removed

WEB-IN no longer offers monthly website plans, and the Black Friday campaign has ended. The site now sells once-off website builds only. Follow these steps after the change is deployed to `https://www.web-in.co.za`.

## What changed

- `/website-care-management` returns a permanent redirect to `/pricing` (`/website-care-management` and `/website-care-management/:path*` both redirect in `next.config.mjs`).
- `/website-care-management` is removed from the sitemap, the llms files, internal links, navigation, the footer and structured data.
- Pages that described plans now describe once-off builds, with neutral wording for hosting, domain and business email.
- The retired page is not `noindex`ed and there is no "discontinued" page: the 301 handles the permanent part.

## 1. Submit to IndexNow

After the deploy is live, run from the project root:

```bash
pnpm indexnow --extra=/website-care-management
```

- `pnpm indexnow` submits every URL in `sitemap.xml`.
- `--extra=/website-care-management` adds the retired URL so Bing and partners recrawl the redirect.
- Add `--dry-run` to print the payload without sending it.

## 2. Google Search Console

1. **Sitemaps**: re-submit `https://www.web-in.co.za/sitemap.xml` so Google picks up the removal of `/website-care-management` and the updated pages.
2. **URL Inspection → Request indexing** for:
   - `/`
   - `/pricing`
   - `/website-cost-south-africa`
   - `/faq`
   - Changed blog posts: `/blog/how-long-does-it-take-to-build-a-website`, `/blog/do-i-need-a-website-or-is-a-facebook-page-enough`, `/blog/how-to-choose-a-web-developer-in-south-africa`, `/blog/what-does-website-maintenance-include`, `/blog/seo-basics-small-business-south-africa`
3. **Indexing → Removals → New request → Temporarily hide** `https://www.web-in.co.za/website-care-management`. Use the temporary hide because the URL is gone; the permanent redirect to `/pricing` handles the long-term move. Do not hide `/pricing` or any live page.

## 3. Bing Webmaster Tools

- Submit (or re-submit) `https://www.web-in.co.za/sitemap.xml`.
- Use **URL submission** for the same pages listed above: `/`, `/pricing`, `/website-cost-south-africa`, `/faq` and the five changed blog posts.

## 4. Off-site cleanup

Remove plan names, plan prices and offer references from places outside the website:

- Google Business Profile (description, services, posts, Q&A).
- Facebook, Instagram and LinkedIn bios, links and old posts.
- Directory listings and local citations.
- WhatsApp Business profile and catalogue/description.
- Email signatures.
- Paid ads and boosted/social posts that mention a plan or the offer.

## 5. What to expect

- The redirect works immediately once deployed.
- Old search snippets, cached pages and third-party mentions can keep showing plan wording for days to weeks while Google and Bing recrawl and reprocess the pages. That is normal.
- No ranking or timing is guaranteed. Check Search Console again after a few weeks to confirm `/website-care-management` has dropped out and `/pricing` is indexed with the new title and description.
