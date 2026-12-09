import {
  EngagementModel,
  Industry,
  ProcessStage,
  TestimonialItem,
} from '../core/models/portfolio.models';

/**
 * Industries & business applications (Section 17).
 * Explicitly distinguishes sectors with demonstrated project implementations
 * from proposed architectural use cases.
 */
export const INDUSTRIES_DATA: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    evidenceLevel: 'Demonstrated Project Work',
    headline: 'Hospital management workflows and spoken appointment coordination',
    description:
      'Engineered multi-role hospital administration platforms alongside prototype conversational appointment booking assistants with clean clinical escalation paths.',
    applications: [
      'Appointment automation & schedule availability matching',
      'Multi-role hospital & patient management portals',
      'Doctor roster, department & reception desk workflows',
      'AI-powered front-desk enquiry assistance (demonstration flow)',
    ],
    workflowPreview: ['Patient Call / Portal', 'Dept & Slot Match', 'Booking / EMR Record', 'Staff Handoff'],
  },
  {
    id: 'contact-centres',
    name: 'Contact Centers',
    evidenceLevel: 'Demonstrated Project Work',
    headline: 'Conversational telephony, diarized transcription & automated QA',
    description:
      'Combine programmable Asterisk SIP voice agents with asynchronous Hindi/English speech transcription and structured quality audit scorecards.',
    applications: [
      'AI voice agents for inbound & outbound routing',
      'Speaker-separated call transcription (EN / HI)',
      'Automated QA rubric scoring & PDF reporting',
      'Tier-1 customer support automation with warm handoff',
    ],
    workflowPreview: ['Live SIP / Audio', 'VAD & Diarized STT', 'AI Agent / QA Rubric', 'Audit Insights'],
  },
  {
    id: 'saas-startups',
    name: 'SaaS & Startups',
    evidenceLevel: 'Potential Use-Case Blueprint',
    headline: 'Zero-to-one product engineering and practical AI differentiation',
    description:
      'Architect multi-role web applications, clean API foundations, and embedded RAG or conversational capabilities designed to scale beyond an initial prototype.',
    applications: [
      'Structured MVP & product architecture',
      'Multi-role Angular + FastAPI / Node.js portals',
      'Embedded AI workflows & tool-calling integrations',
      'Scalable backend & async job queue design',
    ],
    workflowPreview: ['Product Architecture', 'Typed API & RBAC', 'AI Feature Layer', 'Production Release'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Businesses',
    evidenceLevel: 'Demonstrated Project Work',
    headline: 'Governed internal portals, quality audits & private knowledge assistants',
    description:
      'Replace fragmented spreadsheets and internal knowledge bottlenecks with auditable operational software, role permissions, and grounded RAG assistants.',
    applications: [
      'Workflow automation & configurable audit forms',
      'Internal knowledge assistants (cloud or local Ollama)',
      'Multi-location administrative dashboards',
      'Automated PDF reporting & record-locking flows',
    ],
    workflowPreview: ['Internal Data / Docs', 'RBAC & Vector Index', 'Audited Workflow', 'PDF / Dashboard'],
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    evidenceLevel: 'Potential Use-Case Blueprint',
    headline: 'Intelligent document retrieval and client workflow portals',
    description:
      'Help advisory, legal-ops, and agency teams extract answers from large document libraries and automate client intake or operational reporting.',
    applications: [
      'Document parsing & semantic search pipelines',
      'Grounded knowledge retrieval with source snippets',
      'AI-assisted intake & qualification workflows',
      'Custom client dashboards & reporting portals',
    ],
    workflowPreview: ['Client Documents', 'Parsing & Chunking', 'Semantic Retrieval', 'Verified Brief'],
  },
];

/**
 * Six-stage engineering and delivery methodology (Section 18).
 */
export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'Understand the business requirements, existing systems, constraints and expected outcomes.',
    deliverable: 'Aligned scope & technical goals',
  },
  {
    step: '02',
    title: 'Architecture',
    description:
      'Design the application architecture, database structure, APIs, integrations and technical approach.',
    deliverable: 'System blueprint & data model',
  },
  {
    step: '03',
    title: 'Development',
    description:
      'Implement the solution using modular, maintainable and scalable engineering practices.',
    deliverable: 'Modular full-stack & AI codebase',
  },
  {
    step: '04',
    title: 'Validation',
    description:
      'Perform functional testing, integration testing, performance checks and user acceptance validation.',
    deliverable: 'Verified integration & test suite',
  },
  {
    step: '05',
    title: 'Deployment',
    description:
      'Prepare the application for deployment, configure environments and establish operational requirements.',
    deliverable: 'Configured runtime & handover',
  },
  {
    step: '06',
    title: 'Optimization',
    description:
      'Improve reliability, performance, maintainability and user experience based on feedback.',
    deliverable: 'Hardened reliability & tuning',
  },
];

/**
 * Collaboration & engagement formats (Section 19).
 * Uses executive collaboration positioning without public pricing/rate cards or freelance positioning.
 */
export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'project-collaboration',
    title: 'Project-Based Collaboration',
    tag: 'Scoped Initiative',
    description:
      'End-to-end architecture, implementation, and delivery of well-defined AI platforms, custom applications, or automation modules.',
    idealFor: 'Targeted software initiatives with clear deliverables',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    tag: 'Zero-to-One Build',
    description:
      'Partnering from early technical specification through core full-stack application build, AI integration, and launch readiness.',
    idealFor: 'Startups & technology leaders launching new software products',
  },
  {
    id: 'dedicated-engineering',
    title: 'Dedicated Engineering Support',
    tag: 'Embedded Capacity',
    description:
      'Consistent engineering ownership alongside your internal product or agency team across frontend, backend, and AI modules.',
    idealFor: 'Agencies & engineering teams scaling specialized capacity',
  },
  {
    id: 'ai-solution-development',
    title: 'AI Solution Development',
    tag: 'Voice & RAG Systems',
    description:
      'Designing and integrating custom RAG pipelines, conversational voice agents, and speech processing workflows into existing systems.',
    idealFor: 'Organizations adding practical applied AI to operations',
  },
  {
    id: 'technical-consulting',
    title: 'Technical Consulting',
    tag: 'Architecture & Advisory',
    description:
      'Architectural reviews, technology selection, latency troubleshooting, and modernization roadmaps for complex software platforms.',
    idealFor: 'CTOs & technical decision-makers evaluating system trade-offs',
  },
  {
    id: 'technology-partnerships',
    title: 'Long-Term Technology Partnerships',
    tag: 'Ongoing Evolution',
    description:
      'Continuous architectural iteration, new AI capabilities, and system hardening as product adoption and scale grow.',
    idealFor: 'Growing software platforms seeking long-term continuity',
  },
];

/**
 * Configurable testimonials store.
 * Remains empty by default — testimonial UI renders ONLY when genuine approved quotes are added.
 */
export const TESTIMONIALS_DATA: TestimonialItem[] = [];
