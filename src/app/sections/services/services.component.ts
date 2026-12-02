import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import {
  LucideAngularModule,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  Mic,
  FileSearch,
  LayoutGrid,
  Workflow,
  Server,
  AudioWaveform,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ServiceItem, ServiceVisualType } from '../../core/models/portfolio.models';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="services" class="section-block services-section" aria-labelledby="services-heading">
      <div class="site-container">
        <div class="services-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="quest-badge">ABILITY DECK</span>
              <span class="section-kicker">02 / WHAT I DO</span>
            </div>
            <h2 id="services-heading" class="heading-section mt-4">
              Intelligence Meets <span class="text-gradient">Engineering.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Equip your team with specialized engineering power-ups across conversational AI,
            full-stack products, and real-time voice systems.
          </p>
        </div>

        <div class="services-bento mt-10">
          @for (service of services; track service.id; let idx = $index) {
            <article
              class="service-tile"
              [attr.data-visual]="service.visualType"
              appReveal
              [revealDelay]="idx * 55"
            >
              <!-- Custom Animated Game Visual per Power-Up -->
              <div class="tile-visual" aria-hidden="true">
                @switch (service.visualType) {
                  @case ('voice') {
                    <div class="vis-voice">
                      <div class="voice-bars">
                        @for (bar of voiceBars; track bar.id) {
                          <span
                            class="voice-bar"
                            [style.--h]="bar.h"
                            [style.--d]="bar.d"
                          ></span>
                        }
                      </div>
                      <div class="voice-convo">
                        <div class="convo-bubble convo-user">"Need an appointment tomorrow morning."</div>
                        <div class="convo-bubble convo-ai">AI Agent: "Checking Dr. Sharma's 10:30 AM slot..."</div>
                      </div>
                    </div>
                  }
                  @case ('rag') {
                    <div class="vis-rag">
                      <div class="rag-doc">
                        <span class="doc-line w-4/5"></span>
                        <span class="doc-line w-3/5"></span>
                        <span class="doc-line w-2/3"></span>
                      </div>
                      <div class="rag-arrow">→</div>
                      <div class="rag-vectors">
                        @for (dot of [1,2,3,4,5,6]; track dot) {
                          <span class="vec-dot"></span>
                        }
                      </div>
                      <div class="rag-arrow">→</div>
                      <div class="rag-answer">
                        <span class="font-mono-tech text-[10px] text-cyan-800 font-bold">CITED ANSWER</span>
                        <span class="doc-line w-full mt-1"></span>
                      </div>
                    </div>
                  }
                  @case ('fullstack') {
                    <div class="vis-fullstack">
                      <div class="browser-layer browser-back"></div>
                      <div class="browser-layer browser-front">
                        <div class="browser-dots">
                          <span></span><span></span><span></span>
                        </div>
                        <div class="browser-metrics">
                          <div class="metric-block"></div>
                          <div class="metric-block"></div>
                          <div class="metric-chart">
                            <span></span><span></span><span></span><span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                  @case ('automation') {
                    <div class="vis-automation">
                      <span class="auto-node">Event</span>
                      <span class="auto-link"></span>
                      <span class="auto-node auto-node--accent">AI Router</span>
                      <span class="auto-link"></span>
                      <span class="auto-node">CRM / API</span>
                    </div>
                  }
                  @case ('backend') {
                    <div class="vis-backend">
                      <div class="api-row">
                        <span class="http-verb">POST</span>
                        <span class="api-path">/v1/agents/stream</span>
                        <span class="api-status">200 OK</span>
                      </div>
                      <div class="api-row">
                        <span class="http-verb verb-ws">WSS</span>
                        <span class="api-path">/ws/audio-socket</span>
                        <span class="api-status">LIVE</span>
                      </div>
                      <div class="api-row">
                        <span class="http-verb verb-db">SQL</span>
                        <span class="api-path">pgvector + redis cache</span>
                        <span class="api-status">SYNC</span>
                      </div>
                    </div>
                  }
                  @case ('speech') {
                    <div class="vis-speech">
                      <div class="speaker-track">
                        <span class="speaker-tag spk-a">Agent</span>
                        <div class="track-segments">
                          <span class="seg seg-a w-1/3"></span>
                          <span class="seg seg-a w-1/4 ml-12"></span>
                        </div>
                      </div>
                      <div class="speaker-track">
                        <span class="speaker-tag spk-b">Caller</span>
                        <div class="track-segments">
                          <span class="seg seg-b w-2/5 ml-10"></span>
                          <span class="seg seg-b w-1/4 ml-4"></span>
                        </div>
                      </div>
                      <div class="speech-insights">
                        <span>Diarization</span>
                        <span>QA Rubric</span>
                        <span>PDF Summary</span>
                      </div>
                    </div>
                  }
                }
              </div>

              <div class="tile-body">
                <div class="tile-meta">
                  <span class="tile-icon">
                    <lucide-icon [img]="getIcon(service.visualType)" class="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span class="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700">
                    SKILL 0{{ idx + 1 }} • {{ service.tag }}
                  </span>
                </div>

                <h3 class="heading-card mt-3">{{ service.title }}</h3>
                <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                  {{ service.description }}
                </p>

                <ul class="cap-list mt-4" role="list">
                  @for (cap of getVisibleCapabilities(service); track cap) {
                    <li class="cap-chip">
                      <lucide-icon [img]="checkIcon" class="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>{{ cap }}</span>
                    </li>
                  }
                </ul>

                <div class="tile-actions mt-5">
                  @if (service.capabilities.length > 4) {
                    <button
                      type="button"
                      class="expand-btn"
                      (click)="toggleExpand(service.id)"
                      [attr.aria-expanded]="isExpanded(service.id)"
                    >
                      <span>{{ isExpanded(service.id) ? 'Fewer specs' : 'Inspect all specs' }}</span>
                      <lucide-icon
                        [img]="chevronIcon"
                        class="w-3.5 h-3.5 transition-transform"
                        [class.rotate-180]="isExpanded(service.id)"
                        aria-hidden="true"
                      />
                    </button>
                  }

                  <button
                    type="button"
                    class="service-cta"
                    (click)="requestService.emit(service)"
                  >
                    <span>{{ service.ctaLabel }}</span>
                    <lucide-icon [img]="arrowIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .services-section {
        background: #eff2f8;
        border-top: 2px solid #0f172a;
        border-bottom: 2px solid #0f172a;
      }

      .services-header {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .services-header {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .services-bento {
        display: grid;
        grid-template-columns: 1fr;
        grid-auto-rows: 1fr;
        gap: 1.35rem;
        align-items: stretch;
      }

      @media (min-width: 768px) {
        .services-bento {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1180px) {
        .services-bento {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .service-tile {
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 1.45rem;
        border-radius: 18px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 5px 5px 0px #0f172a;
        overflow: hidden;
        transition: transform 160ms ease, box-shadow 160ms ease;

        &:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0px #3b66f5;
        }
      }

      .tile-body {
        display: flex;
        flex-direction: column;
        flex: 1;
      }

      .tile-visual {
        margin-bottom: 1.25rem;
        padding: 0.95rem;
        border-radius: 12px;
        background: #faf9f5;
        border: 2px solid #0f172a;
        height: 138px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .vis-voice { width: 100%; display: flex; flex-direction: column; gap: 0.75rem; }
      .voice-bars { display: flex; align-items: center; justify-content: center; gap: 5px; height: 38px; }
      .voice-bar {
        width: 5px;
        height: var(--h, 24px);
        border-radius: 9999px;
        background: #3b66f5;
        border: 1px solid #0f172a;
        animation: waveBar 1.3s ease-in-out var(--d, 0ms) infinite;
      }
      .voice-convo { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: space-between; }
      .convo-bubble { padding: 0.32rem 0.6rem; border-radius: 7px; font-family: var(--font-mono); font-size: 0.68rem; border: 1.5px solid #0f172a; }
      .convo-user { background: #ffffff; color: #334155; }
      .convo-ai { background: #dbeafe; color: #1e3a8a; font-weight: 600; }

      .vis-rag { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
      .rag-doc, .rag-answer {
        flex: 1; padding: 0.6rem; border-radius: 8px; background: #ffffff; border: 1.5px solid #0f172a;
        display: flex; flex-direction: column; gap: 0.35rem;
      }
      .doc-line { height: 5px; border-radius: 9999px; background: #cbd5e1; display: block; }
      .rag-vectors { display: grid; grid-template-columns: repeat(3, 9px); gap: 5px; }
      .vec-dot { width: 9px; height: 9px; border-radius: 9999px; background: #7c3aed; border: 1px solid #0f172a; animation: pulseGlow 2.4s ease-in-out infinite; }
      .rag-arrow { color: #0f172a; font-family: var(--font-mono); font-weight: 700; }

      .vis-fullstack { position: relative; width: 100%; height: 96px; }
      .browser-layer { position: absolute; border-radius: 10px; border: 2px solid #0f172a; }
      .browser-back { top: 0; left: 6%; right: 16%; bottom: 16px; background: #dbeafe; }
      .browser-front { top: 14px; left: 14%; right: 6%; bottom: 0; background: #ffffff; padding: 0.5rem 0.7rem; }
      .browser-dots {
        display: flex; gap: 4px; margin-bottom: 0.45rem;
        span { width: 7px; height: 7px; border-radius: 9999px; background: #0f172a; }
      }
      .browser-metrics { display: grid; grid-template-columns: 1fr 1fr 1.3fr; gap: 0.45rem; height: 42px; }
      .metric-block { border-radius: 6px; background: #eff2f8; border: 1px solid #0f172a; }
      .metric-chart {
        border-radius: 6px; background: #fef3c7; border: 1px solid #0f172a; display: flex; align-items: flex-end; gap: 4px; padding: 5px;
        span {
          flex: 1; border-radius: 2px; background: #3b66f5;
          &:nth-child(1) { height: 40%; }
          &:nth-child(2) { height: 75%; }
          &:nth-child(3) { height: 55%; }
          &:nth-child(4) { height: 90%; }
        }
      }

      .vis-automation { width: 100%; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
      .auto-node { padding: 0.45rem 0.75rem; border-radius: 8px; background: #ffffff; border: 2px solid #0f172a; font-family: var(--font-mono); font-size: 0.7rem; font-weight: 600; color: #0f172a; }
      .auto-node--accent { background: #ddd6fe; color: #4c1d95; }
      .auto-link { flex: 1; max-width: 48px; height: 3px; background: #0f172a; }

      .vis-backend { width: 100%; display: flex; flex-direction: column; gap: 0.42rem; }
      .api-row {
        display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.34rem 0.6rem;
        border-radius: 6px; background: #ffffff; border: 1.5px solid #0f172a; font-family: var(--font-mono); font-size: 0.68rem;
      }
      .http-verb { color: #0891b2; font-weight: 700; }
      .verb-ws { color: #7c3aed; }
      .verb-db { color: #3b66f5; }
      .api-path { color: #334155; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .api-status { color: #059669; font-weight: 700; }

      .vis-speech { width: 100%; display: flex; flex-direction: column; gap: 0.55rem; }
      .speaker-track { display: flex; align-items: center; gap: 0.65rem; }
      .speaker-tag { width: 48px; font-family: var(--font-mono); font-size: 0.66rem; font-weight: 700; }
      .spk-a { color: #3b66f5; }
      .spk-b { color: #0891b2; }
      .track-segments { flex: 1; display: flex; align-items: center; height: 16px; border-radius: 6px; background: #ffffff; border: 1.5px solid #0f172a; padding-inline: 4px; }
      .seg { height: 8px; border-radius: 4px; }
      .seg-a { background: #3b66f5; }
      .seg-b { background: #0891b2; }
      .speech-insights {
        display: flex; gap: 0.45rem; flex-wrap: wrap;
        span { font-family: var(--font-mono); font-size: 0.64rem; font-weight: 600; padding: 0.18rem 0.5rem; border-radius: 6px; background: #fef3c7; border: 1px solid #0f172a; color: #0f172a; }
      }

      .tile-meta { display: flex; align-items: center; gap: 0.6rem; }
      .tile-icon {
        width: 32px; height: 32px; border-radius: 8px; background: #fef3c7; border: 1.5px solid #0f172a;
        color: #0f172a; display: grid; place-items: center;
      }

      .cap-list {
        list-style: none; padding: 0; margin: 1rem 0 0;
        display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 0.45rem 0.75rem;
      }
      .cap-chip { display: flex; align-items: center; gap: 0.45rem; font-size: 0.83rem; color: var(--color-text-secondary); }

      .tile-actions {
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
        gap: 0.75rem; margin-top: auto; padding-top: 1rem; border-top: 2px dashed rgba(15, 23, 42, 0.12);
      }

      .expand-btn {
        display: inline-flex; align-items: center; gap: 0.35rem; background: transparent; border: none;
        padding: 0.25rem 0; font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600;
        color: var(--color-text-secondary); cursor: pointer;
        &:hover { color: #0f172a; }
      }

      .service-cta {
        display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.46rem 0.9rem;
        border-radius: 8px; background: #dbeafe; border: 1.5px solid #0f172a; box-shadow: 2px 2px 0px #0f172a;
        font-family: var(--font-display); font-size: 0.82rem; font-weight: 700; color: #0f172a; cursor: pointer;
        &:hover { background: #bfdbfe; transform: translate(-1px, -1px); box-shadow: 3px 3px 0px #0f172a; }
      }
    `,
  ],
})
export class ServicesSectionComponent {
  @Output() requestService = new EventEmitter<ServiceItem>();

  private readonly data = inject(PortfolioDataService);
  readonly services = this.data.services;

  readonly arrowIcon = ArrowUpRight;
  readonly chevronIcon = ChevronDown;
  readonly checkIcon = CheckCircle2;

  readonly expandedIds = signal<Record<string, boolean>>({});

  readonly voiceBars = [
    { id: 1, h: '16px', d: '0ms' },
    { id: 2, h: '30px', d: '120ms' },
    { id: 3, h: '22px', d: '220ms' },
    { id: 4, h: '36px', d: '80ms' },
    { id: 5, h: '26px', d: '300ms' },
    { id: 6, h: '38px', d: '160ms' },
    { id: 7, h: '20px', d: '260ms' },
    { id: 8, h: '32px', d: '60ms' },
    { id: 9, h: '18px', d: '180ms' },
  ];

  getIcon(type: ServiceVisualType) {
    const map = {
      voice: Mic,
      rag: FileSearch,
      fullstack: LayoutGrid,
      automation: Workflow,
      backend: Server,
      speech: AudioWaveform,
    };
    return map[type];
  }

  isExpanded(id: string): boolean {
    return Boolean(this.expandedIds()[id]);
  }

  toggleExpand(id: string): void {
    this.expandedIds.update((curr) => ({ ...curr, [id]: !curr[id] }));
  }

  getVisibleCapabilities(service: ServiceItem): string[] {
    if (this.isExpanded(service.id) || service.capabilities.length <= 4) {
      return service.capabilities;
    }
    return service.capabilities.slice(0, 4);
  }
}
