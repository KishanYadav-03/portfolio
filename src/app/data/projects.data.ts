import { Project } from '../core/models/portfolio.models';

/**
 * Centralized portfolio projects and case studies.
 * Add real screenshots, GitHub links, live URLs, or video URLs as optional fields become available.
 * Unavailable optional fields are automatically hidden by the UI.
 */
export const PROJECTS_DATA: Project[] = [
  {
    slug: 'ai-conversational-automation-platform',
    title: 'AI Conversational Automation Platform',
    category: 'AI SaaS / Voice AI / Conversational AI',
    flagship: true,
    status: 'Architecture & Interactive System Showcase',
    personalContribution:
      'End-to-end system design across Angular frontend, FastAPI orchestration, WebSocket streaming, Asterisk telephony integration, and multi-LLM agent routing.',
    overview:
      'A conversational automation platform designed to combine intelligent chatbots, AI voice agents, knowledge bases and business communication workflows within a single operational interface.',
    businessProblem:
      'Businesses spend significant time handling repetitive customer enquiries and manual telephone interactions across disconnected chat and voice channels.',
    solution:
      'A centralized platform that enables configurable AI agents to interact with customers through chat and voice, grounded in uploaded business knowledge bases with seamless escalation to human agents.',
    capabilities: [
      'AI agent configuration',
      'Custom system prompts',
      'Knowledge base management',
      'Document uploads',
      'Inbound and outbound voice calls',
      'Real-time speech recognition',
      'Multilingual conversations',
      'Human agent transfer',
      'Conversation history',
      'Call transcripts',
      'Analytics',
      'LLM integrations',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Angular',
      'WebSockets',
      'Asterisk',
      'OpenAI',
      'Groq',
      'Deepgram',
      'Sarvam AI',
    ],
    architectureSummary: [
      {
        label: 'Channel Ingress',
        detail: 'SIP / Asterisk voice streams and WebSocket chat sessions normalize into a unified event pipeline.',
      },
      {
        label: 'Speech & VAD Pipeline',
        detail: 'Voice activity detection frames caller audio for streaming STT via Deepgram or Sarvam AI.',
      },
      {
        label: 'Agent Orchestrator',
        detail: 'FastAPI routes prompts, knowledge retrieval, and tool calls across OpenAI or Groq models.',
      },
      {
        label: 'Synthesis & Escalation',
        detail: 'Streams natural TTS back to the caller or bridges live audio and transcript context to a human agent.',
      },
    ],
    technicalChallenges: [
      'Minimizing perceived conversational turn delay across streaming STT, LLM inference, and TTS synthesis.',
      'Handling caller barge-in and interruption recovery cleanly over bidirectional AudioSocket / WebSocket streams.',
      'Maintaining shared context when transferring an active voice session to a human operator.',
    ],
    businessBenefits: [
      'Centralizes chat and voice automation rules rather than maintaining separate bots.',
      'Reduces repetitive tier-1 enquiry handling while preserving warm human escalation paths.',
      'Gives teams transparent transcripts and conversation records in one workspace.',
    ],
    relatedServiceIds: ['ai-voice-agents', 'rag-chatbots-agents', 'full-stack-development'],
    visualVariant: 'conversational-platform',
    previewBadge: 'Illustrative Preview • Simulated Data',
  },
  {
    slug: 'healthcare-ai-appointment-assistant',
    title: 'Healthcare AI Appointment Assistant',
    category: 'Healthcare AI / Voice Automation',
    status: 'Concept & Prototype Architecture',
    personalContribution:
      'Designed conversational flow, slot-validation logic, multilingual intake prompts, and simulated scheduling integration.',
    overview:
      'An intelligent voice assistant designed to automate hospital appointment enquiries and booking workflows using natural spoken dialogue.',
    businessProblem:
      'Manual appointment booking creates repetitive administrative work for reception desks and can increase patient waiting times on phone lines.',
    solution:
      'A conversational voice agent that collects patient information, understands appointment requirements, checks department availability, and interacts with scheduling workflows with staff transfer support.',
    capabilities: [
      'Patient information collection',
      'Department selection',
      'Doctor preference',
      'Appointment slot selection',
      'Booking confirmation',
      'Multilingual conversation',
      'Staff transfer',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Asterisk',
      'WebRTC VAD',
      'Deepgram',
      'Sarvam AI',
      'OpenAI',
      'Angular',
    ],
    architectureSummary: [
      {
        label: 'Voice Intake',
        detail: 'Inbound call routed to multilingual voice pipeline tuned for patient names and department intents.',
      },
      {
        label: 'Structured Extraction',
        detail: 'LLM tool calling validates department, preferred physician, and requested date windows.',
      },
      {
        label: 'Slot Engine',
        detail: 'Queries available appointment slots and reserves the confirmed booking window.',
      },
      {
        label: 'Confirmation & Handoff',
        detail: 'Reads confirmation details aloud or transfers complex medical queries directly to hospital staff.',
      },
    ],
    technicalChallenges: [
      'Designing patient-friendly turn pacing so callers are never rushed while sharing personal details.',
      'Confirming dates, departments, and spelling accurately across multilingual accents.',
      'Ensuring deterministic fallback to front-desk staff when requests fall outside scheduling scope.',
    ],
    businessBenefits: [
      'Automates routine appointment scheduling enquiries outside standard desk capacity.',
      'Captures structured intake details before a receptionist ever joins the call.',
      'Helps reduce queue congestion during peak morning enquiry windows.',
    ],
    relatedServiceIds: ['ai-voice-agents', 'ai-business-automation'],
    visualVariant: 'healthcare-voice',
    previewBadge: 'Illustrative Preview • Fictional Patient Data',
  },
  {
    slug: 'enterprise-rag-knowledge-assistant',
    title: 'Enterprise RAG Knowledge Assistant',
    category: 'Generative AI / RAG / Knowledge Management',
    status: 'System Architecture & Implementation Showcase',
    personalContribution:
      'Built document ingestion pipeline, stateful LangGraph agent routing, vector indexing, and multi-provider LLM abstraction.',
    overview:
      'A document-aware AI assistant that retrieves relevant business information from internal manuals, policies, and SOPs to generate grounded contextual responses.',
    businessProblem:
      'Teams lose time searching across scattered PDFs, policies, and internal documentation while generic chatbots lack context on proprietary procedures.',
    solution:
      'A Retrieval-Augmented Generation architecture combining structured chunking, dense vector indexing, multi-step LangGraph reasoning, and tool calling.',
    capabilities: [
      'Document uploads',
      'Text chunking',
      'Embeddings',
      'Vector database retrieval',
      'Context-aware answers',
      'Conversation history',
      'Multiple LLM integrations',
      'Tool calling',
    ],
    techStack: [
      'Python',
      'LangChain',
      'LangGraph',
      'FAISS',
      'Ollama',
      'Groq',
      'OpenAI',
      'FastAPI',
    ],
    architectureSummary: [
      {
        label: 'Document Ingestion',
        detail: 'Parses uploaded PDFs and knowledge files into clean, metadata-tagged text segments.',
      },
      {
        label: 'Chunking & Embeddings',
        detail: 'Splits documents with semantic overlap and generates vector embeddings for FAISS indexing.',
      },
      {
        label: 'Graph Retrieval',
        detail: 'LangGraph evaluates query intent, retrieves top-k context chunks, and invokes tools when needed.',
      },
      {
        label: 'Grounded Response',
        detail: 'Synthesizes clear answers constrained to retrieved evidence across OpenAI, Groq, or local Ollama.',
      },
    ],
    technicalChallenges: [
      'Balancing chunk size and overlap so tables, policy clauses, and headings retain full meaning.',
      'Supporting seamless switching between cloud inference (OpenAI/Groq) and local models (Ollama).',
      'Preventing unsupported answers by enforcing retrieval relevance thresholds.',
    ],
    businessBenefits: [
      'Turns static company documents into an immediately searchable conversational interface.',
      'Reduces repetitive internal knowledge lookups across support and operations teams.',
      'Allows flexible model selection aligned with privacy or latency needs.',
    ],
    relatedServiceIds: ['rag-chatbots-agents', 'backend-api-engineering'],
    visualVariant: 'rag-pipeline',
    previewBadge: 'Illustrative Preview • Simulated Data',
  },
  {
    slug: 'ai-call-transcription-quality-monitoring',
    title: 'AI Call Transcription & Quality Monitoring',
    category: 'Speech AI / Contact Centre Analytics',
    status: 'Full-Stack & Speech Pipeline Showcase',
    personalContribution:
      'Engineered async audio processing pipeline with Celery & Redis, diarized transcription workflows, QA scoring rubric, and Angular reporting UI.',
    overview:
      'A speech processing and quality monitoring solution that transforms recorded customer conversations into speaker-separated transcripts, compliance checks, and structured quality insights.',
    businessProblem:
      'Contact centres manually review only a tiny fraction of recorded calls, leaving quality gaps and bilingual customer feedback invisible.',
    solution:
      'An asynchronous transcription and analytics platform supporting Hindi and English audio, speaker diarization, automated QA evaluation, and exportable PDF reports.',
    capabilities: [
      'Audio upload',
      'Hindi and English transcription',
      'Speaker diarization',
      'Conversation analysis',
      'Quality scoring',
      'Reporting dashboards',
      'PDF reports',
    ],
    techStack: [
      'Python',
      'Faster-Whisper',
      'Deepgram',
      'Celery',
      'Redis',
      'Angular',
      'Node.js',
      'MySQL',
    ],
    architectureSummary: [
      {
        label: 'Async Audio Queue',
        detail: 'Uploaded call recordings enter Celery workers backed by Redis for non-blocking processing.',
      },
      {
        label: 'Bilingual Speech & Diarization',
        detail: 'Faster-Whisper and Deepgram transcribe Hindi/English speech and separate Agent vs. Customer turns.',
      },
      {
        label: 'QA Scoring Engine',
        detail: 'Evaluates greeting adherence, resolution clarity, sentiment shifts, and key policy markers.',
      },
      {
        label: 'Analytics & PDF Export',
        detail: 'Angular dashboard renders synchronized timelines, scorecards, and downloadable PDF summaries.',
      },
    ],
    technicalChallenges: [
      'Processing long audio files reliably through queued background workers without blocking web requests.',
      'Handling code-switched Hindi and English terminology accurately in real-world call audio.',
      'Aligning speaker diarization timestamps cleanly with interactive timeline playback.',
    ],
    businessBenefits: [
      'Enables consistent quality review across recorded calls rather than ad-hoc spot checks.',
      'Highlights coaching opportunities and recurring customer friction points.',
      'Produces standardized PDF quality summaries for operations leads.',
    ],
    relatedServiceIds: ['speech-ai-call-analytics', 'backend-api-engineering'],
    visualVariant: 'call-analytics',
    previewBadge: 'Illustrative Preview • Simulated Data',
  },
  {
    slug: 'business-management-web-application',
    title: 'Business Management Web Application',
    category: 'Full-Stack Development / Enterprise Software',
    status: 'Full-Stack Architecture Showcase',
    personalContribution:
      'Architected modular Angular frontend, Express/Node.js REST services, RBAC authorization layer, relational data model, and PDF report generation.',
    overview:
      'A centralized web application demonstrating business operations management, role-based access control, structured reporting, and administrative workflows.',
    businessProblem:
      'Growing teams outgrow spreadsheets and disconnected tools, resulting in inconsistent permissions, slow reporting, and fragmented operational visibility.',
    solution:
      'A full-stack operational portal featuring granular RBAC, server-side pagination and filtering, interactive analytics views, and formatted PDF exports.',
    capabilities: [
      'Authentication',
      'Role-based access control',
      'User management',
      'Advanced filters',
      'Pagination',
      'Analytics',
      'Reporting',
      'PDF generation',
      'API integration',
    ],
    techStack: ['Angular', 'Node.js', 'Express', 'MySQL', 'PostgreSQL', 'TypeScript'],
    architectureSummary: [
      {
        label: 'Angular Portal',
        detail: 'Typed reactive modules with route guards, role-aware navigation, and virtualized data tables.',
      },
      {
        label: 'API & Auth Layer',
        detail: 'Node.js & Express REST API enforcing token authentication, RBAC policies, and validation.',
      },
      {
        label: 'Relational Core',
        detail: 'Indexed MySQL / PostgreSQL schemas supporting multi-criteria filters and paginated queries.',
      },
      {
        label: 'Reporting Engine',
        detail: 'Aggregates operational summaries into interactive charts and downloadable PDF reports.',
      },
    ],
    technicalChallenges: [
      'Keeping complex multi-column search, sorting, and pagination responsive on large relational tables.',
      'Enforcing consistent role-based permissions across both API endpoints and frontend navigation.',
      'Structuring clean, reusable UI modules for fast iteration on new administrative workflows.',
    ],
    businessBenefits: [
      'Consolidates user access, operational records, and reporting into one maintainable portal.',
      'Reduces manual spreadsheet reconciliation through automated report exports.',
      'Provides a dependable full-stack foundation ready for future AI or external API integrations.',
    ],
    relatedServiceIds: ['full-stack-development', 'backend-api-engineering'],
    visualVariant: 'business-app',
    previewBadge: 'Illustrative Preview • Simulated Data',
  },
];
