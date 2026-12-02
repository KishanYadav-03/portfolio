import { CommonModule } from '@angular/common';
import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, Cpu, Database, Wrench, BookOpen, Globe, Play } from 'lucide-angular';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

type ArchModeId = 'voice' | 'rag' | 'fullstack';

interface ArchNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  protocols: string[];
}

interface ArchMode {
  id: ArchModeId;
  title: string;
  subtitle: string;
  nodes: ArchNode[];
  agentExtensions?: ArchNode[];
}

const ARCHITECTURE_MODES: ArchMode[] = [
  {
    id: 'voice',
    title: 'AI Voice Agent',
    subtitle: 'Low-latency telephony pipeline with real-time speech streaming and tool execution.',
    nodes: [
      {
        id: 'caller',
        label: 'Customer Call',
        layer: 'Ingress',
        summary: 'Inbound or outbound PSTN / VoIP call initiated by a customer or automated campaign.',
        protocols: ['PSTN', 'VoIP'],
      },
      {
        id: 'asterisk',
        label: 'Asterisk / SIP',
        layer: 'Telephony',
        summary: 'Programmable PBX handles SIP trunk signaling, AMI/ARI call control, and human transfer.',
        protocols: ['SIP', 'ARI', 'AMI'],
      },
      {
        id: 'gateway',
        label: 'Audio Gateway',
        layer: 'Transport',
        summary: 'Streams raw bidirectional PCM frames between Asterisk AudioSocket and Python services.',
        protocols: ['AudioSocket', 'WebSockets'],
      },
      {
        id: 'vad',
        label: 'VAD',
        layer: 'Turn Detection',
        summary: 'Voice Activity Detection isolates speech segments and detects natural user interruptions.',
        protocols: ['WebRTC VAD', 'PCM 16kHz'],
      },
      {
        id: 'stt',
        label: 'Speech-to-Text',
        layer: 'Recognition',
        summary: 'Transcribes live multilingual audio chunks in real time with interim and final hypotheses.',
        protocols: ['Deepgram', 'Sarvam AI', 'Whisper'],
      },
      {
        id: 'llm',
        label: 'LLM / AI Agent',
        layer: 'Reasoning',
        summary: 'Evaluates conversation state, invokes business tools, and generates concise spoken replies.',
        protocols: ['OpenAI', 'Groq', 'LangGraph'],
      },
      {
        id: 'tts',
        label: 'Text-to-Speech',
        layer: 'Synthesis',
        summary: 'Synthesizes natural conversational audio frames streamed back into the active call.',
        protocols: ['Sarvam AI', 'Google TTS'],
      },
      {
        id: 'response',
        label: 'Customer Response',
        layer: 'Egress',
        summary: 'Delivers clear audio response or bridges the caller seamlessly to a live human specialist.',
        protocols: ['RTP Audio', 'Warm Transfer'],
      },
    ],
    agentExtensions: [
      {
        id: 'ext-kb',
        label: 'Knowledge Base',
        layer: 'Context Tool',
        summary: 'Vector-indexed company policies, FAQs, and product manuals queried mid-conversation.',
        protocols: ['FAISS', 'Chroma'],
      },
      {
        id: 'ext-apis',
        label: 'Business APIs',
        layer: 'Integration Tool',
        summary: 'Real-time lookups and mutations against CRM, calendar scheduling, or order endpoints.',
        protocols: ['REST', 'Webhooks'],
      },
      {
        id: 'ext-db',
        label: 'Database',
        layer: 'Persistence',
        summary: 'Stores call session logs, customer details, transcripts, and structured booking records.',
        protocols: ['PostgreSQL', 'Redis'],
      },
      {
        id: 'ext-tools',
        label: 'Tool Execution',
        layer: 'Action Layer',
        summary: 'Deterministic schema-validated function calls for slot booking, SMS alerts, or call transfer.',
        protocols: ['JSON Schema', 'FastAPI'],
      },
    ],
  },
  {
    id: 'rag',
    title: 'RAG Knowledge Assistant',
    subtitle: 'Document ingestion to vector similarity retrieval and grounded LLM synthesis.',
    nodes: [
      {
        id: 'docs',
        label: 'Documents',
        layer: 'Source',
        summary: 'Company PDFs, SOPs, manuals, spreadsheets, and internal knowledge articles.',
        protocols: ['PDF', 'DOCX', 'Markdown'],
      },
      {
        id: 'parse',
        label: 'Parsing',
        layer: 'Extraction',
        summary: 'Extracts clean text, headings, and metadata while stripping formatting noise.',
        protocols: ['Python', 'Unstructured'],
      },
      {
        id: 'chunk',
        label: 'Chunking',
        layer: 'Segmentation',
        summary: 'Splits documents into semantically coherent overlapping windows for accurate recall.',
        protocols: ['LangChain Splitters'],
      },
      {
        id: 'embed',
        label: 'Embeddings',
        layer: 'Encoding',
        summary: 'Converts text chunks into dense semantic vectors capturing contextual meaning.',
        protocols: ['OpenAI Embeddings', 'Hugging Face'],
      },
      {
        id: 'vectordb',
        label: 'Vector Database',
        layer: 'Index',
        summary: 'Stores embeddings and metadata filters for fast nearest-neighbor similarity search.',
        protocols: ['FAISS', 'Chroma'],
      },
      {
        id: 'retrieve',
        label: 'Retrieval',
        layer: 'Search',
        summary: 'Matches user queries against indexed vectors and ranks top supporting passages.',
        protocols: ['Top-K', 'Metadata Filter'],
      },
      {
        id: 'rag-llm',
        label: 'LLM',
        layer: 'Orchestration',
        summary: 'LangGraph agent synthesizes answers grounded strictly in retrieved context chunks.',
        protocols: ['LangGraph', 'OpenAI', 'Groq', 'Ollama'],
      },
      {
        id: 'rag-resp',
        label: 'Contextual Response',
        layer: 'Output',
        summary: 'Streams accurate, cited responses back to chat interfaces or voice assistants.',
        protocols: ['FastAPI SSE', 'Angular'],
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Application',
    subtitle: 'Modular client application connected through typed APIs, caching, and external services.',
    nodes: [
      {
        id: 'client',
        label: 'Client Application',
        layer: 'Frontend',
        summary: 'Responsive Angular standalone SPA with strict TypeScript, reactive state, and RBAC routes.',
        protocols: ['Angular', 'TypeScript', 'Signals'],
      },
      {
        id: 'apigw',
        label: 'API Gateway',
        layer: 'Edge & Auth',
        summary: 'Handles TLS termination, rate limiting, CORS, and JWT / session verification.',
        protocols: ['HTTPS', 'JWT', 'RBAC'],
      },
      {
        id: 'services',
        label: 'Backend Services',
        layer: 'Application Core',
        summary: 'Stateless FastAPI or Node.js/Express services orchestrating business logic and async queues.',
        protocols: ['FastAPI', 'Node.js', 'Celery'],
      },
      {
        id: 'dbcache',
        label: 'Database / Cache',
        layer: 'Data Layer',
        summary: 'Relational persistence in PostgreSQL/MySQL paired with Redis caching and job brokers.',
        protocols: ['PostgreSQL', 'MySQL', 'Redis'],
      },
      {
        id: 'extint',
        label: 'External Integrations',
        layer: 'Ecosystem',
        summary: 'Connects cleanly to LLM providers, telephony trunks, webhooks, and PDF/email services.',
        protocols: ['REST', 'WebSockets', 'Webhooks'],
      },
    ],
  },
];

@Component({
  selector: 'app-architecture-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section
      id="architecture"
      class="section-block arch-section"
      aria-labelledby="arch-section-heading"
    >
      <div class="site-container">
        <div class="arch-head" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="quest-badge">CIRCUIT LAB</span>
              <span class="section-kicker">04 / UNDER THE HOOD</span>
            </div>
            <h2 id="arch-section-heading" class="heading-section mt-4">
              Engineering Behind <span class="text-gradient">Intelligence.</span>
            </h2>
          </div>

          <div class="mode-tabs" role="tablist" aria-label="System architecture modes">
            @for (mode of modes; track mode.id) {
              <button
                type="button"
                role="tab"
                class="mode-tab"
                [class.mode-tab--active]="activeModeId() === mode.id"
                [attr.aria-selected]="activeModeId() === mode.id"
                (click)="selectMode(mode.id)"
              >
                {{ mode.title }}
              </button>
            }
          </div>
        </div>

        <div class="arch-playground mt-10" appReveal [revealDelay]="90">
          <div class="playground-topbar">
            <div>
              <div class="font-display font-bold text-slate-900 text-lg">
                {{ activeMode().title }} Circuit
              </div>
              <p class="text-sm text-slate-600 mt-0.5 mb-0">{{ activeMode().subtitle }}</p>
            </div>            
          </div>

          <div
            class="pipeline-grid"
            [class.pipeline-grid--five]="activeMode().nodes.length === 5"
            role="group"
            aria-label="Pipeline stages"
          >
            @for (node of activeMode().nodes; track node.id; let idx = $index) {
              <button
                type="button"
                class="pipe-node"
                [class.pipe-node--active]="selectedNode().id === node.id"
                [class.pipe-node--lit]="signalStep() === idx"
                [class.pipe-node--passed]="signalStep() > idx"
                (click)="selectNode(node.id)"
              >
                <span class="pipe-layer">{{ node.layer }}</span>
                <span class="pipe-name">{{ node.label }}</span>
                <span class="pipe-step">0{{ idx + 1 }}</span>
                <span class="pipe-pulse-bar" aria-hidden="true">
                  <span class="pipe-pulse-dot" [style.--delay]="idx * 160 + 'ms'"></span>
                </span>
              </button>
            }
          </div>

          @if (activeMode().agentExtensions; as extensions) {
            <div class="extensions-panel">
              <div class="extensions-label">
                <lucide-icon [img]="cpuIcon" class="w-4 h-4 text-violet-700" aria-hidden="true" />
                <span>Equipped Agent Tools (Connected to LLM / AI Agent)</span>
              </div>
              <div class="extensions-grid">
                @for (ext of extensions; track ext.id) {
                  <button
                    type="button"
                    class="ext-node"
                    [class.ext-node--active]="selectedNode().id === ext.id"
                    (click)="selectNode(ext.id)"
                  >
                    <lucide-icon [img]="getExtIcon(ext.id)" class="w-4 h-4 text-blue-700" aria-hidden="true" />
                    <span>{{ ext.label }}</span>
                  </button>
                }
              </div>
            </div>
          }

          <div class="node-inspector" aria-live="polite">
            <div class="inspector-main">
              <div class="flex flex-wrap items-center gap-3">
                <span class="quest-badge">{{ selectedNode().layer }}</span>
                <h3 class="font-display text-lg font-bold text-slate-900 m-0">
                  {{ selectedNode().label }}
                </h3>
              </div>
              <p class="text-sm text-slate-700 mt-2.5 mb-0 leading-relaxed">
                {{ selectedNode().summary }}
              </p>
            </div>
            <div class="inspector-protocols">
              <span class="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Key Protocols &amp; Tools
              </span>
              <div class="flex flex-wrap gap-2">
                @for (proto of selectedNode().protocols; track proto) {
                  <span class="tech-pill">{{ proto }}</span>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .arch-section {
        background: #eff2f8;
        border-top: 2px solid #0f172a;
        border-bottom: 2px solid #0f172a;
      }

      .arch-head {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      @media (min-width: 1024px) {
        .arch-head {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .mode-tabs {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 0.45rem;
        padding: 0.35rem;
        border-radius: 12px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 4px 4px 0px #0f172a;
        flex-shrink: 0;
      }

      .mode-tab {
        padding: 0.54rem 0.95rem;
        border-radius: 8px;
        border: 1.5px solid transparent;
        background: transparent;
        font-family: var(--font-display);
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--color-text-secondary);
        cursor: pointer;
        white-space: nowrap;
        transition: all 150ms ease;

        &:hover { color: #0f172a; background: #f1f5f9; }

        &.mode-tab--active {
          color: #ffffff;
          background: #3b66f5;
          border-color: #0f172a;
          box-shadow: 2px 2px 0px #0f172a;
        }
      }

      .arch-playground {
        padding: clamp(1.25rem, 3vw, 2rem);
        border-radius: 22px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        box-shadow: 8px 8px 0px #0f172a;
      }

      .playground-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding-bottom: 1.25rem;
        border-bottom: 2px dashed rgba(15, 23, 42, 0.14);
      }

      .pipeline-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.85rem;
        padding-block: 1.5rem;
      }

      @media (min-width: 640px) {
        .pipeline-grid { grid-template-columns: repeat(2, 1fr); }
      }

      @media (min-width: 1024px) {
        .pipeline-grid { grid-template-columns: repeat(4, 1fr); }
        .pipeline-grid--five { grid-template-columns: repeat(5, 1fr); }
      }

      .pipe-node {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25rem;
        padding: 0.95rem 1rem 1.05rem;
        border-radius: 12px;
        background: #faf9f5;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        text-align: left;
        cursor: pointer;
        overflow: hidden;
        transition: transform 140ms ease, background 140ms ease, box-shadow 140ms ease;

        &:hover {
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px #3b66f5;
        }

        &.pipe-node--active {
          background: #dbeafe;
          box-shadow: 4px 4px 0px #3b66f5;
        }

        &.pipe-node--lit {
          background: #fef08a;
          transform: scale(1.03);
          box-shadow: 5px 5px 0px #0f172a;
        }

        &.pipe-node--passed {
          background: #d1fae5;
        }
      }

      .pipe-layer {
        font-family: var(--font-mono);
        font-size: 0.65rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #1e40af;
      }

      .pipe-name {
        font-family: var(--font-display);
        font-size: 0.94rem;
        font-weight: 700;
        color: #0f172a;
      }

      .pipe-step {
        position: absolute;
        top: 0.65rem;
        right: 0.75rem;
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 700;
        color: #64748b;
      }

      .pipe-pulse-bar {
        position: relative;
        width: 100%;
        height: 4px;
        margin-top: 0.45rem;
        background: rgba(15, 23, 42, 0.12);
        border-radius: 9999px;
        overflow: hidden;
      }

      .pipe-pulse-dot {
        position: absolute;
        top: 0;
        left: 0;
        width: 30%;
        height: 100%;
        border-radius: 9999px;
        background: #3b66f5;
        animation: pulseTravel 1.9s linear var(--delay, 0ms) infinite;
      }

      @keyframes pulseTravel {
        0% { left: -30%; opacity: 0; }
        20% { opacity: 1; }
        85% { opacity: 1; }
        100% { left: 100%; opacity: 0; }
      }

      .extensions-panel {
        padding: 1rem 1.15rem;
        margin-bottom: 1.35rem;
        border-radius: 14px;
        background: #f5f3ff;
        border: 2px dashed #0f172a;
      }

      .extensions-label {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        color: #4c1d95;
        margin-bottom: 0.75rem;
      }

      .extensions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(165px, 1fr));
        gap: 0.6rem;
      }

      .ext-node {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.62rem 0.85rem;
        border-radius: 10px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 2px 2px 0px #0f172a;
        font-family: var(--font-display);
        font-size: 0.84rem;
        font-weight: 600;
        color: #0f172a;
        cursor: pointer;

        &:hover,
        &.ext-node--active {
          background: #dbeafe;
          box-shadow: 3px 3px 0px #3b66f5;
        }
      }

      .node-inspector {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        padding: 1.25rem;
        border-radius: 14px;
        background: #eff2f8;
        border: 2px solid #0f172a;
      }

      @media (min-width: 768px) {
        .node-inspector {
          grid-template-columns: 1.4fr 0.9fr;
          align-items: center;
        }
      }
    `,
  ],
})
export class ArchitectureSectionComponent implements OnDestroy {
  private readonly game = inject(GameStateService);

  readonly modes = ARCHITECTURE_MODES;
  readonly cpuIcon = Cpu;
  readonly playIcon = Play;

  readonly activeModeId = signal<ArchModeId>('voice');
  readonly selectedNodeId = signal<string>('llm');
  readonly signalRunning = signal(false);
  readonly signalStep = signal(-1);

  private timers: number[] = [];

  readonly activeMode = computed(
    () => this.modes.find((m) => m.id === this.activeModeId()) ?? this.modes[0]
  );

  readonly selectedNode = computed(() => {
    const mode = this.activeMode();
    const all = [...mode.nodes, ...(mode.agentExtensions ?? [])];
    return all.find((n) => n.id === this.selectedNodeId()) ?? mode.nodes[0];
  });

  selectMode(id: ArchModeId): void {
    this.clearTimers();
    this.signalRunning.set(false);
    this.signalStep.set(-1);
    this.activeModeId.set(id);
    const mode = this.modes.find((m) => m.id === id) ?? this.modes[0];
    this.selectedNodeId.set(mode.nodes[0].id);
  }

  selectNode(id: string): void {
    this.selectedNodeId.set(id);
  }

  fireTestSignal(): void {
    if (this.signalRunning()) {
      return;
    }
    this.clearTimers();
    this.signalRunning.set(true);
    const nodes = this.activeMode().nodes;

    nodes.forEach((node, idx) => {
      const id = window.setTimeout(() => {
        this.signalStep.set(idx);
        this.selectedNodeId.set(node.id);
      }, idx * 240);
      this.timers.push(id);
    });

    const endId = window.setTimeout(() => {
      this.signalStep.set(nodes.length);
      this.signalRunning.set(false);
      this.game.unlockBadge('signal_runner');
    }, nodes.length * 240 + 180);
    this.timers.push(endId);
  }

  getExtIcon(id: string) {
    if (id === 'ext-kb') return BookOpen;
    if (id === 'ext-apis') return Globe;
    if (id === 'ext-db') return Database;
    return Wrench;
  }

  private clearTimers(): void {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }
}
