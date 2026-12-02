export interface CredibilityItem {
  label: string;
  detail: string;
}

export interface OrbitalNode {
  id: string;
  label: string;
  summary: string;
  accent: 'primary' | 'secondary' | 'cyan';
}

export interface Profile {
  name: string;
  monogram: string;
  title: string;
  alternativeTitle: string;
  experience: string;
  location: string;
  workingModel: string;
  availabilityLabel: string;
  photoUrl?: string;
  photoAlt?: string;
  heroLabel: string;
  heroHeadlines: [string, string, string];
  heroSupportingText: string;
  aboutLabel: string;
  aboutHeading: [string, string];
  aboutParagraphs: string[];
  credibilityStrip: CredibilityItem[];
  orbitalNodes: OrbitalNode[];
}

export type ServiceVisualType =
  | 'voice'
  | 'rag'
  | 'fullstack'
  | 'automation'
  | 'backend'
  | 'speech';

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  capabilities: string[];
  visualType: ServiceVisualType;
  ctaLabel: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export type ProjectVisualVariant =
  | 'conversational-platform'
  | 'healthcare-voice'
  | 'rag-pipeline'
  | 'call-analytics'
  | 'business-app';

export interface Project {
  slug: string;
  title: string;
  category: string;
  flagship?: boolean;
  status?: string;
  personalContribution?: string;
  overview: string;
  businessProblem: string;
  solution: string;
  capabilities: string[];
  techStack: string[];
  architectureSummary: ArchitectureStage[];
  technicalChallenges: string[];
  businessBenefits: string[];
  relatedServiceIds: string[];
  visualVariant: ProjectVisualVariant;
  previewBadge: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  videoUrl?: string;
  thumbnail?: string;
  screenshots?: { src: string; caption: string }[];
  architectureDiagram?: string;
  verifiedPerformanceMetrics?: { label: string; value: string }[];
}

export interface TechnologyItem {
  name: string;
  role: string;
  connections: string[];
}

export interface TechnologyCategory {
  id: string;
  name: string;
  description: string;
  accent: 'primary' | 'secondary' | 'cyan';
  items: TechnologyItem[];
}

export interface Industry {
  id: string;
  name: string;
  headline: string;
  description: string;
  applications: string[];
  workflowPreview: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface EngagementModel {
  id: string;
  title: string;
  tag: string;
  description: string;
  idealFor: string;
}

export interface VideoItem {
  id: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  thumbnail?: string;
  videoUrl?: string;
  relatedProjectSlug?: string;
}

export interface ContactConfig {
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  whatsappUrl?: string;
  whatsappNumber?: string;
  meetingUrl?: string;
  formEndpointUrl?: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage: string;
  allowIndexing: boolean;
}

export interface SiteConfig {
  brandMonogram: string;
  tagline: string;
  footerNote: string;
  enableOpeningSequence: boolean;
  enableCustomCursor: boolean;
  enableThreeHero: boolean;
  seo: SeoConfig;
  contact: ContactConfig;
}
