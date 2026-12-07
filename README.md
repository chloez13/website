# chloezheng.io

The personal website of Chloe Zheng, SEO and AI search director in Sydney. It's built from the website brief (Claude Doc "Website brief for Claude Code — Chloe").

- **Main goal (for now):** job-search credibility. Consulting is secondary.
- **Clients:** none named. Case studies describe each business by industry.
- **Framing:** the site is about Chloe as a person, at chloezheng.io.

## Stack

- [Astro](https://astro.build) 7 and TypeScript, with static output. Every page is plain HTML that works without JavaScript.
- MDX content collections hold case studies (`src/content/work/`) and articles (`src/content/insights/`).
- Plain CSS with design tokens lives in `src/styles/global.css`.
- Fonts are self-hosted via Fontsource, Latin subset only: Hanken Grotesk 300/400/500, EB Garamond italic and Barlow Condensed 600 (wordmark).
- Generated at build time: `sitemap-index.xml`, `robots.txt` (allows AI crawlers), `llms.txt` and `rss.xml`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run check    # type check
```

## Adding content

- **Case study:** add `src/content/work/<slug>.mdx`. The fields are checked in `src/content.config.ts`. Describe the client by industry, never by name.
- **Article:** add `src/content/insights/<slug>.mdx`. It stays `draft: true` until it's ready. Set `draft: false` and `published` to publish.
- **Facts used across the site** (role, employer, LinkedIn, email) live in `src/lib/site.ts`.

## Deploying (Cloudflare Workers, static assets)

The site runs as a Cloudflare Worker named `website`. It is connected to this repo and serves the built `dist/` folder, with no server code. `wrangler.jsonc` holds the config.

- **Build settings** (Worker → Settings → Build): build command `npm run build`, deploy command `npx wrangler deploy`, root directory blank. Every push to `main` deploys.
- **Custom domain:** Worker → Settings → Domains & Routes → Add → Custom domain. Add `chloezheng.io`, then `www.chloezheng.io`. The domain is registered with Cloudflare, so the DNS records are created automatically.
- **Unknown URLs** get `404.html` (`not_found_handling`). `public/_headers` sets security headers and long caching for `/_astro/*`.
- **After launch:** see "Google Search Console and Analytics" below. Bing Webmaster Tools can import the site straight from Search Console.

## Google Search Console and Analytics

Both are off until their IDs are set in `src/lib/site.ts`. Nothing loads while the values are `null`.

**Search Console (domain property, verified by DNS):**

1. Go to https://search.google.com/search-console, choose **Add property → Domain** and enter `chloezheng.io` (no `https://`, no `www`). A domain property covers `www`, non-`www`, `http` and `https` together.
2. Google detects that the DNS is on Cloudflare and offers **Verify with Cloudflare**. Sign in to Cloudflare and approve, and the TXT record is added for you. Otherwise copy the `google-site-verification=…` TXT value and add it in Cloudflare → `chloezheng.io` → DNS → Records → Add record (type `TXT`, name `@`).
3. Once verified, open **Sitemaps** and submit `https://chloezheng.io/sitemap-index.xml`.
4. Fallback only: if DNS verification is not possible, use a **URL prefix** property with the **HTML tag** method and put the `content` value in `googleSiteVerification` in `src/lib/site.ts`.

**Google Analytics 4:**

1. Go to https://analytics.google.com → Admin → **Create → Property**. Name it `chloezheng.io`, time zone Australia/Sydney, currency AUD.
2. Add a **Web** data stream for `https://chloezheng.io`. Leave Enhanced measurement on.
3. Copy the **Measurement ID** (`G-XXXXXXXXXX`) into `gaMeasurementId` in `src/lib/site.ts` and push. The tag loads only in production builds, and the privacy policy adds its Google Analytics section automatically.
4. Recommended settings: Admin → Data retention → **14 months**; Admin → Data collection → leave **Google signals off** (no advertising use, which matches the privacy policy).
5. Link the two: GA Admin → Product links → **Search Console links** → choose the `chloezheng.io` property and the web stream. Search queries then show in GA under Reports → Search Console (publish the collection in Library if it is hidden).

## Build progress

1. [x] Plan (agreed in chat)
2. [x] Scaffold: layout, nav, footer, SEO head, JSON-LD, sitemap, robots.txt, llms.txt, RSS, 404
3. [x] Home page, ready for Chloe's review
4. [x] Remaining pages: services (three service pages), work and case study template, about/experience, insights, contact, privacy
5. [ ] Quality pass: Lighthouse on mobile, structured-data validation, link check, keyboard test, OG images
6. [ ] Deploy: Cloudflare Worker `website` connected; custom domain, Search Console, Analytics and Bing Webmaster Tools still to do (code for Search Console and GA4 is in; IDs needed)

## Open TODOs (Chloe to supply or confirm)

- [x] LinkedIn URL: added.
- [ ] Contact email: set `email` in `src/lib/site.ts`. **Needed before launch:** /contact/ shows a TODO until LinkedIn or email is set.
- [ ] The 45 → 85 domain-merge result: confirm what it counts. It's left out until then.
- [ ] Case study detail: both case studies show only confirmed facts. Add the challenge and approach (hidden `[TODO]` comments in `src/content/work/`).
- [ ] Article drafts: three outlines in `src/content/insights/`. The AI visibility piece comes first.
- [ ] Pricing on service pages: "from" prices, or "enquire for pricing" (the default).
- [ ] Google Analytics 4 Measurement ID (`G-…`) for `gaMeasurementId` in `src/lib/site.ts`. Search Console needs no code if verified by DNS.
- [ ] Booking link (Cal.com or Calendly), if consulting calls are wanted later.
- [ ] Optional: ABN for the footer; testimonials only with written permission.

## Decisions on record

- **No headshot.** Pages are designed without a photo.
- **CV download:** off by default.
- **Alley Group:** named as the current employer.
