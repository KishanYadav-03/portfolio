import { TechnologyCategory } from '../core/models/portfolio.models';

/**
 * Centralized technical expertise grouped into 7 capability domains (zero arbitrary percentages).
 * Selecting any item highlights synergistic technologies and maps directly to portfolio case studies.
 */
export const TECHNOLOGIES_DATA: TechnologyCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    description: 'Accessible, responsive component architectures built with modern browser standards.',
    accent: 'primary',
    items: [
      { name: 'Angular', role: 'Standalone SPAs, reactive forms, Signals & enterprise admin portals', connections: ['TypeScript', 'WebSockets', 'FastAPI', 'Node.js'] },
      { name: 'TypeScript', role: 'Strict static typing across UI modules and API contracts', connections: ['Angular', 'Node.js', 'Express.js'] },
      { name: 'JavaScript', role: 'Interactive DOM workflows, async state & UI scripting', connections: ['Angular', 'Node.js', 'HTML5', 'CSS3'] },
      { name: 'HTML5', role: 'Semantic WCAG-aligned landmarks and structured templates', connections: ['CSS3', 'Angular'] },
      { name: 'CSS3', role: 'Custom design systems, fluid grids & GPU-composited motion', connections: ['HTML5', 'Angular', 'Bootstrap'] },
      { name: 'Bootstrap', role: 'Responsive utility grids for data-heavy internal business apps', connections: ['HTML5', 'CSS3', 'PHP'] },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Engineering',
    description: 'Modular APIs, authentication layers, and business workflow orchestration.',
    accent: 'cyan',
    items: [
      { name: 'Python', role: 'AI orchestration, asynchronous speech pipelines & REST microservices', connections: ['FastAPI', 'LangChain', 'LangGraph', 'Celery'] },
      { name: 'FastAPI', role: 'Typed high-concurrency Python APIs & streaming gateways', connections: ['Python', 'WebSockets', 'Redis', 'OpenAI API'] },
      { name: 'Node.js', role: 'Event-driven backend services & operational web APIs', connections: ['Express.js', 'TypeScript', 'Socket.IO', 'MySQL'] },
      { name: 'Express.js', role: 'RESTful business servers with RBAC and PDF export flows', connections: ['Node.js', 'MySQL', 'PostgreSQL'] },
      { name: 'PHP', role: 'Production relational web backends & hospital operations logic', connections: ['CodeIgniter', 'MySQL', 'Bootstrap'] },
      { name: 'CodeIgniter', role: 'Structured MVC enterprise modules with granular role permissions', connections: ['PHP', 'MySQL'] },
    ],
  },
  {
    id: 'genai',
    name: 'Generative AI & Agents',
    description: 'Stateful LLM workflows, structured tool execution, and private model deployments.',
    accent: 'secondary',
    items: [
      { name: 'LangChain', role: 'Document loaders, chunking abstractions & retrieval chains', connections: ['Python', 'FAISS', 'Chroma', 'OpenAI API'] },
      { name: 'LangGraph', role: 'Multi-step stateful agent graphs, branching & tool routing', connections: ['Python', 'OpenAI API', 'Groq API', 'FastAPI'] },
      { name: 'OpenAI API', role: 'Structured tool calling, reasoning & conversational response synthesis', connections: ['FastAPI', 'LangGraph', 'LangChain'] },
      { name: 'Groq API', role: 'Low-latency inference suited to real-time conversational turn-taking', connections: ['FastAPI', 'Deepgram', 'Asterisk'] },
      { name: 'Ollama', role: 'Local/private self-hosted LLM inference without external API leakage', connections: ['LangChain', 'FAISS', 'Docker'] },
      { name: 'Hugging Face', role: 'Open-weights models, dense embeddings & speech tooling', connections: ['Python', 'FAISS', 'Chroma'] },
    ],
  },
  {
    id: 'rag',
    name: 'Retrieval & Vector Search',
    description: 'Document ingestion, semantic indexing, and grounded context construction.',
    accent: 'primary',
    items: [
      { name: 'FAISS', role: 'In-memory high-speed similarity search for enterprise knowledge bases', connections: ['LangChain', 'Python', 'Ollama'] },
      { name: 'Chroma', role: 'Persistent metadata-filtered vector stores for multi-doc retrieval', connections: ['LangChain', 'Hugging Face', 'FastAPI'] },
      { name: 'Embedding Models', role: 'Dense semantic vector representations for policy & SOP matching', connections: ['FAISS', 'Chroma', 'Hugging Face'] },
      { name: 'Semantic Search', role: 'Hybrid similarity + metadata filtering for high-precision grounding', connections: ['FAISS', 'Chroma', 'LangGraph'] },
    ],
  },
  {
    id: 'voice',
    name: 'Voice AI & Real-Time Systems',
    description: 'Bidirectional telephony, streaming speech recognition, and conversational audio synthesis.',
    accent: 'cyan',
    items: [
      { name: 'Asterisk', role: 'Programmable PBX call routing, call control & human transfer bridges', connections: ['AMI / ARI', 'AudioSocket', 'Deepgram'] },
      { name: 'AMI / ARI', role: 'Asterisk programmatic call events and bridge orchestration', connections: ['Asterisk', 'FastAPI', 'Python'] },
      { name: 'AudioSocket', role: 'Raw bidirectional PCM audio transport to streaming AI gateways', connections: ['Asterisk', 'WebSockets', 'Deepgram'] },
      { name: 'WebSockets', role: 'Full-duplex real-time audio & live UI event streaming', connections: ['Angular', 'FastAPI', 'Node.js'] },
      { name: 'Socket.IO', role: 'Structured room-based real-time updates & notifications', connections: ['Node.js', 'Angular'] },
      { name: 'Deepgram', role: 'Real-time streaming STT & speaker diarization', connections: ['AudioSocket', 'Groq API', 'FastAPI'] },
      { name: 'Faster-Whisper', role: 'Optimized multilingual batch transcription for bilingual audio', connections: ['Python', 'Celery', 'Redis'] },
      { name: 'Google STT/TTS', role: 'Cloud speech recognition and neural voice synthesis', connections: ['FastAPI', 'WebSockets'] },
      { name: 'Sarvam AI', role: 'Indian multilingual speech recognition & natural TTS synthesis', connections: ['Asterisk', 'FastAPI'] },
    ],
  },
  {
    id: 'data',
    name: 'Databases & Async Processing',
    description: 'Relational data integrity, caching layers, and distributed background workers.',
    accent: 'secondary',
    items: [
      { name: 'MySQL', role: 'Transactional hospital, quality-audit & multi-role business schemas', connections: ['Node.js', 'Express.js', 'PHP', 'CodeIgniter'] },
      { name: 'PostgreSQL', role: 'Relational persistence and structured analytics backends', connections: ['FastAPI', 'Node.js', 'Python'] },
      { name: 'Redis', role: 'Low-latency session cache, pub/sub events & Celery broker', connections: ['Celery', 'FastAPI', 'Python'] },
      { name: 'Celery', role: 'Non-blocking distributed background workers for heavy audio jobs', connections: ['Python', 'Redis', 'Faster-Whisper'] },
    ],
  },
  {
    id: 'infra',
    name: 'Development & Infrastructure',
    description: 'Reproducible environments, deployment automation, and API integration.',
    accent: 'primary',
    items: [
      { name: 'Git', role: 'Structured branching, version discipline & clean delivery workflows', connections: ['Angular', 'Python', 'Docker'] },
      { name: 'Linux', role: 'Production server administration, telephony daemons & networking', connections: ['Docker', 'Asterisk', 'Python'] },
      { name: 'Docker', role: 'Containerized multi-service deployments & isolated runtimes', connections: ['Linux', 'FastAPI', 'Redis', 'Ollama'] },
    ],
  },
];
