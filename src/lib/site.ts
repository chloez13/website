// One source for the facts the site repeats. Everything here comes from Chloe's brief.
// [TODO] values are placeholders Chloe still has to supply; they are listed in the README.

export const site = {
  url: 'https://chloezheng.io',
  name: 'Chloe Zheng',
  role: 'SEO and AI search director',
  jobTitle: 'SEO Director',
  employer: 'Alley Group',
  employerNote: 'formerly Indago Digital',
  city: 'Sydney',
  country: 'Australia',
  consultancy: 'SEO Consulting by Chloe',
  consultancySince: 'December 2021',
  description:
    'Chloe Zheng is an SEO and AI search director in Sydney. She leads high-stakes site migrations and measures what AI assistants say about a brand.',

  // [TODO] Chloe to supply. While these are null, the links fall back to the contact page.
  linkedin: 'https://www.linkedin.com/in/chloe-zheng/' as string | null,
  email: null as string | null,

  // Google Tag Manager container ID. Google Analytics 4 is set up inside this container
  // (GTM → Tags), not in the site code. While null, no Google tag loads and the privacy
  // policy says the site sets no cookies.
  gtmContainerId: 'GTM-WG49VKSP' as string | null,
  // Google Search Console HTML-tag verification code (the content="..." value only).
  // Not needed if the domain is verified by DNS through Cloudflare (the recommended route).
  googleSiteVerification: null as string | null,
} as const;

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/about/', label: 'Experience' },
  { href: '/insights/', label: 'Insights' },
  { href: '/services/', label: 'Services' },
];

/** Where "Connect on LinkedIn" goes: LinkedIn once known, else the contact page. */
export const linkedinHref = () => site.linkedin ?? '/contact/';
