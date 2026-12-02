import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies. No client is named: `client` describes the business by industry.
const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    industry: z.string(),
    service: z.enum(['Site migration', 'AI visibility', 'SEO strategy']),
    summary: z.string(),
    result: z.string().optional(),
    duration: z.string().optional(),
    tools: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

// Articles. Drafts are listed as "in progress" but get no page until `draft` is false.
const insights = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { work, insights };
