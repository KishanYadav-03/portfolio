import { Profile } from '../core/models/portfolio.models';

/**
 * Centralized profile content.
 * Edit this file to update name, titles, biography, photo URL, and credibility strip.
 */
export const PROFILE_DATA: Profile = {
  name: 'Kishan Kumar Yadav',
  monogram: 'KY',
  title: 'Full-Stack Software Developer & AI Engineer',
  alternativeTitle: 'AI & Full-Stack Development Partner',
  experience: '5+ years',
  location: 'India',
  workingModel: 'Remote collaboration with international clients',
  availabilityLabel: 'Available for remote product engineering & AI integration',
  // Set `photoUrl` (e.g. 'assets/images/profile.webp') when ready to display a portrait photo.
  photoUrl: undefined,
  photoAlt: 'Kishan Kumar Yadav — Full-Stack Software Developer & AI Engineer',
  heroLabel: 'FULL-STACK ENGINEERING × ARTIFICIAL INTELLIGENCE',
  heroHeadlines: [
    'I Build Software.',
    'I Engineer Intelligence.',
    'I Automate Possibilities.',
  ],
  heroSupportingText:
    'I help startups, agencies and businesses build intelligent software products, AI voice agents, scalable web applications and automation systems that solve real business problems.',
  aboutLabel: '01 / THE ENGINEER',
  aboutHeading: ['More Than Code.', 'Built Around Solutions.'],
  aboutParagraphs: [
    "I'm a Full-Stack Software Developer and AI Engineer with over five years of hands-on experience building scalable software applications and AI-powered business solutions.",
    'My expertise spans frontend development, backend engineering, database architecture, artificial intelligence integration and real-time communication systems.',
    'I specialize in AI voice agents, RAG-based chatbots, intelligent automation workflows, SaaS platforms and custom web applications.',
    'I work with startups, software development agencies and businesses looking for reliable technical support, custom product development and AI integration.',
    'From requirements and system architecture to development and deployment, I can manage the complete software development lifecycle.',
  ],
  credibilityStrip: [
    { label: '5+ Years', detail: 'Software Development Experience' },
    { label: 'End-to-End', detail: 'Product Development' },
    { label: 'AI + Full Stack', detail: 'Engineering Expertise' },
    { label: 'Remote', detail: 'International Collaboration' },
  ],
  orbitalNodes: [
    {
      id: 'frontend',
      label: 'Frontend',
      summary: 'Responsive Angular & TypeScript interfaces built for clarity, speed and conversion.',
      accent: 'primary',
    },
    {
      id: 'backend',
      label: 'Backend',
      summary: 'Maintainable APIs, orchestration layers and modular services in Python & Node.js.',
      accent: 'cyan',
    },
    {
      id: 'ai',
      label: 'AI Systems',
      summary: 'Voice agents, RAG pipelines, LLM tool calling and agentic business workflows.',
      accent: 'secondary',
    },
    {
      id: 'databases',
      label: 'Databases',
      summary: 'Relational schemas, Redis caching and vector stores designed for scale.',
      accent: 'primary',
    },
    {
      id: 'realtime',
      label: 'Real-Time',
      summary: 'WebSockets, SIP/Asterisk telephony, VAD and streaming speech recognition.',
      accent: 'cyan',
    },
    {
      id: 'infrastructure',
      label: 'Infrastructure',
      summary: 'Dockerized services, Linux environments, async workers and clean deployments.',
      accent: 'secondary',
    },
  ],
};
