// JSON-LD helpers. Each returns a plain object; Base.astro serialises them into one @graph.
import { site } from './site';

const id = (frag: string) => `${site.url}/#${frag}`;

export const personSchema = () => ({
  '@type': 'Person',
  '@id': id('person'),
  name: site.name,
  url: `${site.url}/`,
  jobTitle: site.jobTitle,
  description: site.description,
  worksFor: { '@type': 'Organization', name: site.employer },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNSW Sydney' },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'AU' },
  knowsAbout: [
    'Search engine optimisation',
    'Generative engine optimisation',
    'AI search visibility',
    'Website migrations',
    'Technical SEO',
  ],
  ...(site.linkedin ? { sameAs: [site.linkedin] } : {}),
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': id('website'),
  url: `${site.url}/`,
  name: site.name,
  inLanguage: 'en-AU',
  publisher: { '@id': id('person') },
});

export const professionalServiceSchema = () => ({
  '@type': 'ProfessionalService',
  '@id': id('consultancy'),
  name: site.consultancy,
  url: `${site.url}/services/`,
  founder: { '@id': id('person') },
  areaServed: { '@type': 'Country', name: 'Australia' },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'NSW', addressCountry: 'AU' },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${site.url}${item.path}`,
  })),
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
