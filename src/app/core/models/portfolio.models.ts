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
  experienceLabel: string;
  location: string;
  workingModel: string;
  availabilityLabel: string;
  photoUrl?: string;
  photoAlt?: string;
  heroLabel: string;
  heroMainHeadline: string;
  heroHeadlines: [string, string, string];
  heroSupportingText: string;
  aboutLabel: string;
  aboutHeading: [string, string];
  aboutParagraphs: string[];
  aboutHighlights: string[];
  credibilityStrip: CredibilityItem[];
  orbitalNodes: OrbitalNode[];
}

export type ServiceVisualType =
  | 'voice'
  | 'rag'
  | 'fullstack'
  | 'saas'
  | 'backend';

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  demonstratedStatus: 'Demonstrated in Systems' | 'Core Engineering Capability';
  description: string;
  businessProblem: string;
  capabilities: string[];
  useCases: string[];
  technologies: string[];
  relatedProjectSlugs: string[];
  visualType: ServiceVisualType;
  ctaLabel: string;
  span?: 'wide' | 'standard';
}

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export type ProjectVisualVariant =
  | 'conversational-platform'
  | 'voice-ai'
  | 'rag-pipeline'
  | 'healthcare-voice'
  | 'call-analytics'
  | 'hospital-management'
  | 'green-network'
  | 'business-app';

export type ProjectFilterCategory =
  | 'All'
  | 'Generative AI'
  | 'Voice AI'
  | 'Full-Stack'
  | 'Enterprise Software'
  | 'Healthcare'
  | 'Web Development'
  | 'Automation';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  industry: string;
  projectType: string;
  flagship?: boolean;
  featuredTier: 'flagship' | 'secondary' | 'catalog';
  status: string;
  confidentiality?: string;
  personalContribution: string;
  overview: string;
  businessProblem: string;
  solution: string;
  capabilities: string[];
  techStack: string[];
  architectureFlow: string[];
  architectureSummary: ArchitectureStage[];
  technicalChallenges: string[];
  engineeringDecisions: string[];
  businessBenefits: string[];
  verifiedOutcomes?: string[];
  relatedServiceIds: string[];
  relatedProjectSlugs: string[];
  visualVariant: ProjectVisualVariant;
  previewBadge: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  videoUrl?: string;
  videoPoster?: string;
  thumbnail?: string;
  screenshots?: { src: string; caption: string; alt?: string }[];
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

export interface ExperienceStage {
  id: string;
  step: string;
  title: string;
  focusAreas: string[];
  technologies: string[];
  summary: string;
  verifiedRole?: {
    role: string;
    organization?: string;
    period?: string;
  };
}

export interface Industry {
  id: string;
  name: string;
  evidenceLevel: 'Demonstrated Project Work' | 'Potential Use-Case Blueprint';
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

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization?: string;
}

export interface VideoItem {
  id: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  thumbnail?: string;
  videoUrl?: string;
  transcript?: string;
  relatedProjectSlug?: string;
}

export interface ContactConfig {
  email?: string;
  /** Optional split email [localPart, domain] assembled only on client interaction to deter static HTML scraping. */
  emailParts?: [string, string];
  phone?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  whatsappUrl?: string;
  whatsappNumber?: string;
  meetingUrl?: string;
  /** Optional HTTPS form backend endpoint (e.g. Formspree / Web3Forms). */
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
  showAvailabilityIndicator: boolean;
  resumeUrl?: string;
  seo: SeoConfig;
  contact: ContactConfig;
}
