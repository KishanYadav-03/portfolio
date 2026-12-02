import { TechnologyCategory } from '../core/models/portfolio.models';

/**
 * Centralized technology ecosystem data.
 * Organized by engineering domain with cross-technology connections.
 */
export const TECHNOLOGIES_DATA: TechnologyCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    description: 'Core languages powering frontend interfaces, backend APIs, AI pipelines, and relational data.',
    accent: 'primary',
    items: [
      { name: 'Python', role: 'AI orchestration, FastAPI & speech pipelines', connections: ['FastAPI', 'LangGraph', 'OpenAI', 'Faster-Whisper'] },
      { name: 'TypeScript', role: 'Strict-mode Angular & Node.js engineering', connections: ['Angular', 'Node.js', 'Express.js'] },
      { name: 'JavaScript', role: 'Interactive browser runtimes & web APIs', connections: ['Angular', 'Node.js', 'WebSockets'] },
      { name: 'PHP', role: 'Maintained web backends & legacy modernization', connections: ['CodeIgniter', 'MySQL'] },
      { name: 'SQL', role: 'Schema design, indexing & analytical queries', connections: ['PostgreSQL', 'MySQL'] },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    description: 'Modern component architectures, responsive layouts, and polished web interfaces.',
    accent: 'cyan',
    items: [
      { name: 'Angular', role: 'Standalone architecture, Signals & enterprise SPAs', connections: ['TypeScript', 'WebSockets', 'FastAPI'] },
      { name: 'HTML5', role: 'Semantic, accessible WCAG-aligned markup', connections: ['CSS3', 'Angular'] },
      { name: 'CSS3', role: 'Custom design systems, Grid, Clamp & GPU motion', connections: ['HTML5', 'Angular'] },
      { name: 'Bootstrap', role: 'Rapid responsive UI grids & admin portals', connections: ['HTML5', 'CSS3'] },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & APIs',
    description: 'High-reliability services, authentication layers, and modular REST architectures.',
    accent: 'primary',
    items: [
      { name: 'FastAPI', role: 'Async Python APIs, streaming & AI gateways', connections: ['Python', 'WebSockets', 'Redis', 'OpenAI'] },
      { name: 'Node.js', role: 'Event-driven services & real-time API servers', connections: ['TypeScript', 'Express.js', 'PostgreSQL'] },
      { name: 'Express.js', role: 'RESTful business backends & RBAC middleware', connections: ['Node.js', 'MySQL', 'PostgreSQL'] },
      { name: 'CodeIgniter', role: 'Structured PHP MVC web applications', connections: ['PHP', 'MySQL'] },
    ],
  },
  {
    id: 'genai',
    name: 'Generative AI',
    description: 'LLM orchestration, retrieval-augmented generation, local inference, and agentic workflows.',
    accent: 'secondary',
    items: [
      { name: 'OpenAI', role: 'Reasoning, tool calling & conversational agents', connections: ['FastAPI', 'LangChain', 'LangGraph'] },
      { name: 'Groq', role: 'Ultra-low-latency inference for real-time voice', connections: ['FastAPI', 'Deepgram', 'Asterisk'] },
      { name: 'Ollama', role: 'Self-hosted private LLM inference', connections: ['LangChain', 'FAISS', 'Docker'] },
      { name: 'LangChain', role: 'Document loaders, chunking & model abstractions', connections: ['OpenAI', 'FAISS', 'Chroma'] },
      { name: 'LangGraph', role: 'Stateful multi-step agent graphs & tool routing', connections: ['Python', 'OpenAI', 'FastAPI'] },
      { name: 'Hugging Face', role: 'Open-weights models, embeddings & NLP tooling', connections: ['Python', 'FAISS', 'Chroma'] },
    ],
  },
  {
    id: 'speech',
    name: 'Speech AI',
    description: 'Real-time voice activity detection, multilingual transcription, and natural speech synthesis.',
    accent: 'cyan',
    items: [
      { name: 'Deepgram', role: 'Streaming STT & speaker diarization', connections: ['FastAPI', 'Asterisk', 'Groq'] },
      { name: 'Whisper', role: 'Multilingual speech recognition models', connections: ['Python', 'Celery'] },
      { name: 'Faster-Whisper', role: 'Optimized CTranslate2 batch transcription', connections: ['Python', 'Celery', 'Redis'] },
      { name: 'Sarvam AI', role: 'Indian language speech recognition & synthesis', connections: ['Asterisk', 'FastAPI'] },
      { name: 'Google STT/TTS', role: 'Cloud speech recognition & neural voices', connections: ['FastAPI', 'WebSockets'] },
      { name: 'WebRTC VAD', role: 'Low-overhead voice activity & turn detection', connections: ['AudioSocket', 'Deepgram'] },
    ],
  },
  {
    id: 'telephony',
    name: 'Telephony & Real-Time',
    description: 'Bidirectional audio bridging, SIP signaling, and live WebSocket communication.',
    accent: 'secondary',
    items: [
      { name: 'Asterisk', role: 'Programmable PBX, call routing & voice bridging', connections: ['SIP', 'AMI', 'ARI', 'AudioSocket'] },
      { name: 'SIP', role: 'VoIP trunking & carrier call signaling', connections: ['Asterisk'] },
      { name: 'AMI', role: 'Asterisk Manager Interface for call control', connections: ['Asterisk', 'Python'] },
      { name: 'ARI', role: 'RESTful Asterisk channel & bridge orchestration', connections: ['Asterisk', 'FastAPI'] },
      { name: 'AudioSocket', role: 'Raw bidirectional PCM audio streaming to AI', connections: ['Asterisk', 'WebRTC VAD', 'Deepgram'] },
      { name: 'WebSockets', role: 'Full-duplex browser & voice gateway streaming', connections: ['Angular', 'FastAPI', 'Node.js'] },
    ],
  },
  {
    id: 'databases',
    name: 'Databases & Vector Stores',
    description: 'Transactional relational stores, high-speed caches, and semantic vector indexes.',
    accent: 'primary',
    items: [
      { name: 'MySQL', role: 'Structured relational application data', connections: ['Node.js', 'CodeIgniter', 'SQL'] },
      { name: 'PostgreSQL', role: 'Advanced relational integrity & analytics', connections: ['FastAPI', 'Node.js', 'SQL'] },
      { name: 'Redis', role: 'Caching, pub/sub & Celery message broker', connections: ['FastAPI', 'Celery'] },
      { name: 'FAISS', role: 'High-speed local similarity vector search', connections: ['LangChain', 'Python'] },
      { name: 'Chroma', role: 'Persistent metadata-filtered vector collections', connections: ['LangChain', 'Hugging Face'] },
    ],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure & Workers',
    description: 'Containerized runtimes, asynchronous task queues, and reproducible environments.',
    accent: 'cyan',
    items: [
      { name: 'Linux', role: 'Production server administration & networking', connections: ['Docker', 'Asterisk'] },
      { name: 'Docker', role: 'Portable service packaging & multi-container stacks', connections: ['Linux', 'FastAPI', 'Redis'] },
      { name: 'Git', role: 'Clean version control & collaborative workflows', connections: ['Angular', 'Python'] },
      { name: 'Celery', role: 'Distributed background audio & document workers', connections: ['Python', 'Redis', 'Faster-Whisper'] },
    ],
  },
];
