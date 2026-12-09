import { Project } from '../core/models/portfolio.models';

/**
 * Centralized portfolio case studies (8 systems & engineering showcases).
 * Real screenshots, GitHub links, live URLs, and video URLs appear automatically when configured.
 * Missing optional assets trigger cleanly labeled illustrative previews without broken links.
 */
export const PROJECTS_DATA: Project[] = [
  {
    id: 'ai-conversational-platform',
    slug: 'ai-conversational-automation-platform',
    title: 'AI Conversational Automation Platform',
    category: 'Conversational AI / SaaS / Automation',
    filterCategories: ['Generative AI', 'Voice AI', 'Automation', 'Full-Stack'],
    industry: 'SaaS / Multi-Channel Support',
    projectType: 'Flagship Product Architecture',
    flagship: true,
    featuredTier: 'flagship',
    status: 'Architecture & Interactive Platform Showcase',
    confidentiality: 'Portfolio Showcase • Illustrative Preview',
    personalContribution:
      'Designed the unified product architecture spanning Angular management console, FastAPI orchestration, WebSocket streaming, Asterisk telephony integration, and multi-LLM agent routing.',
    overview:
      'A unified conversational automation platform combining knowledge-grounded AI chatbots, real-time voice agents, configurable agent personas, and automated business workflows within a single operational workspace.',
    businessProblem:
      'Organizations manage repetitive customer enquiries across disconnected chat widgets and telephone lines, losing context and duplicating manual support effort.',
    solution:
      'A centralized platform enabling teams to configure conversational AI agents powered by uploaded knowledge bases, real-time speech pipelines, tool calling, and warm handoff to human specialists.',
    capabilities: [
      'AI agent configuration & system prompts',
      'Knowledge base & document management',
      'Inbound & outbound voice workflows',
      'Real-time speech recognition & synthesis',
      'Multilingual customer interactions',
      'Live human agent escalation & transfer',
      'Conversation history & call transcripts',
      'Multi-provider LLM & tool routing',
    ],
    techStack: ['Python', 'FastAPI', 'Angular', 'TypeScript', 'WebSockets', 'Asterisk', 'OpenAI API', 'Groq API', 'Deepgram', 'Sarvam AI'],
    architectureFlow: [
      'User',
      'Chat / Voice Interface',
      'Conversation Orchestrator',
      'RAG / LLM / Tools',
      'Response Generation',
      'User',
    ],
    architectureSummary: [
      {
        label: 'Channel Ingress',
        detail: 'WebSocket chat streams and Asterisk SIP voice trunks normalize caller events into a shared session layer.',
      },
      {
        label: 'Knowledge & Tools',
        detail: 'Queries uploaded business documents via vector retrieval and executes schema-validated API tools.',
      },
      {
        label: 'Agent Orchestrator',
        detail: 'FastAPI coordinates prompts, conversation state, turn recovery, and LLM routing across providers.',
      },
      {
        label: 'Delivery & Handoff',
        detail: 'Streams grounded chat or neural voice replies back to users with full transcript transfer to human agents.',
      },
    ],
    technicalChallenges: [
      'Unifying stateful session memory across asynchronous text chat and continuous real-time voice streams.',
      'Designing deterministic tool-calling guardrails so external business actions execute only on validated parameters.',
      'Preserving complete transcript and context state during warm human operator handoff.',
    ],
    engineeringDecisions: [
      'Decoupled telephony audio transport from LLM inference behind an async WebSocket/AudioSocket gateway.',
      'Structured agent configuration as declarative templates rather than hardcoded prompt branches.',
      'Abstracted model providers (OpenAI / Groq) behind a uniform interface for latency vs. reasoning flexibility.',
    ],
    businessBenefits: [
      'Consolidates chat and telephone automation rules into one maintainable operational workspace.',
      'Grounds responses in verified organizational documents rather than unconstrained generic generation.',
      'Maintains transparent transcripts and clear human escalation paths for complex requests.',
    ],
    relatedServiceIds: ['ai-voice-agents', 'rag-enterprise-knowledge', 'saas-product-engineering'],
    relatedProjectSlugs: ['real-time-ai-voice-agent', 'enterprise-rag-knowledge-assistant'],
    visualVariant: 'conversational-platform',
    previewBadge: 'Illustrative Preview • Simulated Data',
  },
  {
    id: 'voice-ai',
    slug: 'real-time-ai-voice-agent',
    title: 'Real-Time AI Voice Agent',
    category: 'Voice AI / Telephony / Real-Time Systems',
    filterCategories: ['Voice AI', 'Automation'],
    industry: 'Telecommunications & Customer Operations',
    projectType: 'Real-Time Telephony & Speech Pipeline',
    featuredTier: 'secondary',
    status: 'System Architecture & Simulated Pipeline',
    confidentiality: 'Architecture Demonstration • Simulated Audio Waveform',
    personalContribution:
      'Engineered Asterisk ARI/AudioSocket bidirectional PCM audio bridging, WebRTC VAD turn detection, streaming STT/TTS chaining, and programmatic call transfer handling.',
    overview:
      'A low-latency conversational telephone agent integrating programmable Asterisk PBX infrastructure with real-time speech recognition, language model reasoning, and neural voice synthesis.',
    businessProblem:
      'Standard IVR phone trees frustrate callers with rigid keypad menus and lack natural spoken understanding for dynamic scheduling or enquiry resolution.',
    solution:
      'A full-duplex voice processing pipeline bridging live SIP phone calls directly to AI orchestration with voice activity detection, barge-in recovery, and seamless human transfer.',
    capabilities: [
      'Asterisk PBX & SIP trunk integration',
      'AudioSocket / ARI bidirectional audio streaming',
      'WebRTC Voice Activity Detection (VAD)',
      'Streaming Speech-to-Text transcription',
      'Low-latency LLM turn orchestration',
      'Streaming Text-to-Speech playback',
      'Programmatic call transfer & human handoff',
    ],
    techStack: ['Asterisk', 'AMI / ARI', 'AudioSocket', 'Python', 'FastAPI', 'WebSockets', 'Deepgram', 'Sarvam AI', 'Groq API'],
    architectureFlow: [
      'Phone Call',
      'Asterisk',
      'Audio Streaming',
      'VAD / STT',
      'AI Orchestration',
      'TTS',
      'Caller',
    ],
    architectureSummary: [
      {
        label: 'Asterisk & SIP',
        detail: 'Handles carrier SIP trunks, ARI/AMI session control, and live audio routing.',
      },
      {
        label: 'PCM Streaming Gateway',
        detail: 'AudioSocket streams continuous 16kHz PCM frames between telephony channels and Python.',
      },
      {
        label: 'VAD & Recognition',
        detail: 'Detects active speech boundaries and transcribes utterances live via Deepgram or Sarvam AI.',
      },
      {
        label: 'LLM + TTS Egress',
        detail: 'Generates concise spoken replies and streams synthesized voice frames or initiates call transfer.',
      },
    ],
    technicalChallenges: [
      'Minimizing cumulative turn-taking latency across separate STT, LLM inference, and TTS synthesis stages.',
      'Interrupting active AI TTS playback cleanly when the caller begins speaking mid-sentence.',
      'Preventing echo feedback loops over bidirectional telephony PCM frames.',
    ],
    engineeringDecisions: [
      'Selected raw AudioSocket PCM streaming instead of batch recording webhooks to enable real-time turn detection.',
      'Isolated call signaling (ARI/AMI) from conversational state so telephony handoffs stay crash-resilient.',
      'Enforced concise spoken prompt constraints tailored for telephone comprehension rather than long prose.',
    ],
    businessBenefits: [
      'Replaces static keypad menus with natural conversational phone self-service.',
      'Supports multilingual customer interactions across English and Indian languages.',
      'Preserves immediate fallback to human specialists when nuance or empathy is required.',
    ],
    relatedServiceIds: ['ai-voice-agents', 'backend-engineering-automation'],
    relatedProjectSlugs: ['ai-conversational-automation-platform', 'healthcare-ai-appointment-assistant'],
    visualVariant: 'voice-ai',
    previewBadge: 'Interactive Simulation • Simulated Waveform',
  },
  {
    id: 'rag-assistant',
    slug: 'enterprise-rag-knowledge-assistant',
    title: 'Enterprise RAG Knowledge Assistant',
    category: 'Generative AI / Knowledge Management',
    filterCategories: ['Generative AI', 'Automation'],
    industry: 'Internal Operations & Knowledge Teams',
    projectType: 'RAG & Agentic Workflow System',
    featuredTier: 'secondary',
    status: 'Architecture & Implementation Showcase',
    confidentiality: 'Portfolio Showcase • Sample Document Index',
    personalContribution:
      'Built the document parsing and overlap chunking pipeline, FAISS semantic index, stateful LangGraph agent flow, and flexible cloud/local LLM runtime wrapper.',
    overview:
      'A document-grounded AI assistant that indexes internal manuals, SOPs, and guides into semantic vectors to synthesize accurate, context-aware answers across cloud or self-hosted models.',
    businessProblem:
      'Teams waste hours searching through lengthy PDFs and policy manuals, while ungrounded LLMs fabricate plausible-sounding answers.',
    solution:
      'A Retrieval-Augmented Generation pipeline powered by LangChain, LangGraph, FAISS vector similarity search, and configurable OpenAI, Groq, or private Ollama runtimes.',
    capabilities: [
      'Multi-format document ingestion',
      'Metadata-aware text chunking',
      'Dense embedding generation',
      'FAISS vector similarity retrieval',
      'LangGraph agent state & tool routing',
      'Multi-turn contextual conversation memory',
      'Switchable Groq, OpenAI & local Ollama runtimes',
    ],
    techStack: ['Python', 'LangChain', 'LangGraph', 'FAISS', 'Ollama', 'Groq API', 'OpenAI API', 'FastAPI'],
    architectureFlow: [
      'Documents',
      'Parsing',
      'Chunking',
      'Embeddings',
      'Vector Store',
      'Retrieval',
      'LLM',
      'Response',
    ],
    architectureSummary: [
      {
        label: 'Ingestion & Parsing',
        detail: 'Extracts normalized text and structural headings while preserving document metadata.',
      },
      {
        label: 'Chunking & Embedding',
        detail: 'Segments documents into overlapping semantic windows encoded into FAISS indexes.',
      },
      {
        label: 'LangGraph Retrieval',
        detail: 'Evaluates query intent, fetches top supporting context passages, and routes optional tools.',
      },
      {
        label: 'Grounded Synthesis',
        detail: 'Produces clear answers constrained strictly to retrieved passages via cloud or local Ollama models.',
      },
    ],
    technicalChallenges: [
      'Preserving table structures and section context across chunk boundaries without cutting mid-policy.',
      'Handling privacy-sensitive deployments by supporting fully offline Ollama inference.',
      'Avoiding unsupported responses when retrieved passages fall below relevance thresholds.',
    ],
    engineeringDecisions: [
      'Adopted LangGraph state machines over rigid single chains to enable query rewriting and tool fallback.',
      'Provided runtime provider selection (Ollama vs Groq vs OpenAI) via unified model configuration.',
      'Included source chunk context inspection for transparent verification by human reviewers.',
    ],
    businessBenefits: [
      'Turns static knowledge repositories into conversational self-service search.',
      'Supports strict privacy requirements via local open-weights models.',
      'Reduces onboarding and support lookup friction across teams.',
    ],
    relatedServiceIds: ['rag-enterprise-knowledge', 'ai-conversational-automation-platform' as never],
    relatedProjectSlugs: ['ai-conversational-automation-platform', 'business-management-quality-monitoring-app'],
    visualVariant: 'rag-pipeline',
    previewBadge: 'Illustrative Preview • Simulated Knowledge Base',
  },
  {
    id: 'hospital-management',
    slug: 'hospital-healthcare-management-system',
    title: 'Hospital & Healthcare Management System',
    category: 'Enterprise Software / Healthcare',
    filterCategories: ['Enterprise Software', 'Full-Stack', 'Healthcare'],
    industry: 'Healthcare Administration',
    projectType: 'Enterprise Multi-Role Platform',
    featuredTier: 'secondary',
    status: 'Enterprise Architecture Case Study',
    confidentiality: 'Architecture Case Study • Confidential Client Details Withheld',
    personalContribution:
      'Engineered multi-role administrative dashboards, JWT access flows, multi-location hospital & department hierarchies, weekly doctor scheduling, procurement modules, and granular role-menu permission controls.',
    overview:
      'A comprehensive healthcare operations application built to streamline hospital administration, multi-location department management, doctor scheduling, patient records, reception desk workflows, and procurement.',
    businessProblem:
      'Multi-department hospitals struggle with siloed Excel schedules, inconsistent receptionist booking records, manual procurement approvals, and coarse user permissions.',
    solution:
      'A structured multi-role enterprise platform unifying administrators, doctors, and reception staff with JWT security, granular menu permissions, live appointment calendars, and centralized patient histories.',
    capabilities: [
      'Multi-role dashboards (Admin, Doctor, Receptionist)',
      'JWT authentication & session controls',
      'Multi-location & department hierarchy',
      'Weekly doctor availability & roster management',
      'Appointment calendar & queue workflows',
      'Centralized patient visit history',
      'Procurement & inventory request workflows',
      'Dynamic role, menu & permission management',
    ],
    techStack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PHP', 'CodeIgniter', 'MySQL', 'PostgreSQL', 'Bootstrap'],
    architectureFlow: [
      'Role Portals',
      'JWT & Permission Guard',
      'Scheduling & OPD Services',
      'Procurement Engine',
      'Relational DB',
    ],
    architectureSummary: [
      {
        label: 'Access & Governance',
        detail: 'JWT authentication paired with database-driven role, menu, and action permissions per facility.',
      },
      {
        label: 'Facility & Doctor Roster',
        detail: 'Models multi-location branches, clinical departments, and weekly recurring doctor availability slots.',
      },
      {
        label: 'Reception & Patient Flow',
        detail: 'Interactive appointment calendars, receptionist booking desk, and longitudinal patient history views.',
      },
      {
        label: 'Procurement Operations',
        detail: 'Structured departmental requisition and approval workflows connected to normalized relational storage.',
      },
    ],
    technicalChallenges: [
      'Designing collision-free weekly doctor availability across varying shift durations and multi-branch clinics.',
      'Enforcing fine-grained permission rules dynamically across both backend endpoints and Angular navigation menus.',
      'Maintaining fast search and calendar responsiveness across growing patient and appointment datasets.',
    ],
    engineeringDecisions: [
      'Separated location/department configuration from weekly roster exceptions to keep scheduling maintainable.',
      'Built dynamic sidebar menu rendering driven by server-verified role permission matrices.',
      'Normalized patient encounter logs with indexed lookups for rapid receptionist triage.',
    ],
    businessBenefits: [
      'Unifies clinical scheduling, reception bookings, and hospital procurement inside one auditable portal.',
      'Prevents unauthorized cross-department data exposure via strict role & menu permissions.',
      'Eliminates double-booking conflicts across weekly physician rosters.',
    ],
    relatedServiceIds: ['full-stack-development', 'saas-product-engineering'],
    relatedProjectSlugs: ['healthcare-ai-appointment-assistant', 'business-management-quality-monitoring-app'],
    visualVariant: 'hospital-management',
    previewBadge: 'Illustrative Preview • Simulated Clinic Schema',
  },
  {
    id: 'healthcare-assistant',
    slug: 'healthcare-ai-appointment-assistant',
    title: 'Healthcare Appointment Assistant',
    category: 'Healthcare / Conversational AI',
    filterCategories: ['Healthcare', 'Voice AI', 'Automation'],
    industry: 'Healthcare Front-Desk Automation',
    projectType: 'Demonstrated Prototype Architecture',
    featuredTier: 'catalog',
    status: 'Demonstration & Concept Architecture (Fictional Clinic Data)',
    confidentiality: 'Concept Demonstration • Not Affiliated With Any Specific Hospital',
    personalContribution:
      'Architected the spoken intake flow, department/doctor slot matching prompts, confirmation readback UX, and warm reception-desk transfer behavior.',
    overview:
      'A specialized voice-first appointment coordination assistant demonstrating how spoken AI can gather patient details, check doctor preferences and available slots, and escalate smoothly to clinic staff.',
    businessProblem:
      'High inbound reception call volume leaves patients waiting on hold for simple appointment scheduling and slot confirmation enquiries.',
    solution:
      'A guided multilingual voice assistant prototype capturing patient intake details, verifying department and doctor slot availability, and escalating complex cases to live staff.',
    capabilities: [
      'Spoken patient information collection',
      'Department selection & intent routing',
      'Doctor preference handling',
      'Interactive appointment slot confirmation',
      'Simulated booking confirmation summaries',
      'Direct warm transfer to front-desk staff',
    ],
    techStack: ['Python', 'FastAPI', 'Asterisk', 'Deepgram', 'Sarvam AI', 'OpenAI API', 'Angular'],
    architectureFlow: [
      'Patient Call',
      'Multilingual STT',
      'Intake Extraction',
      'Slot Validation',
      'Confirmation / Staff Transfer',
    ],
    architectureSummary: [
      {
        label: 'Patient Intake Speech',
        detail: 'Captures caller name, callback preference, and requested clinical department via streaming STT.',
      },
      {
        label: 'Slot Extraction Tools',
        detail: 'Structured function calling validates doctor preference and open schedule windows against mock/API slots.',
      },
      {
        label: 'Spoken Verification',
        detail: 'Confirms booked date, time, and department aloud before committing the demonstration slot.',
      },
      {
        label: 'Clinical Boundary Guardrail',
        detail: 'Never dispenses medical advice; transfers immediately to human hospital reception on clinical questions.',
      },
    ],
    technicalChallenges: [
      'Preventing rushed turn timeouts while elderly or accented callers spell names and dates.',
      'Maintaining strict safety boundaries so clinical or emergency symptoms route directly to human staff.',
      'Keeping demonstration workflows cleanly decoupled from regulated production hospital EHR systems.',
    ],
    engineeringDecisions: [
      'Designed clear confirmation readbacks prior to finalizing any mock booking state.',
      'Enforced single-step human staff escape phrases throughout the entire dialog graph.',
      'Separated demonstration slot adapters so real clinic scheduling APIs can plug in cleanly when integrated.',
    ],
    businessBenefits: [
      'Demonstrates 24/7 front-desk intake triage without trapping callers in rigid phone menus.',
      'Captures clean structured patient booking metadata prior to receptionist engagement.',
      'Illustrates practical Voice AI integration alongside hospital administration portals.',
    ],
    relatedServiceIds: ['ai-voice-agents', 'full-stack-development'],
    relatedProjectSlugs: ['hospital-healthcare-management-system', 'real-time-ai-voice-agent'],
    visualVariant: 'healthcare-voice',
    previewBadge: 'Demonstration Concept • Fictional Clinic Data',
  },
  {
    id: 'call-quality-monitoring',
    slug: 'ai-call-transcription-quality-monitoring',
    title: 'AI Call Transcription & Quality Monitoring',
    category: 'Speech AI / Enterprise Analytics',
    filterCategories: ['Voice AI', 'Enterprise Software', 'Automation'],
    industry: 'Contact Centers & QA Teams',
    projectType: 'Speech Pipeline & QA Analytics App',
    featuredTier: 'catalog',
    status: 'Full-Stack & Speech AI Architecture Showcase',
    confidentiality: 'Portfolio Showcase • Illustrative QA Metrics',
    personalContribution:
      'Built asynchronous Celery/Redis audio task workers, bilingual Hindi/English diarized transcription pipelines, AI QA rubric evaluation, and Angular/PDF reporting dashboards.',
    overview:
      'An automated call intelligence platform processing recorded audio through speaker diarization, bilingual speech recognition, AI rubric scoring, and exportable audit reports.',
    businessProblem:
      'Contact centers can manually audit only a tiny fraction of support calls, missing bilingual compliance gaps and coaching opportunities.',
    solution:
      'An event-driven transcription and analytics system combining Faster-Whisper, Deepgram, Groq inference, Celery background queues, and Angular review dashboards.',
    capabilities: [
      'Recorded call ingestion & processing',
      'Speaker diarization (Agent vs. Caller)',
      'Hindi & English mixed speech transcription',
      'Asynchronous Celery + Redis background workers',
      'AI-powered rubric scoring & insight extraction',
      'Audit workflow & review dashboards',
      'Formatted PDF quality report generation',
    ],
    techStack: ['Python', 'FastAPI', 'Celery', 'Redis', 'Deepgram', 'Faster-Whisper', 'Groq API', 'Angular', 'Node.js', 'MySQL'],
    architectureFlow: [
      'Call Audio',
      'Redis / Celery Queue',
      'Diarized STT',
      'AI QA Evaluation',
      'Audit UI & PDF Report',
    ],
    architectureSummary: [
      {
        label: 'Async Worker Queue',
        detail: 'Dispatches long recordings to distributed Celery workers via Redis so API requests remain instant.',
      },
      {
        label: 'Bilingual Diarization',
        detail: 'Pairs Faster-Whisper and Deepgram to separate speakers cleanly in Hindi, English, and Hinglish calls.',
      },
      {
        label: 'Automated QA Rubric',
        detail: 'Evaluates greeting, issue comprehension, script compliance, and resolution quality via Groq.',
      },
      {
        label: 'Audit & PDF Reporting',
        detail: 'Renders synchronized turn-by-turn transcripts in Angular with exportable PDF scorecards.',
      },
    ],
    technicalChallenges: [
      'Keeping worker pipelines resilient across variable recording lengths, noisy call channels, and mixed languages.',
      'Aligning speaker diarization segments cleanly with clickable timeline playback in Angular.',
      'Decoupling long-running transcription from HTTP timeouts using reliable job status polling/sockets.',
    ],
    engineeringDecisions: [
      'Used Celery + Redis to scale audio processing horizontally independent of API and Angular UI nodes.',
      'Selected Faster-Whisper / Deepgram options depending on batch privacy vs speed preferences.',
      'Built structured JSON rubric outputs alongside human auditor overrides before final PDF export.',
    ],
    businessBenefits: [
      'Enables consistent quality monitoring across high volumes of recorded calls.',
      'Turns raw audio archives into searchable transcripts and actionable coaching summaries.',
      'Standardizes quality evaluation reporting with one-click PDF exports.',
    ],
    relatedServiceIds: ['ai-voice-agents', 'backend-engineering-automation'],
    relatedProjectSlugs: ['business-management-quality-monitoring-app', 'real-time-ai-voice-agent'],
    visualVariant: 'call-analytics',
    previewBadge: 'Illustrative Preview • Simulated Transcripts',
  },
  {
    id: 'green-network',
    slug: 'green-network-website',
    title: 'Green Network Website',
    category: 'Corporate Website / Web Development',
    filterCategories: ['Web Development', 'Full-Stack'],
    industry: 'Corporate & Digital Brand Presence',
    projectType: 'Live Corporate Web Application',
    featuredTier: 'catalog',
    status: 'Live Public Website',
    confidentiality: 'Public Website • Live URL Verified',
    personalContribution:
      'Engineered responsive frontend presentation, clean product categorization layout, interactive inquiry paths, and cross-device CSS compatibility.',
    overview:
      'A responsive corporate website and product showcase engineered for clean product discovery, professional brand credibility, and reliable multi-device navigation.',
    businessProblem:
      'Presenting technical product offerings clearly across mobile and desktop visitors requires intentional hierarchy and fast, uncluttered browsing.',
    solution:
      'A clean, responsive corporate digital presence structuring product categories, business positioning, and direct contact paths into an approachable web interface.',
    capabilities: [
      'Responsive multi-device frontend layout',
      'Structured corporate product showcase',
      'Accessible navigation & content hierarchy',
      'Cross-browser styling & responsive typography',
      'Performance-minded static delivery',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive UI'],
    architectureFlow: [
      'Visitor',
      'Responsive Showcase UI',
      'Product Catalog Views',
      'Direct Enquiry Flow',
    ],
    architectureSummary: [
      {
        label: 'Brand & Hero Hierarchy',
        detail: 'Clear visual communication establishing corporate identity and core offerings immediately.',
      },
      {
        label: 'Product Showcase Views',
        detail: 'Modular catalog sections built for fast scanning across mobile phones and desktop monitors.',
      },
      {
        label: 'Responsive Grid System',
        detail: 'Fluid breakpoints and optimized media layouts preventing overflow across viewport widths.',
      },
    ],
    technicalChallenges: [
      'Balancing rich corporate product imagery with responsive fast-loading page structure.',
      'Maintaining crisp typographic readability across desktop and small-screen mobile viewports.',
    ],
    engineeringDecisions: [
      'Prioritized semantic markup and predictable navigation over heavy distracting scripts.',
      'Structured sections into scannable corporate product modules tailored for direct client browsing.',
    ],
    businessBenefits: [
      'Delivers a reliable, credible public web presence accessible across devices.',
      'Organizes product capabilities cleanly for prospective business partners.',
    ],
    relatedServiceIds: ['full-stack-development'],
    relatedProjectSlugs: ['business-management-quality-monitoring-app', 'hospital-healthcare-management-system'],
    visualVariant: 'green-network',
    previewBadge: 'Live Production Website',
    liveDemoUrl: 'https://www.green-network.in/',
  },
  {
    id: 'business-management-app',
    slug: 'business-management-quality-monitoring-app',
    title: 'Business Management & Quality Monitoring Application',
    category: 'Enterprise Software / Full-Stack Engineering',
    filterCategories: ['Enterprise Software', 'Full-Stack'],
    industry: 'Operations & Quality Compliance',
    projectType: 'Database-Driven Enterprise Application',
    featuredTier: 'catalog',
    status: 'Full-Stack Enterprise Case Study',
    confidentiality: 'Architecture Case Study • Confidential Client Data Omitted',
    personalContribution:
      'Designed dynamic audit template builders, multi-criteria scoring logic (Yes/No/Fatal/ZTP), draft/lock submission state machines, automated email notifications, and PDF reporting in Angular + Node.js/MySQL.',
    overview:
      'A relational enterprise audit and operations application enabling configurable quality forms, granular question-level remarks, draft/final submission locking, automated emails, and PDF compliance reports.',
    businessProblem:
      'Teams conducting manual quality audits in spreadsheets face inconsistent scoring rules, accidental post-audit edits, and slow report formatting.',
    solution:
      'A full-stack Angular, Node.js, Express, and MySQL platform enforcing configurable audit rubrics, Fatal/ZTP zero-tolerance rules, immutable record locking upon final submission, and automated PDF/email outputs.',
    capabilities: [
      'Configurable quality audit form builder',
      'Yes / No / Fatal / ZTP scoring rules',
      'Question-level remarks & evaluator notes',
      'Draft & final submission state workflows',
      'Immutable record locking after submission',
      'Automated PDF audit report generation',
      'SMTP / email workflow notifications',
      'Role-based permission & reporting dashboards',
    ],
    techStack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MySQL'],
    architectureFlow: [
      'Auditor UI (Angular)',
      'RBAC & Workflow API (Express)',
      'Scoring & Lock Engine',
      'MySQL Storage + PDF / Email',
    ],
    architectureSummary: [
      {
        label: 'Dynamic Form Engine',
        detail: 'Generates versioned audit questionnaires with configurable section weights and ZTP/Fatal triggers.',
      },
      {
        label: 'Draft & Lock Lifecycle',
        detail: 'Allows auditors to save incomplete drafts while enforcing strict read-only locking after final submission.',
      },
      {
        label: 'Relational Audit Store',
        detail: 'Normalized MySQL tables track responses, question-level remarks, timestamps, and role permissions.',
      },
      {
        label: 'PDF & Email Dispatch',
        detail: 'Generates clean formatted audit summaries and dispatches completion alerts to stakeholders.',
      },
    ],
    technicalChallenges: [
      'Preserving historical audit score accuracy even when template weights or questions evolve over time.',
      'Enforcing transactional state transitions so finalized locked audits cannot be altered via API calls.',
      'Handling fast filtered reporting across multi-criteria scores and large historical audit ledgers.',
    ],
    engineeringDecisions: [
      'Stored form version snapshots per audit record rather than linking live mutable template weights.',
      'Validated state lock checks at the Express API layer in addition to UI disabled controls.',
      'Separated PDF generation cleanly into structured server templates to keep exports uniform.',
    ],
    businessBenefits: [
      'Prevents inconsistent manual audit scoring and post-review tampering via strict final record locking.',
      'Speeds up stakeholder visibility through automatic email summaries and standardized PDF audits.',
      'Consolidates operational compliance workflows inside one governed full-stack portal.',
    ],
    relatedServiceIds: ['full-stack-development', 'backend-engineering-automation'],
    relatedProjectSlugs: ['ai-call-transcription-quality-monitoring', 'hospital-healthcare-management-system'],
    visualVariant: 'business-app',
    previewBadge: 'Illustrative Preview • Simulated Audit Data',
  },
];
