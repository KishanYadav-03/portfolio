import { ServiceItem } from '../core/models/portfolio.models';

/**
 * Centralized capabilities & solution areas.
 * Explicitly distinguishes demonstrated engineering areas from proposed architecture capabilities.
 */
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents & Conversational AI',
    tag: 'Conversational Telephony',
    demonstratedStatus: 'Demonstrated in Systems',
    description:
      'Low-latency voice and chat systems connecting telephony trunks, streaming speech models, language reasoning, and live business workflows.',
    businessProblem:
      'High-volume repetitive inbound/outbound enquiries strain support teams and create long hold times.',
    capabilities: [
      'AI-powered phone agents',
      'Real-time voice conversations',
      'Automated appointment scheduling',
      'Customer support automation',
      'Intelligent IVR systems',
      'Speech-to-text & text-to-speech pipelines',
      'Call routing & human handoff',
      'Conversation analytics',
    ],
    useCases: ['Appointment desks', 'Front-desk triage', 'Bilingual call QA & routing'],
    technologies: ['Asterisk', 'AMI / ARI', 'AudioSocket', 'WebSockets', 'Deepgram', 'Whisper / Faster-Whisper', 'Sarvam AI'],
    relatedProjectSlugs: [
      'ai-conversational-automation-platform',
      'real-time-ai-voice-agent',
      'healthcare-ai-appointment-assistant',
      'ai-call-transcription-quality-monitoring',
    ],
    visualType: 'voice',
    ctaLabel: 'Discuss a Voice System',
    span: 'wide',
  },
  {
    id: 'rag-enterprise-knowledge',
    title: 'RAG & Enterprise Knowledge Systems',
    tag: 'Knowledge & Agentic AI',
    demonstratedStatus: 'Demonstrated in Systems',
    description:
      'Document-aware AI assistants that ingest proprietary knowledge sources, perform semantic retrieval, and synthesize grounded answers.',
    businessProblem:
      'Critical SOPs, manuals, and policies sit fragmented across documents where generic AI guesses instead of citing truth.',
    capabilities: [
      'Document-based AI assistants',
      'Knowledge base chatbots',
      'Semantic vector search',
      'Vector database integration',
      'Document ingestion pipelines',
      'Context-aware responses',
      'Retrieval & grounding',
      'Private & locally hosted Ollama workflows',
    ],
    useCases: ['Internal policy search', 'Customer support copilot', 'Tool-enabled AI agents'],
    technologies: ['LangChain', 'LangGraph', 'FAISS', 'Chroma', 'Ollama', 'OpenAI API', 'Groq API'],
    relatedProjectSlugs: [
      'enterprise-rag-knowledge-assistant',
      'ai-conversational-automation-platform',
    ],
    visualType: 'rag',
    ctaLabel: 'Discuss a RAG Assistant',
    span: 'wide',
  },
  {
    id: 'full-stack-development',
    title: 'Full-Stack Application Development',
    tag: 'Web & Enterprise Apps',
    demonstratedStatus: 'Demonstrated in Systems',
    description:
      'End-to-end enterprise web portals, role-based dashboards, and responsive business applications designed for daily operational reliability.',
    businessProblem:
      'Spreadsheet bottlenecks and rigid legacy tools slow down multi-department coordination and reporting.',
    capabilities: [
      'Enterprise web applications',
      'Custom business dashboards',
      'Administrative platforms',
      'Workflow management',
      'Role-based access control',
      'REST API integration',
      'Responsive web applications',
    ],
    useCases: ['Hospital operations', 'Audit & quality tracking', 'Corporate web showcases'],
    technologies: ['Angular', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'Python', 'PHP', 'CodeIgniter', 'MySQL', 'PostgreSQL'],
    relatedProjectSlugs: [
      'hospital-healthcare-management-system',
      'business-management-quality-monitoring-app',
      'green-network-website',
    ],
    visualType: 'fullstack',
    ctaLabel: 'Build an Application',
    span: 'standard',
  },
  {
    id: 'saas-product-engineering',
    title: 'SaaS & Product Engineering',
    tag: 'Product Architecture',
    demonstratedStatus: 'Core Engineering Capability',
    description:
      'Structured multi-role SaaS product design from MVP architecture and permission matrices through configurable business workflows.',
    businessProblem:
      'Early software products often require rewrites when adding tenant boundaries, roles, or AI automation layers.',
    capabilities: [
      'SaaS architecture & domain modeling',
      'Multi-tenant application patterns',
      'Authentication & authorization',
      'User & permission management',
      'Administrative dashboards',
      'Configurable business workflows',
      'MVP architecture & delivery',
    ],
    useCases: ['Conversational SaaS tools', 'B2B operational portals', 'Zero-to-one MVPs'],
    technologies: ['Angular', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis'],
    relatedProjectSlugs: [
      'ai-conversational-automation-platform',
      'hospital-healthcare-management-system',
    ],
    visualType: 'saas',
    ctaLabel: 'Plan a Product Build',
    span: 'standard',
  },
  {
    id: 'backend-engineering-automation',
    title: 'Backend Engineering & Automation',
    tag: 'APIs & Async Pipelines',
    demonstratedStatus: 'Demonstrated in Systems',
    description:
      'Scalable REST backends, database design, asynchronous background queues, WebSocket gateways, and automated reporting pipelines.',
    businessProblem:
      'Manual exports, blocking request handlers, and siloed APIs create reliability bottlenecks as volume scales.',
    capabilities: [
      'REST API development',
      'Database architecture',
      'Asynchronous processing',
      'Background job orchestration',
      'Real-time WebSocket communication',
      'Third-party API integrations',
      'Business workflow automation',
      'PDF reporting & analytics',
    ],
    useCases: ['Queued call transcription', 'Automated PDF audits', 'Webhook & CRM bridges'],
    technologies: ['Python', 'FastAPI', 'Node.js', 'Express', 'Redis', 'Celery', 'Socket.IO', 'WebSockets', 'MySQL', 'PostgreSQL'],
    relatedProjectSlugs: [
      'ai-call-transcription-quality-monitoring',
      'business-management-quality-monitoring-app',
      'real-time-ai-voice-agent',
    ],
    visualType: 'backend',
    ctaLabel: 'Architect Backend',
    span: 'standard',
  },
];
