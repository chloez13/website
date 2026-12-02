# chloezheng.io

The personal website of Chloe Zheng, SEO and AI search director in Sydney. It's built from the website brief (Claude Doc "Website brief for Claude Code — Chloe").

- **Main goal (for now):** job-search credibility. Consulting is secondary.
- **Clients:** none named. Case studies describe each business by industry.
- **Framing:** the site is about Chloe as a person, at chloezheng.io.

## Stack

- [Astro](https://astro.build) 7 and TypeScript, with static output. Every page is plain HTML that works without JavaScript.
- MDX content collections hold case studies (`src/content/work/`) and articles (`src/content/insights/`).
- Plain CSS with design tokens lives in `src/styles/global.css`.
- Fonts are self-hosted via Fontsource, Latin subset only: Hanken Grotesk 300/400/500 and EB Garamond italic.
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

## Deploying to Cloudflare Pages

One-time setup (Chloe, in the Cloudflare dashboard):

1. Go to **Workers & Pages → Create → Pages → Connect to Git**, then authorise GitHub and pick `chloez13/website`.
2. Set the **production branch**. Until the site is merged into `main`, use `claude/peaceful-mendel-4nl3iy`.
3. **Framework preset:** Astro. **Build command:** `npm run build`. **Output directory:** `dist`. The Node version comes from `.node-version` (22).
4. **Save and deploy.** You get a `*.pages.dev` address. Every other branch gets its own preview address.
5. **Custom domain:** in the project, go to **Custom domains → Set up a domain** and enter `chloezheng.io`, then `www.chloezheng.io`.
   - If the domain's DNS is already on Cloudflare, the records are added for you.
   - Otherwise, add a `CNAME` record for `www` pointing to `<project>.pages.dev` at your registrar. For the bare domain, move DNS to Cloudflare, or use your registrar's CNAME-flattening or ALIAS record.
6. Redirect `www` to the bare domain (or the reverse) with a Bulk Redirect, so there is one canonical host (`https://chloezheng.io/`).

After launch:

- Verify the domain in Google Search Console and Bing Webmaster Tools with a DNS TXT record, then submit `https://chloezheng.io/sitemap-index.xml`.
- `public/_headers` sets security headers and long caching for build assets. Cloudflare serves `404.html` for unknown URLs automatically.

## Build progress

1. [x] Plan (agreed in chat)
2. [x] Scaffold: layout, nav, footer, SEO head, JSON-LD, sitemap, robots.txt, llms.txt, RSS, 404
3. [x] Home page, ready for Chloe's review
4. [x] Remaining pages: services (three service pages), work and case study template, about/experience, insights, contact, privacy
5. [ ] Quality pass: Lighthouse on mobile, structured-data validation, link check, keyboard test, OG images
6. [ ] Deploy: Cloudflare Pages (repo ready: see "Deploying to Cloudflare Pages"), DNS, Search Console and Bing Webmaster Tools

## Open TODOs (Chloe to supply or confirm)

- [ ] LinkedIn URL: set `linkedin` in `src/lib/site.ts`. Until then, "Connect on LinkedIn" links to /contact/.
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
