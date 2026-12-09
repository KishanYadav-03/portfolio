import { SiteConfig } from '../core/models/portfolio.models';

/**
 * Centralized Site, SEO & Contact Configuration.
 *
 * Update `contact` fields with your real email or form endpoint before enabling public dispatch.
 * Unconfigured optional links (undefined or empty string) stay cleanly hidden in the UI.
 *
 * Security tip: Prefer `emailParts: ['local', 'domain.com']` instead of a flat string so
 * static scraper bots scanning HTML source cannot harvest a raw email address.
 *
 * Privacy note: `seo.allowIndexing = false` emits `<meta name="robots" content="noindex, nofollow">`,
 * which instructs search engines not to index the page, though it is not an access control.
 */
export const SITE_CONFIG: SiteConfig = {
  brandMonogram: 'Kishan Kumar Yadav',
  tagline: 'Built with engineering precision and a passion for intelligent technology.',
  footerNote:
    'Built with Angular, TypeScript & Three.js — compatible with static GitHub Pages hosting.',
  enableOpeningSequence: false,
  enableCustomCursor: true,
  enableThreeHero: true,
  showAvailabilityIndicator: true,
  // Supply 'assets/documents/kishan-kumar-yadav-resume.pdf' once uploaded to display the Resume CTA.
  resumeUrl: undefined,
  seo: {
    title: 'Kishan Kumar Yadav | Senior Full-Stack Developer & AI Engineer',
    description:
      'Full-Stack Developer & AI Engineer with 5+ years of experience building scalable SaaS platforms, enterprise applications, AI voice agents, RAG chatbots and intelligent business automation systems.',
    canonicalUrl: undefined,
    ogImage: 'assets/images/og-preview.svg',
    allowIndexing: false,
  },
  contact: {
    // Vercel serverless endpoint handles verified background email delivery when env vars are set;
    // optionally set `emailParts: ['local', 'domain.com']` for direct mailto / Gmail compose fallback.
    email: undefined,
    emailParts: ['ykishan016', 'gmail.com'],
    formEndpointUrl: '/api/contact',
    phone: '+91 6392050022',
    linkedinUrl: 'https://www.linkedin.com/in/kishan-yadav-111911192/',
    githubUrl: undefined,
    whatsappUrl: 'https://wa.me/916392050022',
    whatsappNumber: '+91 6392050022',
    meetingUrl: undefined,
  },
};
