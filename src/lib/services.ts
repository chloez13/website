// The three consulting services (SEO Consulting by Chloe). FAQs are general guidance, not promises:
// no timelines, prices or guarantees, which Chloe has not supplied.

import { geoChecks, geoTools } from './geo';

export type Service = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  plate: 'stone' | 'cool' | 'graphite';
  drawing: 'migration' | 'ai' | 'strategy';
  forWho: string;
  includedTitle: string;
  included: { name: string; text: string }[];
  proof: string[];
  /** GEO page only: the measurement method, technical checks, deliverables and tools. */
  geo?: { deliverables: string[]; checks: string[]; tools: string };
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'seo-migrations',
    name: 'Site migrations',
    title: 'SEO for site migrations and replatforms',
    lead: 'Moving to a new platform, domain or design without losing the search traffic you have built. I have worked on 11 migrations and led seven of them.',
    plate: 'stone',
    drawing: 'migration',
    forWho: 'Marketing managers at Australian businesses planning a replatform, a redesign or a domain merge, and agencies that need senior migration support.',
    includedTitle: 'How I run a migration',
    included: [
      { name: 'Audit', text: 'Crawl the current site and benchmark rankings and traffic, so we know what must be kept.' },
      { name: 'Redirect mapping', text: 'Give every old URL a home on the new site.' },
      { name: 'Staging checks', text: 'Test redirects, tags, templates and structured data before launch.' },
      { name: 'Launch', text: 'Go live against my SEO and GEO migration checklist, with a rollback plan and a check that approved AI crawlers can reach the site.' },
      { name: 'Monitoring', text: 'Run an SEO and GEO audit after launch, then track crawl errors, rankings and traffic for the weeks that follow.' },
    ],
    proof: [
      '11 migrations: seven led and four supported',
      'CMS replatforms, domain merges and full site migrations',
      'Grocery, retail, financial services, insolvency, health and security',
      'Author of my agency’s SEO and GEO migration checklist',
    ],
    faq: [
      { q: 'When should SEO be involved in a migration?', a: 'At the planning stage, before URLs and templates are fixed. Problems are cheapest to fix before the new site is built.' },
      { q: 'Will we lose traffic when we migrate?', a: 'Some movement is normal while search engines process the change. A complete redirect map, staging checks and close monitoring keep it small and short.' },
      { q: 'Can you work alongside our developers or agency?', a: 'Yes. I usually work with the build team, giving them the redirect map and checklists and testing their staging site.' },
      { q: 'How is pricing set?', a: 'Every migration is different, so I quote per project after a short call. Enquire for pricing.' },
    ],
  },
  {
    slug: 'ai-visibility-audit',
    name: 'AI visibility (GEO) audit',
    title: 'AI visibility audits: what AI assistants say about your brand',
    lead: 'A measured view of how often AI assistants cite and recommend your brand, compared with your competitors, and what to do about it.',
    plate: 'cool',
    drawing: 'ai',
    forWho: 'Heads of marketing who want to know whether their brand shows up in AI answers, and how to improve it.',
    includedTitle: 'What gets measured',
    included: [
      { name: 'AI share of voice', text: 'How often your brand appears in AI answers compared with your competitors, in total and for non-branded questions.' },
      { name: 'AI citations', text: 'How often AI assistants link to your site when they answer questions in your category.' },
      { name: 'AI Overview citations', text: 'Where Google’s AI Overviews cite you, reported separately from your page rankings.' },
      { name: 'AI traffic and revenue', text: 'Visits from AI assistants in GA4, tied to enquiries, orders or revenue.' },
      { name: 'Sentiment', text: 'What each assistant says about your brand, and whether it recommends you.' },
    ],
    geo: {
      deliverables: [
        'A fixed prompt set, agreed with you before anything is measured',
        'A baseline for every measure, against your competitors',
        'A quarterly GEO strategy tied to your SEO priorities',
      ],
      checks: geoChecks,
      tools: geoTools,
    },
    proof: [
      'Built FY27 search and AI visibility benchmarks for a recruitment business across Australia and New Zealand',
      'Wrote a GEO strategy for a foreign exchange brand: 64 tracked prompts, four themes and 13 deliverables',
      'Rewrote client KPIs to include AI share of voice, citations and traffic',
      'Wrote the GEO reporting requirements for my agency’s reporting platform',
    ],
    faq: [
      { q: 'What is GEO?', a: 'Generative engine optimisation: improving how often AI assistants such as ChatGPT, Gemini and Perplexity mention, cite and recommend your brand.' },
      { q: 'Is this different from SEO?', a: 'It builds on SEO, so I plan the two together. Strong, crawlable, well-structured content still matters, but AI answers need their own measurement.' },
      { q: 'What do I get at the end?', a: 'A fixed prompt set, a baseline for every measure, and a quarterly GEO strategy tied to your SEO priorities.' },
      { q: 'How is pricing set?', a: 'It depends on the number of markets and competitors. Enquire for pricing.' },
    ],
  },
  {
    slug: 'seo-strategy',
    name: 'SEO strategy and advisory',
    title: 'SEO strategy and senior advisory',
    lead: 'Senior SEO thinking for in-house teams and agencies, on a retainer or for a defined project.',
    plate: 'graphite',
    drawing: 'strategy',
    forWho: 'In-house marketing teams without a senior SEO lead, and agencies that need senior overflow support.',
    includedTitle: 'Ways to work together',
    included: [
      { name: 'Retainer', text: 'Ongoing strategy, prioritisation and reporting, with regular check-ins with your team.' },
      { name: 'Project', text: 'A defined piece of work, such as a technical audit, a content strategy or international SEO.' },
      { name: 'Agency support', text: 'Senior SEO capacity for agencies, on migrations or complex accounts.' },
    ],
    proof: [
      'SEO Director leading SEO and GEO across four client accounts',
      'A client’s Travel Card page moved from position 8 to position 2',
      'Monthly reporting and decks automated with Claude skills',
    ],
    faq: [
      { q: 'Who is this for?', a: 'Teams that need senior SEO direction without hiring a full-time lead, and agencies that need extra senior capacity.' },
      { q: 'Do you work with businesses outside Sydney?', a: 'Yes. I work with businesses across Australia, remotely.' },
      { q: 'How is pricing set?', a: 'Retainers and projects are scoped after a short call. Enquire for pricing.' },
    ],
  },
];
