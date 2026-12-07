// Career facts from Chloe's brief. No client is named: businesses are described by industry.
import { site } from './site';

export const timeline = [
  { when: 'Now', role: `${site.jobTitle}, ${site.employer}`, note: 'Formerly Indago Digital. I lead SEO and GEO for client accounts and run a three-person team.' },
  { when: 'Since Dec 2021', role: `Founder, ${site.consultancy}`, note: 'SEO specialist work and marketing advisory alongside my agency role.' },
  { when: 'Since Mar 2019', role: 'Agency SEO', note: 'Search for brands in recruitment, travel, finance, retail and health.' },
  { when: 'Earlier', role: 'Havas Media Group', note: 'Media agency experience before moving into search.' },
  { when: 'From Jul 2017', role: 'Apple Specialist', note: 'Where I learnt to explain technology simply.' },
];

export const industries = 'Recruitment, foreign exchange and travel, superannuation, insolvency and debt, grocery and retail, health, and eCommerce.';
export const tools = 'GA4, Looker Studio, Google Search Console, Ahrefs, HubSpot and Screaming Frog. For AI visibility: OtterlyAI, Ahrefs Brand Radar, DataForSEO and Bing Webmaster Tools.';
export const education = 'UNSW: Bachelor of Commerce (Finance) with a High Credit average, and Bachelor of Media (PR and Advertising) with a Distinction average.';

// The 11 migrations, by industry and role. Order: led first, then supported.
export const migrations = [
  { role: 'Led', business: 'Supermarket loyalty program', type: 'Site migration', status: 'Complete' },
  { role: 'Led', business: 'Supermarket gift card site', type: 'Site migration', status: 'Complete' },
  { role: 'Led', business: 'Online retailer', type: 'Site migration', status: 'Complete' },
  { role: 'Led', business: 'Insolvency and debt advisory firm', type: 'CMS replatform', status: 'Complete' },
  { role: 'Led', business: 'Insolvency and debt advisory firm', type: 'Domain merge', status: 'Complete' },
  { role: 'Led', business: 'Foreign exchange and travel money provider', type: 'Site migration', status: 'In progress' },
  { role: 'Led', business: 'Superannuation fund', type: 'Site migration', status: 'In progress' },
  { role: 'Supported', business: 'Health supplements brand', type: 'Site migration', status: 'Complete' },
  { role: 'Supported', business: 'Security services provider', type: 'Site migration', status: 'Complete' },
  { role: 'Supported', business: 'Two further businesses', type: 'Site migrations', status: 'Complete' },
];
