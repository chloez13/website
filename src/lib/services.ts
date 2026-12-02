// The three consulting services (SEO Consulting by Chloe). FAQs are general guidance, not promises:
// no timelines, prices or guarantees, which Chloe has not supplied.

export type Service = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  plate: 'peach' | 'cool' | 'terracotta';
  drawing: 'migration' | 'ai' | 'strategy';
  forWho: string;
  includedTitle: string;
  included: { name: string; text: string }[];
  proof: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'seo-migrations',
    name: 'Site migrations',
    title: 'SEO for site migrations and replatforms',
    lead: 'Moving to a new platform, domain or design without losing the search traffic you have built. I have worked on 11 migrations and led seven of them.',
    plate: 'peach',
    drawing: 'migration',
    forWho: 'Marketing managers at Australian businesses planning a replatform, a redesign or a domain merge, and agencies that need senior migration support.',
    includedTitle: 'How I run a migration',
    included: [
      { name: 'Audit', text: 'Crawl the current site and benchmark rankings and traffic, so we know what must be kept.' },
      { name: 'Redirect mapping', text: 'Give every old URL a home on the new site.' },
      { name: 'Staging checks', text: 'Test redirects, tags, templates and structured data before launch.' },
      { name: 'Launch', text: 'Go live against my SEO and GEO migration checklist, with a rollback plan.' },
      { name: 'Monitoring', text: 'Track crawl errors, rankings and traffic for the weeks after launch.' },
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
      { name: 'Citations', text: 'How often AI assistants link to or quote your site when they answer questions in your category.' },
      { name: 'Share of voice', text: 'How often your brand is mentioned in AI answers compared with your competitors.' },
      { name: 'Recommendation signals', text: 'Whether assistants recommend your brand, and what they say when they do.' },
      { name: 'Benchmark report', text: 'A baseline you can track over time, with the actions most likely to lift visibility.' },
    ],
    proof: [
      'Built FY27 search and AI visibility benchmarks for a recruitment business across Australia and New Zealand',
      'Tracks share of voice and citations across AI assistants',
      'Reporting written for senior stakeholders',
    ],
    faq: [
      { q: 'What is GEO?', a: 'Generative engine optimisation: improving how often AI assistants such as ChatGPT, Gemini and Perplexity mention, cite and recommend your brand.' },
      { q: 'Is this different from SEO?', a: 'It builds on SEO. Strong, crawlable, well-structured content still matters, but AI answers need their own measurement.' },
      { q: 'What do I get at the end?', a: 'A benchmark of your citations, share of voice and recommendation signals, and a prioritised list of actions.' },
      { q: 'How is pricing set?', a: 'It depends on the number of markets and competitors. Enquire for pricing.' },
    ],
  },
  {
    slug: 'seo-strategy',
    name: 'SEO strategy and advisory',
    title: 'SEO strategy and senior advisory',
    lead: 'Senior SEO thinking for in-house teams and agencies, on a retainer or for a defined project.',
    plate: 'terracotta',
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
