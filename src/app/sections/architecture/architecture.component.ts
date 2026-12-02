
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
} from 'lucide-angular';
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
  subtitle: string;
  nodes: ArchNode[];
  agentExtensions?: ArchNode[];
}

const ARCHITECTURE_MODES: ArchMode[] = [
  {
    id: 'voice',
    title: 'AI Voice Agent',
    subtitle: 'Full-duplex telephony pipeline with real-time speech streaming, interruption detection, and live tool calling.',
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
              <span class="section-kicker">04 / SYSTEM TOPOLOGY</span>
              <span class="quest-badge">INTERACTIVE SIGNAL LAB</span>
            </div>
            <h2 id="arch-section-heading" class="heading-section mt-4">
              Architecture Behind <span class="text-accent-cobalt">Low-Latency AI.</span>
            </h2>
          </div>

          <div class="mode-tabs" role="group" aria-label="System architecture modes">
            @for (mode of modes; track mode.id) {
              <button
                type="button"
                class="mode-tab"
                [class.mode-tab--active]="activeModeId() === mode.id"
                [attr.aria-pressed]="activeModeId() === mode.id"
                (click)="selectMode(mode.id)"
              >
                {{ mode.title }}
              </button>
            }
          </div>
        </div>

        <div class="arch-playground mt-10" appReveal [revealDelay]="90">
          <!-- Topology Toolbar -->
          <div class="playground-topbar">
            <div>
              <div class="flex items-center gap-2.5">
                <span class="live-indicator" [class.live-indicator--running]="signalRunning()" aria-hidden="true"></span>
                <span class="font-display font-semibold text-slate-950 text-lg">
                  {{ activeMode().title }}
                </span>
              </div>
              <p class="text-sm text-slate-600 mt-0.5 mb-0">{{ activeMode().subtitle }}</p>
              <p class="font-mono-tech text-[10px] uppercase tracking-wider text-slate-500 mt-2 mb-0">
                Illustrative topology · local simulation only; no live AI or backend request.
              </p>
            </div>

            <button
              type="button"
              class="trace-btn"
              [class.trace-btn--running]="signalRunning()"
              (click)="fireTestSignal()"
              [disabled]="signalRunning()"
            >
              <lucide-icon [img]="signalRunning() ? activityIcon : playIcon" class="w-3.5 h-3.5" aria-hidden="true" />
              <span>{{ signalRunning() ? 'Simulating Data Flow...' : 'Simulate Data Flow' }}</span>
            </button>
          </div>

          <!-- Desktop Connected SVG Topology Diagram -->
          <div class="topology-desktop-wrap">
            <div
              class="topology-canvas"
              [class.topology-canvas--compact]="activeMode().nodes.length === 5"
              role="group"
              aria-label="Interactive system topology diagram"
            >
              <svg
                class="topology-svg"
                [attr.viewBox]="activeMode().nodes.length === 5 ? '0 0 1000 250' : '0 0 1000 320'"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="wireActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#d77858" />
                    <stop offset="100%" stop-color="#82aaa0" />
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
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(255, 250, 240, 0.34)" />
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
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d77858" />
                  </marker>
                </defs>

                <!-- Duplex conversational return loop in voice mode -->
                @if (activeModeId() === 'voice') {
                  <path
                    d="M 66 237 C 20 237 20 83 63 83"
                    fill="none"
                    stroke="rgba(8, 145, 178, 0.35)"
                    stroke-width="1.5"
                    stroke-dasharray="5 5"
                    marker-end="url(#wireArrow)"
                  />
                }

                <!-- Base connecting wires -->
                @for (wire of wires(); track wire.id) {
                  <path
                    [attr.d]="wire.d"
                    fill="none"
                    [attr.stroke]="signalStep() >= wire.toIndex ? 'url(#wireActiveGrad)' : 'rgba(255, 250, 240, 0.18)'"
                    [attr.stroke-width]="signalStep() >= wire.toIndex ? 2.5 : 1.75"
                    [attr.marker-end]="signalStep() >= wire.toIndex ? 'url(#wireArrowActive)' : 'url(#wireArrow)'"
                    class="wire-path"
                  />

                  @if (signalStep() === wire.toIndex || signalStep() === wire.fromIndex) {
                    <path
                      [attr.d]="wire.d"
                      fill="none"
                      stroke="#d77858"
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

          <!-- Voice AI Reasoning Tool Extensions -->
          @if (activeMode().agentExtensions; as extensions) {
            <div class="ext-bus mt-4">
              <div class="ext-connector" aria-hidden="true">
                <span class="ext-stem"></span>
                <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-full">
                  LLM Orchestrator Connected Tooling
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
                    <lucide-icon [img]="getExtIcon(ext.id)" class="w-4 h-4 text-violet-600 shrink-0" aria-hidden="true" />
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
              @for (proto of selectedNode().protocols; track $index) {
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
        background: #e8e4d9;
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
        gap: 0.3rem;
        padding: 0.3rem;
        border-radius: 16px;
        background: rgba(255, 253, 248, 0.72);
        border: 1px solid rgba(23, 35, 31, 0.12);
      }

      @media (min-width: 768px) {
        .mode-tabs {
          flex-wrap: nowrap;
          border-radius: 9999px;
          flex-shrink: 0;
        }
      }

      .mode-tab {
        padding: 0.45rem 0.95rem;
        border-radius: 9999px;
        border: none;
        background: transparent;
        font-family: var(--font-display);
        font-size: 0.8rem;
        font-weight: 500;
        white-space: nowrap;
        color: var(--color-text-secondary);
        cursor: pointer;
        transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;

        &:hover {
          color: var(--color-ink);
        }

        &.mode-tab--active {
          background: var(--color-ink);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.16);
        }
      }

      .arch-playground {
        position: relative;
        overflow: hidden;
        padding: clamp(1.25rem, 3vw, 2.25rem);
        border-radius: 6px;
        background:
          radial-gradient(ellipse at 94% 8%, rgba(201, 86, 56, 0.16), transparent 28%),
          #14211f;
        color: #fffaf0;
        box-shadow: 0 28px 70px rgba(23, 35, 31, 0.18);
      }

      .arch-playground .text-slate-950,
      .arch-playground .text-slate-900 {
        color: #fffaf0;
      }

      .arch-playground .text-slate-600 {
        color: rgba(255, 250, 240, 0.68);
      }

      .arch-playground .text-slate-500 {
        color: rgba(255, 250, 240, 0.5);
      }

      .playground-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding-bottom: 1.35rem;
        border-bottom: 1px solid rgba(255, 250, 240, 0.14);
      }

      .live-indicator {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #82aaa0;
        box-shadow: 0 0 0 3px rgba(130, 170, 160, 0.18);

        &.live-indicator--running {
          background: #d77858;
          box-shadow: 0 0 0 4px rgba(215, 120, 88, 0.2);
          animation: pulseGlow 1s ease-in-out infinite;
        }
      }

      .trace-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.55rem 1.05rem;
        border-radius: 9999px;
        background: #c95638;
        color: #ffffff;
        border: none;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 500;
        letter-spacing: 0.04em;
        cursor: pointer;
        transition: background 180ms ease, transform 180ms var(--ease-out-expo), opacity 180ms ease;

        &:hover:not(:disabled) {
          background: #a9432e;
          transform: translateY(-1px);
        }

        &:disabled {
          opacity: 0.8;
          cursor: default;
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
          padding-block: 1.5rem 1rem;
        }

        .topology-mobile-list {
          display: none;
        }
      }

      .topology-canvas {
        position: relative;
        width: 100%;
        height: 320px;
        border-radius: 3px;
        background:
          radial-gradient(rgba(255, 250, 240, 0.11) 1px, transparent 1px),
          linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(0, 0, 0, 0.08));
        background-size: 24px 24px, 100% 100%;
        border: 1px solid rgba(255, 250, 240, 0.12);
        overflow: hidden;
      }

      .topology-canvas--compact {
        height: 250px;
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
        width: 185px;
        padding: 0.75rem 0.9rem;
        border-radius: 12px;
        background: #1c2d29;
        border: 1px solid rgba(255, 250, 240, 0.16);
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.14);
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
          border-color: rgba(215, 120, 88, 0.65);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
        }

        &.topo-node--active {
          border-color: #d77858;
          background: #293a33;
          box-shadow: 0 10px 24px -8px rgba(215, 120, 88, 0.25);
        }

        &.topo-node--lit {
          background: #c95638;
          border-color: #c95638;
          transform: translate(-50%, calc(-50% - 3px)) scale(1.03);
          box-shadow: 0 14px 28px -8px rgba(0, 0, 0, 0.34);

          .topo-layer { color: #fff0df; }
          .topo-step { color: rgba(255, 250, 240, 0.68); }
          .topo-label { color: #ffffff; }
        }

        &.topo-node--passed:not(.topo-node--lit) {
          border-color: rgba(130, 170, 160, 0.42);
          background: #243d35;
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
        font-size: 0.6rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #e39a79;
      }

      .topo-step {
        font-family: var(--font-mono);
        font-size: 0.62rem;
        font-weight: 500;
        color: rgba(255, 250, 240, 0.5);
      }

      .topo-label {
        font-family: var(--font-display);
        font-size: 0.86rem;
        font-weight: 600;
        color: #fffaf0;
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
        background: #1c2d29;
        border: 1px solid rgba(255, 250, 240, 0.13);
        cursor: pointer;

        &.mobile-node--active {
          border-color: #d77858;
          background: #293a33;
        }

        &.mobile-node--lit {
          background: #c95638;
          border-color: #c95638;
          color: #ffffff;
          .font-display { color: #ffffff; }
        }

        &.mobile-node--passed:not(.mobile-node--lit) {
          background: #243d35;
          border-color: rgba(130, 170, 160, 0.36);
        }
      }

      .mobile-step {
        width: 28px;
        height: 28px;
        border-radius: 9999px;
        background: #20302b;
        border: 1px solid rgba(255, 250, 240, 0.2);
        display: grid;
        place-items: center;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #fffaf0;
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
        background: linear-gradient(180deg, rgba(215, 120, 88, 0.7), rgba(215, 120, 88, 0.15));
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
        background: #1c2d29;
        border: 1px solid rgba(255, 250, 240, 0.14);
        cursor: pointer;
        transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;

        &:hover,
        &.ext-node--active {
          transform: translateY(-2px);
          background: #293a33;
          border-color: rgba(215, 120, 88, 0.56);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
        }
      }

      .node-inspector {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        padding: 1.25rem 1.4rem;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 250, 240, 0.12);
      }

      .node-inspector .text-slate-300 {
        color: rgba(255, 250, 240, 0.24);
      }

      .node-inspector .text-blue-700 {
        color: #e39a79;
      }

      .topo-layer,
      .mobile-node .text-blue-600 {
        color: #e39a79;
      }

      .ext-node .text-slate-900,
      .ext-node .text-slate-500 {
        color: #fffaf0;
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
    if (nodes.length === 5) {
      const coords = [
        { xPct: 11, yPct: 50 },
        { xPct: 30.5, yPct: 28 },
        { xPct: 50, yPct: 50 },
        { xPct: 69.5, yPct: 28 },
        { xPct: 89, yPct: 50 },
      ];
      return nodes.map((node, index) => ({
        ...node,
        index,
        xPct: coords[index].xPct,
        yPct: coords[index].yPct,
      }));
    }

    // 8-node full-duplex snake topology: top L->R (0..3), bottom R->L (4..7)
    const coords = [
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
      xPct: coords[index]?.xPct ?? 50,
      yPct: coords[index]?.yPct ?? 50,
    }));
  });

  readonly wires = computed<WireSegment[]>(() => {
    const nodes = this.positionedNodes();
    const isCompact = nodes.length === 5;
    const w = 1000;
    const h = isCompact ? 250 : 320;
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
      if (!isCompact && i === 3) {
        // Right-side U-turn curve connecting node 3 right edge down to node 4 right edge
        const sx = ax + halfX;
        const ex = bx + halfX + 4;
        const pullX = Math.min(986, sx + 52);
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
