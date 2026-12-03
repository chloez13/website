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
- **After launch:** verify the domain in Google Search Console and Bing Webmaster Tools with a DNS TXT record, then submit `https://chloezheng.io/sitemap-index.xml`.

## Build progress

1. [x] Plan (agreed in chat)
2. [x] Scaffold: layout, nav, footer, SEO head, JSON-LD, sitemap, robots.txt, llms.txt, RSS, 404
3. [x] Home page, ready for Chloe's review
4. [x] Remaining pages: services (three service pages), work and case study template, about/experience, insights, contact, privacy
5. [ ] Quality pass: Lighthouse on mobile, structured-data validation, link check, keyboard test, OG images
6. [ ] Deploy: Cloudflare Worker `website` connected; custom domain, Search Console and Bing Webmaster Tools still to do

## Open TODOs (Chloe to supply or confirm)

- [x] LinkedIn URL: added.
- [ ] Contact email: set `email` in `src/lib/site.ts`. **Needed before launch:** /contact/ shows a TODO until LinkedIn or email is set.
- [ ] The 45 → 85 domain-merge result: confirm what it counts. It's left out until then.
- [ ] Case study detail: both case studies show only confirmed facts. Add the challenge and approach (hidden `[TODO]` comments in `src/content/work/`).
- [ ] Article drafts: three outlines in `src/content/insights/`. The AI visibility piece comes first.
- [ ] Pricing on service pages: "from" prices, or "enquire for pricing" (the default).
- [ ] Booking link (Cal.com or Calendly), if consulting calls are wanted later.
- [ ] Optional: ABN for the footer; testimonials only with written permission.

## Decisions on record

- **No headshot.** Pages are designed without a photo.
- **CV download:** off by default.
- **Alley Group:** named as the current employer.
