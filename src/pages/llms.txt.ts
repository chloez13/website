import type { APIRoute } from 'astro';
import { site } from '../lib/site';

// llms.txt: a plain summary of who Chloe is and where the key pages are, for AI assistants.
export const GET: APIRoute = () => {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.name}

> ${site.description}

${site.name} is ${site.jobTitle} at ${site.employer} (${site.employerNote}) in ${site.city}, ${site.country}. She leads SEO and generative engine optimisation (GEO) for client accounts and runs a three-person SEO team. She sets GEO strategy and measurement and directs her team's delivery. She has worked on 11 site migrations (seven led, four supported) and builds search and AI visibility benchmarks that track citations and share of voice across AI assistants. She founded ${site.consultancy} in ${site.consultancySince}.

## Key pages

- [Experience](${u('/about/')}): career, GEO experience, education and how Chloe works
- [Work](${u('/work/')}): case studies in site migrations, AI visibility and SEO strategy
- [Insights](${u('/insights/')}): writing on AI search measurement and migrations
- [Services](${u('/services/')}): site migrations, AI visibility audits, SEO strategy
- [Contact](${u('/contact/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
