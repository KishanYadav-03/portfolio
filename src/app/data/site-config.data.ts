import { SiteConfig } from '../core/models/portfolio.models';

/**
 * Centralized Site, SEO & Contact Configuration.
 *
 * Update `contact` fields with your real email and profile URLs before deployment.
 * Unconfigured links (undefined or empty string) are automatically hidden in the UI.
 *
 * IMPORTANT: Setting `seo.allowIndexing = false` emits `<meta name="robots" content="noindex, nofollow">`,
 * which instructs search engines not to index the page, but does NOT make a public URL private.
 */
export const SITE_CONFIG: SiteConfig = {
  brandMonogram: 'KY',
  tagline: 'Designed with intention. Engineered with precision.',
  footerNote:
    'Built with Angular, TypeScript, Three.js & GSAP — deployable as a static application.',
  enableOpeningSequence: true,
  enableCustomCursor: true,
  enableThreeHero: true,
  seo: {
    title: 'Kishan Kumar Yadav | Full-Stack Developer & AI Engineer',
    description:
      'Full-stack software developer and AI engineer specializing in AI voice agents, RAG chatbots, SaaS applications, backend engineering and business automation.',
    canonicalUrl: undefined,
    ogImage: 'assets/images/og-preview.svg',
    allowIndexing: false,
  },
  contact: {
    // Configure your real contact details here. Unset values stay hidden.
    email: undefined, // e.g. 'hello@yourdomain.com'
    phone: undefined,
    linkedinUrl: undefined, // e.g. 'https://linkedin.com/in/your-handle'
    githubUrl: 'https://github.com/KishanYadav-03',
    whatsappUrl: 'https://wa.me/916392050022',
    whatsappNumber: '+91 6392050022',
    meetingUrl: undefined, // optional scheduling link
    formEndpointUrl: undefined, // optional future backend / form API endpoint
  },
};
