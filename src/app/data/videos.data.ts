import { VideoItem } from '../core/models/portfolio.models';

/**
 * Centralized Video Gallery configuration.
 * Add YouTube unlisted URLs, permitted Google Drive embed URLs, or MP4 links to `videoUrl`.
 * When `videoUrl` is omitted, the UI cleanly hides the play action and marks the walkthrough as pending upload.
 */
export const VIDEOS_DATA: VideoItem[] = [
  {
    id: 'portfolio-intro',
    category: 'Portfolio Introduction',
    title: 'Engineering Philosophy & Capabilities Overview',
    description:
      'A concise walkthrough of how full-stack architecture, real-time telephony, and applied AI come together in client solutions.',
    duration: '02:15',
    videoUrl: undefined,
  },
  {
    id: 'conversational-platform-demo',
    category: 'AI Conversational Platform',
    title: 'Multi-Channel AI Voice & Chat Agent Console',
    description:
      'Walkthrough of agent prompt configuration, knowledge base indexing, live call handling, and human escalation workflows.',
    duration: '04:10',
    videoUrl: undefined,
    relatedProjectSlug: 'ai-conversational-automation-platform',
  },
  {
    id: 'healthcare-assistant-demo',
    category: 'Healthcare Appointment Assistant',
    title: 'Automated Patient Intake & Scheduling Voice Flow',
    description:
      'Demonstration of department selection, doctor slot lookup, booking confirmation, and front-desk transfer.',
    duration: '03:05',
    videoUrl: undefined,
    relatedProjectSlug: 'healthcare-ai-appointment-assistant',
  },
  {
    id: 'rag-assistant-demo',
    category: 'RAG Knowledge Assistant',
    title: 'Document Ingestion to Grounded LangGraph Answers',
    description:
      'Tracing document chunking, FAISS retrieval, and multi-LLM response generation across business documents.',
    duration: '03:30',
    videoUrl: undefined,
    relatedProjectSlug: 'enterprise-rag-knowledge-assistant',
  },
  {
    id: 'speech-analytics-demo',
    category: 'Speech AI & Analytics',
    title: 'Bilingual Diarized Transcription & QA Scorecards',
    description:
      'Inspecting speaker-separated Hindi/English transcripts, quality metrics, and automated PDF reporting.',
    duration: '03:45',
    videoUrl: undefined,
    relatedProjectSlug: 'ai-call-transcription-quality-monitoring',
  },
  {
    id: 'fullstack-app-demo',
    category: 'Full-Stack Application',
    title: 'Role-Based Business Operations & Reporting Portal',
    description:
      'Overview of RBAC permissions, server-paginated data tables, analytics visualizations, and report exports.',
    duration: '02:50',
    videoUrl: undefined,
    relatedProjectSlug: 'business-management-web-application',
  },
];
