import { ServiceItem } from '../core/models/portfolio.models';

/**
 * Centralized services catalog.
 * Edit this file to refine descriptions, capabilities, or bento layout spans.
 */
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents',
    tag: 'Conversational Telephony',
    description:
      'Intelligent conversational voice systems for customer support, appointment booking, inbound and outbound calls, lead qualification and business communication.',
    capabilities: [
      'Real-time speech recognition',
      'Natural voice responses',
      'Multilingual conversations',
      'Inbound and outbound calls',
      'Human agent transfer',
      'Telephony integrations',
    ],
    visualType: 'voice',
    ctaLabel: 'Discuss a Voice Agent',
    span: 'wide',
  },
  {
    id: 'rag-chatbots-agents',
    title: 'RAG Chatbots & AI Agents',
    tag: 'Knowledge & Reasoning',
    description:
      'Intelligent assistants that understand business documents, retrieve relevant information and automate knowledge-based workflows.',
    capabilities: [
      'Document ingestion',
      'Vector search',
      'Knowledge base assistants',
      'LLM integration',
      'Agentic workflows',
      'Tool calling',
    ],
    visualType: 'rag',
    ctaLabel: 'Plan a RAG Assistant',
    span: 'standard',
  },
  {
    id: 'full-stack-development',
    title: 'Full-Stack Development',
    tag: 'Web & SaaS Products',
    description:
      'Scalable, responsive and secure web applications built around real business requirements.',
    capabilities: [
      'SaaS applications',
      'CRM systems',
      'Admin dashboards',
      'Customer portals',
      'Enterprise applications',
      'Custom MVP development',
    ],
    visualType: 'fullstack',
    ctaLabel: 'Build Your Product',
    span: 'standard',
  },
  {
    id: 'ai-business-automation',
    title: 'AI & Business Automation',
    tag: 'Workflow Orchestration',
    description:
      'Intelligent workflows that reduce repetitive manual tasks and connect business systems.',
    capabilities: [
      'Customer communication',
      'Lead qualification',
      'Automated reporting',
      'Document processing',
      'Business workflow integration',
    ],
    visualType: 'automation',
    ctaLabel: 'Automate Operations',
    span: 'standard',
  },
  {
    id: 'backend-api-engineering',
    title: 'Backend & API Engineering',
    tag: 'Core Infrastructure',
    description:
      'Reliable backend systems, APIs and real-time infrastructure designed for maintainability and scalability.',
    capabilities: [
      'REST APIs',
      'Database architecture',
      'Authentication',
      'Third-party integrations',
      'WebSockets',
      'Background processing',
    ],
    visualType: 'backend',
    ctaLabel: 'Architect Backend',
    span: 'standard',
  },
  {
    id: 'speech-ai-call-analytics',
    title: 'Speech AI & Call Analytics',
    tag: 'Audio Intelligence',
    description:
      'Speech processing systems that convert conversations into structured, actionable business information.',
    capabilities: [
      'Speech-to-text',
      'Speaker diarization',
      'Conversation analysis',
      'Call quality monitoring',
      'Multilingual transcription',
      'Automated reporting',
    ],
    visualType: 'speech',
    ctaLabel: 'Explore Call Analytics',
    span: 'wide',
  },
];
