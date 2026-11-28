// Per-route <head> metadata. vite.config.js injects the "/" entry into index.html and writes a
// pre-rendered <route>.html for every other entry, so link previews (WhatsApp, LinkedIn, X, Slack)
// and search engines see the right title, description, image and structured data without running JS.
// The site's canonical host is www (the apex redirects to it).

export const SITE = 'https://www.ssfineco.com';
const ORG = 'Society for Sustainable Finance & Economics';

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: `${ORG} (SSFE)`,
  alternateName: 'SSFE',
  url: `${SITE}/`,
  logo: `${SITE}/ssfe_logo.png`,
  email: 'ssfineco@gmail.com',
  sameAs: [
    'https://www.instagram.com/ssfineco/',
    'https://www.linkedin.com/in/society-for-sustainable-finance-and-economics-ssfe-18b243393/',
  ],
};

const icsfEvent = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: '2nd International Conference on Sustainable Finance & Circular Economy (ICSF 2026)',
  description: 'Three days of keynotes, paper presentations and panels on ESG, green bonds, derivatives and the circular economy at IIT Bhubaneswar.',
  startDate: '2026-12-04',
  endDate: '2026-12-06',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  url: `${SITE}/icsf`,
  image: [`${SITE}/icsf/og-icsf-2026.jpg`, `${SITE}/icsf/invitation/a-issue/page-1.webp`],
  location: {
    '@type': 'Place',
    name: 'IIT Bhubaneswar',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Argul',
      addressLocality: 'Jatni',
      addressRegion: 'Odisha',
      postalCode: '752051',
      addressCountry: 'IN',
    },
  },
  organizer: [
    { '@type': 'CollegeOrUniversity', name: 'School of Humanities, Social Sciences & Management, IIT Bhubaneswar', url: 'https://www.iitbbs.ac.in/' },
  ],
  performer: [
    { '@type': 'Person', name: 'Dr. Michael Debabrata Patra', jobTitle: 'Former Deputy Governor, Reserve Bank of India' },
    { '@type': 'Person', name: 'Prof. Bhagirathi Panda', jobTitle: 'Director, Bandhan School of Business' },
    { '@type': 'Person', name: 'Dr. Tirthankar Patnaik', jobTitle: 'Chief Economist, National Stock Exchange of India' },
    { '@type': 'Person', name: 'Mr. Debojyoti Dey', jobTitle: 'Vice President & Head of Research, MCX' },
    { '@type': 'Person', name: 'Dr. Sarat Chandra Dhal', jobTitle: 'Adviser & Chief General Manager, DEPR, Reserve Bank of India' },
    { '@type': 'Person', name: 'Prof. Surender Singh Mor', jobTitle: 'BPSMV, Sonipat' },
  ],
};

const legal = (path, title, description) => ({
  path, title: `${title} · SSFE`, description,
  image: `${SITE}/og-ssfe.jpg`, imageAlt: ORG, type: 'website',
});

export const PAGES = [
  {
    path: '/',
    title: 'SSFE · Society for Sustainable Finance & Economics',
    description: 'A professional society convening researchers, policy-makers and practitioners to mainstream sustainability in finance and economics. Collaborator of ICSF 2026 at IIT Bhubaneswar.',
    image: `${SITE}/og-ssfe.jpg`,
    imageAlt: 'Society for Sustainable Finance & Economics: shaping sustainable finance for resilient economies',
    type: 'website',
    jsonld: [organization, { '@context': 'https://schema.org', '@type': 'WebSite', name: 'SSFE', url: `${SITE}/`, publisher: { '@id': `${SITE}/#organization` } }],
  },
  {
    path: '/icsf',
    title: 'ICSF 2026 · Sustainable Finance & Circular Economy · 4–6 Dec, IIT Bhubaneswar',
    description: 'You are cordially invited to the 2nd International Conference on Sustainable Finance & Circular Economy, 4–6 December 2026 at IIT Bhubaneswar. Chief Guest: Dr. Michael Debabrata Patra, Former Deputy Governor, RBI.',
    image: `${SITE}/icsf/og-icsf-2026.jpg`,
    imageAlt: 'ICSF 2026 invitation: Sustainable Finance & Circular Economy, 4–6 December 2026, IIT Bhubaneswar',
    type: 'website',
    jsonld: [icsfEvent],
  },
  legal('/privacy', 'Privacy Policy', 'How the Society for Sustainable Finance & Economics collects, uses and protects personal information.'),
  legal('/terms', 'Terms of Use', 'Terms governing use of the SSFE website and its services.'),
  legal('/code-of-conduct', 'Code of Conduct', 'The standards of conduct SSFE expects at its events, conferences and online spaces.'),
  legal('/refund-policy', 'Refund Policy', 'Refund and cancellation terms for SSFE memberships and event registrations.'),
  legal('/accessibility', 'Accessibility', 'SSFE’s commitment to an accessible website, and how to report a barrier.'),
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function headFor(page){
  const url = `${SITE}${page.path === '/' ? '/' : page.path}`;
  const lines = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="SSFE" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="${page.type}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${page.image}" />`,
    `<meta property="og:image:secure_url" content="${page.image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(page.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${page.image}" />`,
    `<meta name="twitter:image:alt" content="${esc(page.imageAlt)}" />`,
    ...(page.jsonld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ];
  return lines.join('\n    ');
}
