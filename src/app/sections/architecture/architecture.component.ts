import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import {
  LucideAngularModule,
  Cpu,
  Database,
  Wrench,
  BookOpen,
  Globe,
  Play,
  Activity,
  AudioWaveform,
} from 'lucide-angular';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

type ArchModeId = 'voice' | 'rag' | 'agentic' | 'fullstack';

interface ArchNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  protocols: string[];
}

interface PositionedNode extends ArchNode {
  index: number;
  xPct: number;
  yPct: number;
}

interface WireSegment {
  id: string;
  d: string;
  fromIndex: number;
  toIndex: number;
}

interface ArchMode {
  id: ArchModeId;
  title: string;
  shortTitle: string;
  subtitle: string;
  nodes: ArchNode[];
  agentExtensions?: ArchNode[];
}

const ARCHITECTURE_MODES: ArchMode[] = [
  {
    id: 'voice',
    title: 'Voice AI Pipeline Simulator',
    shortTitle: 'Voice AI Pipeline',
    subtitle: 'Full-duplex telephony simulation: audio ingress, turn detection, streaming speech recognition, and synthesized playback.',
    nodes: [
      {
        id: 'caller',
        label: 'Incoming Call',
        layer: 'Ingress',
        summary: 'Inbound or outbound PSTN / VoIP call routed into Asterisk PBX.',
        protocols: ['PSTN', 'VoIP', 'SIP'],
      },
      {
        id: 'asterisk',
        label: 'Asterisk / Audio Capture',
        layer: 'Telephony',
        summary: 'Captures live bidirectional PCM audio chunks over AudioSocket / ARI.',
        protocols: ['Asterisk', 'ARI', 'AudioSocket'],
      },
      {
        id: 'vad',
        label: 'Voice Activity Detection',
        layer: 'Turn Control',
        summary: 'Detects active speech vs silence and supports caller barge-in recovery.',
        protocols: ['WebRTC VAD', 'PCM 16kHz'],
      },
      {
        id: 'stt',
        label: 'Speech Recognition',
        layer: 'Transcription',
        summary: 'Streams live multilingual audio chunks to real-time STT hypotheses.',
        protocols: ['Deepgram', 'Sarvam AI', 'Faster-Whisper'],
      },
      {
        id: 'llm',
        label: 'LLM Processing',
        layer: 'Reasoning',
        summary: 'Evaluates dialog context, invokes backend tools, and crafts spoken replies.',
        protocols: ['Groq', 'OpenAI', 'LangGraph'],
      },
      {
        id: 'tts',
        label: 'Speech Synthesis',
        layer: 'Audio Output',
        summary: 'Synthesizes conversational speech audio streamed back into the active call.',
        protocols: ['Sarvam AI', 'Google TTS'],
      },
      {
        id: 'response',
        label: 'Audio Response',
        layer: 'Egress / Handoff',
        summary: 'Delivers spoken audio response or warm-transfers seamlessly to human staff.',
        protocols: ['RTP Audio', 'Warm Transfer'],
      },
    ],
    agentExtensions: [
      {
        id: 'ext-kb',
        label: 'Knowledge Base',
        layer: 'RAG Context Tool',
        summary: 'Vector-indexed company policies and FAQs queried mid-conversation.',
        protocols: ['FAISS', 'Chroma'],
      },
      {
        id: 'ext-apis',
        label: 'Business APIs',
        layer: 'Integration Tool',
        summary: 'Real-time lookups and mutations against CRM or scheduling endpoints.',
        protocols: ['REST', 'Webhooks'],
      },
      {
        id: 'ext-db',
        label: 'Session Store',
        layer: 'Persistence',
        summary: 'Stores call transcripts, session checkpoints, and structured booking records.',
        protocols: ['PostgreSQL', 'Redis'],
      },
      {
        id: 'ext-tools',
        label: 'Tool Execution',
        layer: 'Action Guard',
        summary: 'Schema-validated function calls for slot reservation or call transfer.',
        protocols: ['JSON Schema', 'FastAPI'],
      },
    ],
  },
  {
    id: 'rag',
    title: 'RAG Pipeline Simulator',
    shortTitle: 'RAG Pipeline',
    subtitle: 'Simulated knowledge pipeline from document ingestion and chunking to vector retrieval and grounded synthesis.',
    nodes: [
      {
        id: 'docs',
        label: 'Documents',
        layer: 'Ingestion',
        summary: 'Enterprise PDFs, policy manuals, SOPs, and internal documentation sources.',
        protocols: ['PDF', 'DOCX', 'Markdown'],
      },
      {
        id: 'parse',
        label: 'Text Extraction',
        layer: 'Preprocessing',
        summary: 'Extracts normalized text, section titles, and metadata while stripping noise.',
        protocols: ['Python', 'PyMuPDF'],
      },
      {
        id: 'chunk',
        label: 'Chunking',
        layer: 'Segmentation',
        summary: 'Splits documents into semantically coherent overlapping context windows.',
        protocols: ['LangChain Splitters'],
      },
      {
        id: 'embed',
        label: 'Embeddings',
        layer: 'Encoding',
        summary: 'Encodes text windows into dense numerical vectors representing meaning.',
        protocols: ['Hugging Face', 'Embeddings'],
      },
      {
        id: 'vectordb',
        label: 'Vector Database',
        layer: 'Vector Index',
        summary: 'Stores dense embeddings and metadata filters for fast nearest-neighbor retrieval.',
        protocols: ['FAISS', 'Chroma'],
      },
      {
        id: 'retrieve',
        label: 'Vector Retrieval',
        layer: 'Search',
        summary: 'Matches incoming queries against indexed vectors and ranks top-K passages.',
        protocols: ['Similarity Search', 'Metadata'],
      },
      {
        id: 'rag-llm',
        label: 'Context & LLM',
        layer: 'Synthesis',
        summary: 'Constructs grounded prompts and synthesizes answers across cloud or local models.',
        protocols: ['LangGraph', 'Ollama', 'Groq', 'OpenAI'],
      },
      {
        id: 'rag-resp',
        label: 'Cited Response',
        layer: 'Output',
        summary: 'Streams context-aware, verifiable replies back to the application interface.',
        protocols: ['FastAPI SSE', 'Angular'],
      },
    ],
  },
  {
    id: 'agentic',
    title: 'Agentic AI Workflow Simulator',
    shortTitle: 'Agentic AI',
    subtitle: 'Stateful reasoning loop simulating planning, tool selection, execution, validation, and human-in-the-loop oversight.',
    nodes: [
      {
        id: 'ag-req',
        label: 'User Request',
        layer: 'Trigger',
        summary: 'Natural-language request or scheduled event entering the agentic orchestrator.',
        protocols: ['Chat', 'Voice', 'Webhook'],
      },
      {
        id: 'ag-plan',
        label: 'Agent Planning',
        layer: 'Decomposition',
        summary: 'LangGraph state node decomposes goals into ordered executable sub-steps.',
        protocols: ['LangGraph', 'State Machine'],
      },
      {
        id: 'ag-select',
        label: 'Tool Selection',
        layer: 'Routing',
        summary: 'Matches current state needs to registered APIs, database queries, or vector stores.',
        protocols: ['Function Schema', 'Router'],
      },
      {
        id: 'ag-exec',
        label: 'Tool Execution',
        layer: 'External Action',
        summary: 'Executes schema-checked integrations such as calendar checks or ticket drafts.',
        protocols: ['FastAPI', 'REST APIs'],
      },
      {
        id: 'ag-val',
        label: 'Validation Guard',
        layer: 'Verification',
        summary: 'Verifies tool results, parameter bounds, and grounding consistency before acting.',
        protocols: ['Pydantic', 'Guardrails'],
      },
      {
        id: 'ag-hitl',
        label: 'Human Approval',
        layer: 'Control Gate',
        summary: 'Routes sensitive mutations or escalations for human review and confirmation.',
        protocols: ['HITL Checkpoint', 'RBAC'],
      },
      {
        id: 'ag-out',
        label: 'Final Response',
        layer: 'Delivery',
        summary: 'Logs audit trail and delivers verified confirmation to the requesting user.',
        protocols: ['WebSockets', 'Audit Log'],
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Backend Architecture Simulator',
    shortTitle: 'Backend Architecture',
    subtitle: 'Distributed application simulation spanning gateway auth, synchronous APIs, Redis caching, workers, and WebSockets.',
    nodes: [
      {
        id: 'apigw',
        label: 'API Gateway',
        layer: 'Edge Ingress',
        summary: 'Terminates HTTPS/WSS traffic, enforces rate limits, CORS, and routing.',
        protocols: ['HTTPS', 'TLS', 'CORS'],
      },
      {
        id: 'auth',
        label: 'Authentication',
        layer: 'Security',
        summary: 'Validates JWT tokens, session state, and granular role-menu RBAC permissions.',
        protocols: ['JWT', 'RBAC', 'Guards'],
      },
      {
        id: 'services',
        label: 'Application Services',
        layer: 'Core Logic',
        summary: 'Modular FastAPI or Express/Node.js services executing validated domain rules.',
        protocols: ['FastAPI', 'Express', 'Python'],
      },
      {
        id: 'db',
        label: 'Relational Database',
        layer: 'Persistence',
        summary: 'ACID transactions, indexed schemas, and normalized business entities.',
        protocols: ['PostgreSQL', 'MySQL'],
      },
      {
        id: 'redis',
        label: 'Redis Cache & Broker',
        layer: 'In-Memory Speed',
        summary: 'Caches hot queries, tracks sessions, and queues background tasks.',
        protocols: ['Redis', 'Pub/Sub'],
      },
      {
        id: 'workers',
        label: 'Background Workers',
        layer: 'Async Compute',
        summary: 'Non-blocking Celery workers handling heavy audio transcription and PDF jobs.',
        protocols: ['Celery', 'Python Workers'],
      },
      {
        id: 'ws',
        label: 'WebSocket Connections',
        layer: 'Live Events',
        summary: 'Streams live job status, chat tokens, and real-time voice notifications.',
        protocols: ['WebSockets', 'Socket.IO'],
      },
    ],
  },
];

@Component({
  selector: 'app-architecture-section',
  standalone: true,
  imports: [LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section
      id="architecture"
      class="section-block arch-section"
      aria-labelledby="arch-section-heading"
    >
      <div class="site-container">
        <div class="arch-head" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">05 / INTERACTIVE AI LAB</span>
              <span class="quest-badge">EDUCATIONAL SIMULATION ONLY</span>
            </div>
            <h2 id="arch-section-heading" class="heading-section mt-4">
              Inside the <span class="text-accent-cobalt">Engineering Lab.</span>
            </h2>
            <p class="text-lead max-w-2xl mt-3 mb-0">
              Explore the architecture and intelligent systems behind modern AI-powered applications.
              All flows run locally in the browser with no external AI API calls.
            </p>
          </div>

          <div class="mode-tabs" role="tablist" aria-label="Architecture simulators">
            @for (mode of modes; track mode.id) {
              <button
                type="button"
                role="tab"
                class="mode-tab"
                [class.mode-tab--active]="activeModeId() === mode.id"
                [attr.aria-selected]="activeModeId() === mode.id"
                (click)="selectMode(mode.id)"
              >
                {{ mode.shortTitle }}
              </button>
            }
          </div>
        </div>

        <div class="arch-playground mt-10" appReveal [revealDelay]="90">
          <!-- Simulator Toolbar -->
          <div class="playground-topbar">
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="live-indicator" [class.live-indicator--running]="signalRunning()" aria-hidden="true"></span>
                <span class="font-display font-semibold text-slate-950 text-lg">
                  {{ activeMode().title }}
                </span>
                <span class="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  Local Client Simulation
                </span>
              </div>
              <p class="text-sm text-slate-600 mt-1 mb-0">{{ activeMode().subtitle }}</p>
            </div>

            <button
              type="button"
              class="trace-btn"
              [class.trace-btn--running]="signalRunning()"
              (click)="fireTestSignal()"
              [disabled]="signalRunning()"
            >
              <lucide-icon [img]="signalRunning() ? activityIcon : playIcon" class="w-3.5 h-3.5" aria-hidden="true" />
              <span>{{ signalRunning() ? 'Tracing Signal...' : 'Run Flow Simulation' }}</span>
            </button>
          </div>

          <!-- Simulated Audio Waveform Strip when Voice AI Simulator is Active -->
          @if (activeModeId() === 'voice') {
            <div class="sim-audio-strip mt-4" aria-hidden="true">
              <span class="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium text-blue-700 shrink-0">
                <lucide-icon [img]="waveIcon" class="w-4 h-4" />
                <span>Simulated PCM Stream:</span>
              </span>
              <div class="sim-wave-track">
                @for (h of [10, 22, 14, 28, 18, 26, 12, 30, 16, 24, 14, 28, 20, 12, 24, 18, 26, 14]; track $index) {
                  <span
                    class="sim-wave-bar"
                    [class.sim-wave-bar--active]="signalRunning()"
                    [style.--h]="h + 'px'"
                    [style.--d]="$index * 70 + 'ms'"
                  ></span>
                }
              </div>
            </div>
          }

          <!-- Desktop Connected SVG Topology Diagram -->
          <div class="topology-desktop-wrap">
            <div
              class="topology-canvas"
              role="group"
              aria-label="Interactive system topology diagram"
            >
              <svg
                class="topology-svg"
                viewBox="0 0 1000 320"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="wireActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#2563eb" />
                    <stop offset="100%" stop-color="#0891b2" />
                  </linearGradient>
                  <marker
                    id="wireArrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(15, 23, 42, 0.25)" />
                  </marker>
                  <marker
                    id="wireArrowActive"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb" />
                  </marker>
                </defs>

                @if (activeModeId() === 'voice') {
                  <path
                    d="M 64 237 C 18 237 18 83 62 83"
                    fill="none"
                    stroke="rgba(8, 145, 178, 0.35)"
                    stroke-width="1.5"
                    stroke-dasharray="5 5"
                    marker-end="url(#wireArrow)"
                  />
                }

                @for (wire of wires(); track wire.id) {
                  <path
                    [attr.d]="wire.d"
                    fill="none"
                    [attr.stroke]="signalStep() >= wire.toIndex ? 'url(#wireActiveGrad)' : 'rgba(15, 23, 42, 0.14)'"
                    [attr.stroke-width]="signalStep() >= wire.toIndex ? 2.5 : 1.75"
                    [attr.marker-end]="signalStep() >= wire.toIndex ? 'url(#wireArrowActive)' : 'url(#wireArrow)'"
                    class="wire-path"
                  />

                  @if (signalStep() === wire.toIndex || signalStep() === wire.fromIndex) {
                    <path
                      [attr.d]="wire.d"
                      fill="none"
                      stroke="#2563eb"
                      stroke-width="3"
                      stroke-dasharray="8 16"
                      class="wire-flow-anim"
                    />
                  }
                }
              </svg>

              @for (node of positionedNodes(); track node.id) {
                <button
                  type="button"
                  class="topo-node"
                  [class.topo-node--active]="selectedNode().id === node.id"
                  [class.topo-node--lit]="signalStep() === node.index"
                  [class.topo-node--passed]="signalStep() > node.index"
                  [style.left.%]="node.xPct"
                  [style.top.%]="node.yPct"
                  (click)="selectNode(node.id)"
                  [attr.aria-pressed]="selectedNode().id === node.id"
                >
                  <div class="topo-node-top">
                    <span class="topo-layer">{{ node.layer }}</span>
                    <span class="topo-step">0{{ node.index + 1 }}</span>
                  </div>
                  <div class="topo-label">{{ node.label }}</div>
                </button>
              }
            </div>
          </div>

          <!-- Mobile Connected Vertical Flow (< 900px) -->
          <div class="topology-mobile-list" role="group" aria-label="Pipeline stages">
            @for (node of activeMode().nodes; track node.id; let idx = $index) {
              <button
                type="button"
                class="mobile-node"
                [class.mobile-node--active]="selectedNode().id === node.id"
                [class.mobile-node--lit]="signalStep() === idx"
                [class.mobile-node--passed]="signalStep() > idx"
                (click)="selectNode(node.id)"
              >
                <span class="mobile-step">0{{ idx + 1 }}</span>
                <div class="min-w-0 flex-1 text-left">
                  <div class="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-blue-600">
                    {{ node.layer }}
                  </div>
                  <div class="font-display font-semibold text-sm text-slate-900">
                    {{ node.label }}
                  </div>
                </div>
              </button>
            }
          </div>

          @if (activeMode().agentExtensions; as extensions) {
            <div class="ext-bus mt-4">
              <div class="ext-connector" aria-hidden="true">
                <span class="ext-stem"></span>
                <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                  Connected Agent Tooling
                </span>
              </div>

              <div class="ext-grid mt-3">
                @for (ext of extensions; track ext.id) {
                  <button
                    type="button"
                    class="ext-node"
                    [class.ext-node--active]="selectedNode().id === ext.id"
                    (click)="selectNode(ext.id)"
                    [attr.aria-pressed]="selectedNode().id === ext.id"
                  >
                    <lucide-icon [img]="getExtIcon(ext.id)" class="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                    <div class="min-w-0 text-left">
                      <div class="text-xs font-semibold text-slate-900 truncate">{{ ext.label }}</div>
                      <div class="text-[11px] font-mono-tech text-slate-500">{{ ext.layer }}</div>
                    </div>
                  </button>
                }
              </div>
            </div>
          }

          <!-- Node Telemetry Inspector -->
          <div class="node-inspector mt-6" aria-live="polite">
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-700">
                  {{ selectedNode().layer }}
                </span>
                <span class="text-slate-300" aria-hidden="true">•</span>
                <span class="font-display font-semibold text-slate-950 text-base">
                  {{ selectedNode().label }}
                </span>
              </div>
              <p class="text-sm text-slate-600 mt-1.5 mb-0 leading-relaxed">
                {{ selectedNode().summary }}
              </p>
            </div>

            <div class="flex flex-wrap items-center md:justify-end gap-2">
              @for (proto of selectedNode().protocols; track proto) {
                <span class="tech-pill">{{ proto }}</span>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .arch-section {
        background: var(--color-surface);
        border-top: 1px solid var(--color-border);
        border-bottom: 1px solid var(--color-border);
      }

      .arch-head {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      @media (min-width: 1120px) {
        .arch-head {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .mode-tabs {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 0.3rem;
        padding: 0.3rem;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.88);
        border: 1px solid var(--color-border);
      }

      @media (min-width: 768px) {
        .mode-tabs {
          flex-wrap: nowrap;
          border-radius: 9999px;
          flex-shrink: 0;
        }
      }

      .mode-tab {
        padding: 0.44rem 0.92rem;
        border-radius: 9999px;
        border: none;
        background: transparent;
        font-family: var(--font-display);
        font-size: 0.78rem;
        font-weight: 500;
        white-space: nowrap;
        color: var(--color-text-secondary);
        cursor: pointer;
        transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;

        &:hover {
          color: #0f172a;
        }

        &.mode-tab--active {
          background: #0f172a;
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.16);
        }
      }

      .arch-playground {
        padding: clamp(1.25rem, 3vw, 2.25rem);
        border-radius: var(--radius-xl);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-lg);
      }

      .playground-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding-bottom: 1.35rem;
        border-bottom: 1px solid rgba(15, 23, 42, 0.08);
      }

      .live-indicator {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #059669;
        box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.16);

        &.live-indicator--running {
          background: #2563eb;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.2);
          animation: pulseGlow 1s ease-in-out infinite;
        }
      }

      .trace-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.55rem 1.05rem;
        border-radius: 9999px;
        background: #0f172a;
        color: #ffffff;
        border: none;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 500;
        letter-spacing: 0.04em;
        cursor: pointer;
        transition: background 180ms ease, transform 180ms var(--ease-out-expo), opacity 180ms ease;

        &:hover:not(:disabled) {
          background: #2563eb;
          transform: translateY(-1px);
        }

        &:disabled {
          opacity: 0.8;
          cursor: default;
        }
      }

      .sim-audio-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.6rem 1rem;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid rgba(37, 99, 235, 0.14);
      }

      .sim-wave-track {
        display: flex;
        align-items: center;
        gap: 5px;
        height: 28px;
        flex: 1;
        justify-content: flex-end;
      }

      .sim-wave-bar {
        width: 3.5px;
        height: var(--h, 16px);
        border-radius: 9999px;
        background: linear-gradient(180deg, #2563eb, #0891b2);
        opacity: 0.45;
        transition: opacity 200ms ease;

        &.sim-wave-bar--active {
          opacity: 1;
          animation: waveBar 0.9s ease-in-out var(--d, 0ms) infinite;
        }
      }

      .topology-desktop-wrap {
        display: none;
      }

      .topology-mobile-list {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding-block: 1.25rem;
        padding-left: 0.75rem;

        &::before {
          content: '';
          position: absolute;
          top: 1.75rem;
          bottom: 1.75rem;
          left: 1.8rem;
          width: 1.5px;
          background: rgba(15, 23, 42, 0.12);
        }
      }

      @media (min-width: 900px) {
        .topology-desktop-wrap {
          display: block;
          padding-block: 1.4rem 1rem;
        }

        .topology-mobile-list {
          display: none;
        }
      }

      .topology-canvas {
        position: relative;
        width: 100%;
        height: 320px;
        border-radius: 16px;
        background:
          radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px),
          linear-gradient(180deg, #fafbfc 0%, #f4f7fb 100%);
        background-size: 22px 22px, 100% 100%;
        border: 1px solid rgba(15, 23, 42, 0.07);
        overflow: hidden;
      }

      .topology-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      .wire-path {
        transition: stroke 220ms ease, stroke-width 220ms ease;
      }

      .wire-flow-anim {
        animation: dashFlow 0.8s linear infinite;
      }

      @keyframes dashFlow {
        to {
          stroke-dashoffset: -24;
        }
      }

      .topo-node {
        position: absolute;
        transform: translate(-50%, -50%);
        width: 184px;
        padding: 0.75rem 0.9rem;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid rgba(15, 23, 42, 0.11);
        box-shadow: var(--shadow-sm);
        text-align: left;
        cursor: pointer;
        z-index: 2;
        transition:
          transform 180ms var(--ease-out-expo),
          border-color 180ms ease,
          box-shadow 180ms ease,
          background 180ms ease;

        &:hover {
          transform: translate(-50%, calc(-50% - 2px));
          border-color: rgba(37, 99, 235, 0.35);
          box-shadow: var(--shadow-md);
        }

        &.topo-node--active {
          border-color: #2563eb;
          background: #eff6ff;
          box-shadow: 0 10px 24px -8px rgba(37, 99, 235, 0.25);
        }

        &.topo-node--lit {
          background: #0f172a;
          border-color: #0f172a;
          transform: translate(-50%, calc(-50% - 3px)) scale(1.03);
          box-shadow: 0 14px 28px -8px rgba(15, 23, 42, 0.32);

          .topo-layer { color: #60a5fa; }
          .topo-step { color: #94a3b8; }
          .topo-label { color: #ffffff; }
        }

        &.topo-node--passed:not(.topo-node--lit) {
          border-color: rgba(5, 150, 105, 0.35);
          background: #f0fdf4;
        }
      }

      .topo-node-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.4rem;
      }

      .topo-layer {
        font-family: var(--font-mono);
        font-size: 0.58rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #2563eb;
      }

      .topo-step {
        font-family: var(--font-mono);
        font-size: 0.62rem;
        font-weight: 500;
        color: #94a3b8;
      }

      .topo-label {
        font-family: var(--font-display);
        font-size: 0.84rem;
        font-weight: 600;
        color: #0f172a;
        margin-top: 0.22rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .mobile-node {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 0.85rem;
        width: 100%;
        padding: 0.8rem 1rem;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.09);
        cursor: pointer;

        &.mobile-node--active {
          border-color: #2563eb;
          background: #eff6ff;
        }

        &.mobile-node--lit {
          background: #0f172a;
          border-color: #0f172a;
          color: #ffffff;
          .font-display { color: #ffffff; }
        }

        &.mobile-node--passed:not(.mobile-node--lit) {
          background: #f0fdf4;
          border-color: rgba(5, 150, 105, 0.3);
        }
      }

      .mobile-step {
        width: 28px;
        height: 28px;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.14);
        display: grid;
        place-items: center;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #0f172a;
        flex-shrink: 0;
      }

      .ext-bus {
        padding-top: 0.75rem;
      }

      .ext-connector {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.25rem;
      }

      .ext-stem {
        width: 1.5px;
        height: 14px;
        background: linear-gradient(180deg, rgba(79, 70, 229, 0.45), rgba(79, 70, 229, 0.15));
      }

      .ext-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      @media (min-width: 640px) {
        .ext-grid { grid-template-columns: repeat(2, 1fr); }
      }

      @media (min-width: 1024px) {
        .ext-grid { grid-template-columns: repeat(4, 1fr); }
      }

      .ext-node {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        padding: 0.75rem 0.9rem;
        border-radius: 12px;
        background: #fafaff;
        border: 1px solid rgba(79, 70, 229, 0.16);
        cursor: pointer;
        transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;

        &:hover,
        &.ext-node--active {
          transform: translateY(-2px);
          background: #eef2ff;
          border-color: rgba(79, 70, 229, 0.45);
          box-shadow: var(--shadow-sm);
        }
      }

      .node-inspector {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        padding: 1.25rem 1.4rem;
        border-radius: 14px;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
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
  readonly activityIcon = Activity;
  readonly waveIcon = AudioWaveform;

  readonly activeModeId = signal<ArchModeId>('voice');
  readonly selectedNodeId = signal<string>('llm');
  readonly signalRunning = signal(false);
  readonly signalStep = signal(-1);

  private timers: number[] = [];

  readonly activeMode = computed(
    () => this.modes.find((m) => m.id === this.activeModeId()) ?? this.modes[0]
  );

  readonly positionedNodes = computed<PositionedNode[]>(() => {
    const nodes = this.activeMode().nodes;
    if (nodes.length === 7) {
      // 7-node serpentine flow: 4 top L->R (0..3), 3 bottom R->L (4..6)
      const coords7 = [
        { xPct: 15, yPct: 26 },
        { xPct: 38.3, yPct: 26 },
        { xPct: 61.7, yPct: 26 },
        { xPct: 85, yPct: 26 },
        { xPct: 78, yPct: 74 },
        { xPct: 50, yPct: 74 },
        { xPct: 22, yPct: 74 },
      ];
      return nodes.map((node, index) => ({
        ...node,
        index,
        xPct: coords7[index].xPct,
        yPct: coords7[index].yPct,
      }));
    }

    // 8-node serpentine flow: 4 top L->R (0..3), 4 bottom R->L (4..7)
    const coords8 = [
      { xPct: 15, yPct: 26 },
      { xPct: 38.3, yPct: 26 },
      { xPct: 61.7, yPct: 26 },
      { xPct: 85, yPct: 26 },
      { xPct: 85, yPct: 74 },
      { xPct: 61.7, yPct: 74 },
      { xPct: 38.3, yPct: 74 },
      { xPct: 15, yPct: 74 },
    ];
    return nodes.map((node, index) => ({
      ...node,
      index,
      xPct: coords8[index]?.xPct ?? 50,
      yPct: coords8[index]?.yPct ?? 50,
    }));
  });

  readonly wires = computed<WireSegment[]>(() => {
    const nodes = this.positionedNodes();
    const w = 1000;
    const h = 320;
    const halfX = 83;
    const segments: WireSegment[] = [];

    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const ax = (a.xPct / 100) * w;
      const ay = (a.yPct / 100) * h;
      const bx = (b.xPct / 100) * w;
      const by = (b.yPct / 100) * h;

      let d: string;
      if (i === 3) {
        const sx = ax + halfX;
        const ex = bx + halfX + 4;
        const pullX = Math.min(986, Math.max(sx, ex) + 50);
        d = `M ${sx} ${ay} C ${pullX} ${ay} ${pullX} ${by} ${ex} ${by}`;
      } else if (Math.abs(ay - by) < 10) {
        const dir = bx >= ax ? 1 : -1;
        const sx = ax + dir * halfX;
        const ex = bx - dir * (halfX + 4);
        d = `M ${sx} ${ay} L ${ex} ${by}`;
      } else {
        const sx = ax + halfX;
        const ex = bx - (halfX + 4);
        const midX = (sx + ex) / 2;
        d = `M ${sx} ${ay} C ${midX} ${ay} ${midX} ${by} ${ex} ${by}`;
      }

      segments.push({
        id: `${a.id}-${b.id}`,
        d,
        fromIndex: i,
        toIndex: i + 1,
      });
    }

    return segments;
  });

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
