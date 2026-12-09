import { ExperienceStage } from '../core/models/portfolio.models';

/**
 * Centralized 4-stage professional engineering evolution timeline.
 * Company names and specific employment dates stay hidden/configurable unless explicitly provided.
 */
export const EXPERIENCE_STAGES: ExperienceStage[] = [
  {
    id: 'stage-1',
    step: '01',
    title: 'Software Development Foundations',
    focusAreas: [
      'Database-driven web applications',
      'Business workflow automation',
      'Relational backend development',
      'Multi-role enterprise modules',
    ],
    technologies: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript'],
    summary:
      'Built strong foundations in structured relational schemas, server-rendered business systems, permissions, and reliable database-driven workflows.',
  },
  {
    id: 'stage-2',
    step: '02',
    title: 'Modern Full-Stack Engineering',
    focusAreas: [
      'Scalable single-page applications',
      'REST API & RBAC architecture',
      'Administrative dashboards',
      'Real-time WebSocket communication',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    summary:
      'Transitioned into strict TypeScript component architectures, stateless API design, automated PDF/email workflows, and multi-location enterprise applications.',
  },
  {
    id: 'stage-3',
    step: '03',
    title: 'Generative AI Engineering',
    focusAreas: [
      'Retrieval-Augmented Generation (RAG)',
      'Enterprise knowledge assistants',
      'Intelligent document workflows',
      'Stateful agentic orchestration',
    ],
    technologies: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'FAISS', 'Ollama', 'LLM APIs'],
    summary:
      'Integrated large language models, dense vector indexing, multi-step agent graphs, and cloud/local inference directly into practical software products.',
  },
  {
    id: 'stage-4',
    step: '04',
    title: 'Real-Time Conversational AI',
    focusAreas: [
      'Production-style AI voice agents',
      'Streaming speech-to-text & TTS',
      'Voice Activity Detection (VAD)',
      'Bidirectional Asterisk telephony',
    ],
    technologies: ['Asterisk', 'WebSockets', 'AudioSocket', 'STT', 'TTS', 'VAD', 'Conversation Orchestration'],
    summary:
      'Engineered low-latency spoken dialogue pipelines connecting carrier telephony, real-time audio framing, multilingual speech AI, and human handoff.',
  },
];
