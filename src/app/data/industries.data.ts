import { Industry, ProcessStage, EngagementModel } from '../core/models/portfolio.models';

/**
 * Industries & potential business applications (explicitly framed as capabilities,
 * without implying completed client engagements in every sector).
 */
export const INDUSTRIES_DATA: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Streamlined patient intake and appointment coordination',
    description:
      'Automate routine appointment enquiries, department routing, and patient follow-ups while keeping staff handoff seamless.',
    applications: [
      'Voice-guided appointment booking & rescheduling',
      'Patient enquiry automation & FAQ triage',
      'Multilingual front-desk call assistance',
    ],
    workflowPreview: ['Patient Call', 'Intent & Dept Match', 'Slot Check', 'Confirmed / Staff Handoff'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    headline: 'Responsive lead qualification and property enquiry routing',
    description:
      'Capture inbound buyer or tenant interest immediately, qualify budget and location preferences, and schedule viewings automatically.',
    applications: [
      '24/7 inbound lead qualification over chat and voice',
      'Automated property-detail lookup via RAG',
      'Scheduled follow-ups & CRM sync',
    ],
    workflowPreview: ['Property Enquiry', 'Budget & Area Qualification', 'RAG Listing Match', 'Viewing Booked'],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    headline: 'Conversational order support and catalog assistance',
    description:
      'Connect storefronts and order APIs to intelligent assistants that answer product questions and resolve routine status requests.',
    applications: [
      'Order status & return policy assistants',
      'Catalog-aware product Q&A chatbots',
      'Automated post-purchase follow-ups',
    ],
    workflowPreview: ['Customer Question', 'Catalog / Order API', 'Grounded Answer', 'Ticket Escalation'],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    headline: 'Structured document workflows and policy-grounded support',
    description:
      'Build secure full-stack portals, audit-friendly APIs, and retrieval assistants grounded strictly in approved policy documentation.',
    applications: [
      'Policy & compliance knowledge assistants',
      'Role-based operational dashboards',
      'Document parsing & verification pipelines',
    ],
    workflowPreview: ['Policy Query', 'Scoped Vector Search', 'Cited Answer', 'Audit Log Stored'],
  },
  {
    id: 'contact-centres',
    name: 'Contact Centres',
    headline: 'Voice automation, diarized transcription & QA insights',
    description:
      'Combine Asterisk/SIP voice agents with automated call transcription and quality scoring across high-volume call workflows.',
    applications: [
      'Inbound / outbound AI voice handling',
      'Speaker-separated call transcription',
      'Automated QA scorecards & PDF reporting',
    ],
    workflowPreview: ['Call Recording / Live SIP', 'Diarized STT', 'QA Rubric Scoring', 'Insights Dashboard'],
  },
  {
    id: 'ai-agencies',
    name: 'AI Automation Agencies',
    headline: 'Reliable engineering bandwidth for custom client builds',
    description:
      'Partner on white-label voice agents, custom RAG backends, and polished frontend portals that go beyond no-code prototypes.',
    applications: [
      'White-label full-stack & AI engineering',
      'Custom FastAPI / LangGraph agent backends',
      'Production telephony & Asterisk integration',
    ],
    workflowPreview: ['Agency Brief', 'Architecture & Build', 'White-Label Delivery', 'Handover Docs'],
  },
  {
    id: 'software-agencies',
    name: 'Software Agencies',
    headline: 'Dedicated full-stack & AI integration specialist support',
    description:
      'Extend your delivery team with an engineer fluent in Angular, Node.js, Python, databases, and applied generative AI.',
    applications: [
      'Feature & module ownership in Angular / Node.js',
      'Adding AI capabilities to existing client apps',
      'API architecture & performance refactoring',
    ],
    workflowPreview: ['Spec Alignment', 'Sprint Execution', 'Code Review & Tests', 'Production Release'],
  },
  {
    id: 'saas-startups',
    name: 'SaaS Startups',
    headline: 'Zero-to-one MVP engineering and AI product differentiation',
    description:
      'Take your product from concept and architecture to a clean, maintainable SaaS application ready for real users.',
    applications: [
      'End-to-end SaaS MVP development',
      'Multi-tenant APIs & RBAC dashboards',
      'Embedded AI workflows & voice features',
    ],
    workflowPreview: ['Product Scope', 'System Design', 'Iterative Build', 'Launch Ready'],
  },
  {
    id: 'recruitment',
    name: 'Recruitment',
    headline: 'Automated candidate screening and interview scheduling',
    description:
      'Reduce coordinator bottlenecks with structured intake conversations, resume parsing, and automated scheduling flows.',
    applications: [
      'Initial screening call / chat workflows',
      'Candidate FAQ & role-detail assistants',
      'Structured summary generation for recruiters',
    ],
    workflowPreview: ['Candidate Outreach', 'Screening Questions', 'Summary Extracted', 'Recruiter Review'],
  },
  {
    id: 'education',
    name: 'Education',
    headline: 'Course-grounded study assistants and admissions support',
    description:
      'Help institutions and ed-tech platforms answer admissions enquiries and organize curriculum materials into interactive assistants.',
    applications: [
      'Admissions & syllabus RAG assistants',
      'Student enquiry voice & chat automation',
      'Administrative portals & reporting',
    ],
    workflowPreview: ['Student Query', 'Curriculum Index', 'Guided Explanation', 'Advisor Handoff'],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understand the business problem, requirements and desired outcomes.',
    deliverable: 'Clear scope & success criteria',
  },
  {
    step: '02',
    title: 'Architecture',
    description: 'Design the technical solution, integrations and development plan.',
    deliverable: 'System blueprint & data flow',
  },
  {
    step: '03',
    title: 'Prototype',
    description: 'Build an initial working version to validate requirements.',
    deliverable: 'Interactive milestone build',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Implement the complete application and required integrations.',
    deliverable: 'Full-stack & AI codebase',
  },
  {
    step: '05',
    title: 'Testing',
    description: 'Validate functionality, performance and user experience.',
    deliverable: 'Verified build & edge-case checks',
  },
  {
    step: '06',
    title: 'Delivery',
    description: 'Deploy the solution, provide documentation and complete the agreed handover.',
    deliverable: 'Deployment & technical docs',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'fixed-price',
    title: 'Fixed-Price Projects',
    tag: 'Defined Scope',
    description:
      'Milestone-driven delivery for clearly specified web applications, AI integrations, or automation modules.',
    idealFor: 'Well-defined builds with clear deliverables',
  },
  {
    id: 'hourly',
    title: 'Hourly Development',
    tag: 'Flexible Effort',
    description:
      'Pay-as-you-go engineering support for technical consulting, debugging, feature extensions, or architecture reviews.',
    idealFor: 'Targeted improvements & advisory support',
  },
  {
    id: 'white-label',
    title: 'White-Label Agency Partnerships',
    tag: 'Agency Support',
    description:
      'Seamless behind-the-scenes engineering for AI automation and software agencies delivering client solutions.',
    idealFor: 'Agencies scaling specialized AI & full-stack capacity',
  },
  {
    id: 'retainer',
    title: 'Monthly Development Retainers',
    tag: 'Ongoing Velocity',
    description:
      'Dedicated monthly engineering allocation for continuous product iteration, maintenance, and new AI workflows.',
    idealFor: 'Growing products needing consistent momentum',
  },
  {
    id: 'mvp-product',
    title: 'MVP & Product Development',
    tag: 'Zero to Launch',
    description:
      'Complete lifecycle execution from system architecture and UI/UX implementation to deployment.',
    idealFor: 'Founders & startups launching new platforms',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration Projects',
    tag: 'Applied Intelligence',
    description:
      'Embed voice agents, RAG chatbots, speech transcription, or workflow automation into your existing software stack.',
    idealFor: 'Businesses upgrading existing systems with AI',
  },
];
