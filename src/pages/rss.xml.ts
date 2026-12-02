import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = (await getCollection('insights', ({ data }) => !data.draft && !!data.published))
    .sort((a, b) => b.data.published!.valueOf() - a.data.published!.valueOf());
  return rss({
    title: `${site.name}: insights`,
    description: 'Writing on SEO, site migrations and AI search visibility.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.published!,
      link: `/insights/${p.id}/`,
    })),
    customData: '<language>en-au</language>',
  });
}
