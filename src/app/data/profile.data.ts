import { Profile } from '../core/models/portfolio.models';

/**
 * Centralized profile content.
 * Edit this file to update name, positioning, biography, photo URL, and credibility strip.
 */
export const PROFILE_DATA: Profile = {
  name: 'Kishan Kumar Yadav',
  monogram: 'Kishan Kumar Yadav',
  title: 'Senior Full-Stack Developer & AI Engineer',
  alternativeTitle: 'AI & Full-Stack Engineering Specialist',
  experienceLabel: '5+ Years Experience',
  location: 'India',
  workingModel: 'International remote engineering collaboration',
  availabilityLabel: 'Open to meaningful collaborations',
  // Set `photoUrl` (e.g. 'assets/images/profile/kishan-portrait.webp') when supplying a real portrait.
  photoUrl: undefined,
  photoAlt: 'Kishan Kumar Yadav — Senior Full-Stack Developer & AI Engineer',
  heroLabel: 'FULL-STACK ENGINEERING × ARTIFICIAL INTELLIGENCE',
  heroMainHeadline: 'I Build Intelligent Software That Solves Real Business Problems.',
  heroHeadlines: [
    'I Build Software.',
    'I Engineer Intelligence.',
    'I Automate Possibilities.',
  ],
  heroSupportingText:
    'Full-Stack Developer & AI Engineer with 5+ years of experience building scalable SaaS platforms, enterprise applications, AI voice agents, RAG chatbots and intelligent business automation solutions.',
  aboutLabel: '02 / ABOUT',
  aboutHeading: ['Engineering Software.', 'Building Intelligence.'],
  aboutParagraphs: [
    'I am a software engineer who enjoys solving complex business problems through technology. My experience spans traditional enterprise applications, modern full-stack development and advanced AI-powered systems.',
    'Over 5+ years of software engineering, I have evolved from building database-driven applications and backend systems to designing scalable SaaS products, real-time communication platforms, retrieval-augmented generation pipelines and intelligent automation workflows.',
    'I approach software development with a strong focus on architecture, maintainability, performance and practical business outcomes.',
  ],
  aboutHighlights: [
    'Product-oriented engineering',
    'Scalable backend architecture',
    'Intelligent AI integration',
    'Real-time system development',
    'Database design and optimization',
    'End-to-end application delivery',
  ],
  credibilityStrip: [
    { label: '5+ Years', detail: 'Professional Software Experience' },
    { label: 'Full-Stack Engineering', detail: 'Web, SaaS & Enterprise Apps' },
    { label: 'AI & LLM Systems', detail: 'RAG, Tool Calling & Agents' },
    { label: 'Real-Time Voice AI', detail: 'Asterisk, SIP, STT & TTS' },
    { label: 'End-to-End Delivery', detail: 'Architecture to Deployment' },
  ],
  orbitalNodes: [
    {
      id: 'frontend',
      label: 'Frontend',
      summary: 'Responsive Angular & TypeScript interfaces engineered for clarity, speed, and enterprise scale.',
      accent: 'primary',
    },
    {
      id: 'backend',
      label: 'Backend',
      summary: 'Maintainable Python & Node.js services, REST APIs, auth layers, and async background queues.',
      accent: 'cyan',
    },
    {
      id: 'ai',
      label: 'AI Systems',
      summary: 'AI voice agents, RAG pipelines, LangGraph orchestration, and deterministic tool execution.',
      accent: 'secondary',
    },
    {
      id: 'databases',
      label: 'Databases',
      summary: 'Normalized MySQL & PostgreSQL schemas paired with Redis caches and FAISS/Chroma vector stores.',
      accent: 'primary',
    },
    {
      id: 'realtime',
      label: 'Real-Time',
      summary: 'Asterisk/SIP telephony, AudioSocket streaming, WebSockets, VAD, and live bilingual speech AI.',
      accent: 'cyan',
    },
    {
      id: 'infrastructure',
      label: 'Architecture',
      summary: 'Modular multi-role systems, container workflows, Linux servers, and production deployment.',
      accent: 'secondary',
    },
  ],
};
