import type { APIRoute } from 'astro';

// Search engines and AI crawlers are all welcome: being cited by AI assistants is part of the point.
const search = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'];
// Training crawlers are a separate choice, allowed by default.
const training = ['GPTBot', 'ClaudeBot', 'Google-Extended'];
const agents = [...search, ...training];

export const GET: APIRoute = ({ site }) => {
  const body = [
    ...agents.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
