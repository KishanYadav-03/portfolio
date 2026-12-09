import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  Mic,
  FileSearch,
  LayoutGrid,
  Layers,
  Server,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ServiceItem, ServiceVisualType } from '../../core/models/portfolio.models';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="services" class="section-block services-section" aria-labelledby="services-heading">
      <div class="site-container">
        <div class="services-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">03 / CAPABILITIES &amp; SOLUTIONS</span>
              <span class="quest-badge">5 CORE ENGINEERING DOMAINS</span>
            </div>
            <h2 id="services-heading" class="heading-section mt-4">
              Capabilities Built Around <span class="text-accent-cobalt">Real Business Outcomes.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Structured across demonstrated project architectures and core engineering solution capabilities —
            from low-latency Voice AI and RAG pipelines to enterprise web applications.
          </p>
        </div>

        <!-- Asymmetric Bento Grid: 2 Wide AI Flagships (6 cols on 6-col grid) + 3 Foundation Modules (2 cols each -> balanced 6-col grid!) -->
        <div class="services-bento mt-12">
          @for (service of services; track service.id; let idx = $index) {
            <article
              class="service-tile"
              [class.service-tile--wide]="service.span === 'wide'"
              [attr.data-visual]="service.visualType"
              appReveal
              [revealDelay]="idx * 55"
            >
              <!-- Custom Animated Vector Illustration -->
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
                        <div class="convo-bubble convo-user">"Check 10:30 AM slot or transfer to staff."</div>
                        <div class="convo-bubble convo-ai">Voice Agent: "10:30 AM is open — confirming..."</div>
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
                        <span class="font-mono-tech text-[10px] text-cyan-800 font-semibold">GROUNDED ANSWER</span>
                        <span class="doc-line doc-line--cyan w-full mt-1"></span>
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
                  @case ('saas') {
                    <div class="vis-saas">
                      <div class="tenant-row">
                        <span class="tenant-pill active">Tenant / RBAC</span>
                        <span class="tenant-pill">Auth + Permissions</span>
                      </div>
                      <div class="saas-lanes">
                        <span class="lane-bar"><i class="w-4/5"></i></span>
                        <span class="lane-bar"><i class="w-3/5"></i></span>
                      </div>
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
                        <span class="api-path">/ws/audiosocket</span>
                        <span class="api-status">LIVE</span>
                      </div>
                      <div class="api-row">
                        <span class="http-verb verb-db">QUEUE</span>
                        <span class="api-path">celery + redis + postgres</span>
                        <span class="api-status">SYNC</span>
                      </div>
                    </div>
                  }
                }
              </div>

              <div class="tile-body">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="tile-meta">
                    <span class="tile-icon">
                      <lucide-icon [img]="getIcon(service.visualType)" class="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span class="font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                      0{{ idx + 1 }} • {{ service.tag }}
                    </span>
                  </div>
                  <span
                    class="status-tag"
                    [class.status-tag--demo]="service.demonstratedStatus === 'Demonstrated in Systems'"
                  >
                    {{ service.demonstratedStatus }}
                  </span>
                </div>

                <h3 class="heading-card mt-3.5">{{ service.title }}</h3>
                <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                  {{ service.description }}
                </p>

                <div class="problem-note mt-3">
                  <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Challenge Solved:
                  </span>
                  <span class="text-xs text-slate-600 ml-1">{{ service.businessProblem }}</span>
                </div>

                <ul class="cap-list mt-4" role="list">
                  @for (cap of getVisibleCapabilities(service); track cap) {
                    <li class="cap-chip">
                      <lucide-icon [img]="checkIcon" class="w-3.5 h-3.5 text-blue-600 shrink-0" aria-hidden="true" />
                      <span>{{ cap }}</span>
                    </li>
                  }
                </ul>

                <div class="flex flex-wrap gap-1.5 mt-4">
                  @for (tech of service.technologies.slice(0, 6); track tech) {
                    <span class="tech-pill">{{ tech }}</span>
                  }
                </div>

                <div class="tile-actions mt-5">
                  <div class="flex flex-wrap items-center gap-3">
                    @if (service.capabilities.length > 4) {
                      <button
                        type="button"
                        class="expand-btn"
                        (click)="toggleExpand(service.id)"
                        [attr.aria-expanded]="isExpanded(service.id)"
                      >
                        <span>{{ isExpanded(service.id) ? 'Fewer details' : 'Expand details' }}</span>
                        <lucide-icon
                          [img]="chevronIcon"
                          class="w-3.5 h-3.5 transition-transform"
                          [class.rotate-180]="isExpanded(service.id)"
                          aria-hidden="true"
                        />
                      </button>
                    }

                    @if (service.relatedProjectSlugs[0]; as relSlug) {
                      <a [routerLink]="['/work', relSlug]" class="rel-link">
                        Case Study ↗
                      </a>
                    }
                  </div>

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
        background: var(--color-surface);
        border-top: 1px solid var(--color-border);
        border-bottom: 1px solid var(--color-border);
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
        gap: 1.5rem;
        align-items: stretch;
      }

      @media (min-width: 768px) {
        .services-bento {
          grid-template-columns: repeat(6, 1fr);
        }

        .service-tile {
          grid-column: span 3;
        }

        .service-tile--wide {
          grid-column: span 6;
        }
      }

      @media (min-width: 1180px) {
        .service-tile {
          grid-column: span 2;
        }

        .service-tile--wide {
          grid-column: span 3;
        }
      }

      .service-tile {
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 1.5rem;
        border-radius: var(--radius-lg);
        background: var(--color-card);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        transition:
          transform 240ms var(--ease-out-expo),
          box-shadow 240ms var(--ease-out-expo),
          border-color 240ms ease;

        &:hover {
          transform: translateY(-3px);
          border-color: rgba(37, 99, 235, 0.24);
          box-shadow: var(--shadow-md);
        }
      }

      .tile-body {
        display: flex;
        flex-direction: column;
        flex: 1;
      }

      .tile-visual {
        margin-bottom: 1.25rem;
        padding: 0.9rem 1rem;
        border-radius: 12px;
        background: linear-gradient(145deg, #f8fafc 0%, #f1f5f9 100%);
        border: 1px solid rgba(15, 23, 42, 0.06);
        height: 130px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .vis-voice { width: 100%; display: flex; flex-direction: column; gap: 0.65rem; }
      .voice-bars { display: flex; align-items: center; justify-content: center; gap: 5px; height: 34px; }
      .voice-bar {
        width: 4px;
        height: var(--h, 24px);
        border-radius: 9999px;
        background: linear-gradient(180deg, #2563eb, #4f46e5);
        animation: waveBar 1.3s ease-in-out var(--d, 0ms) infinite;
      }
      .voice-convo { display: flex; flex-wrap: wrap; gap: 0.45rem; justify-content: space-between; }
      .convo-bubble {
        padding: 0.26rem 0.56rem;
        border-radius: 8px;
        font-family: var(--font-mono);
        font-size: 0.63rem;
        border: 1px solid rgba(15, 23, 42, 0.08);
      }
      .convo-user { background: #ffffff; color: #475569; }
      .convo-ai { background: #eff6ff; color: #1d4ed8; font-weight: 500; border-color: rgba(37, 99, 235, 0.16); }

      .vis-rag { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
      .rag-doc, .rag-answer {
        flex: 1; padding: 0.58rem; border-radius: 8px; background: #ffffff; border: 1px solid rgba(15, 23, 42, 0.08);
        display: flex; flex-direction: column; gap: 0.34rem;
      }
      .doc-line { height: 4px; border-radius: 9999px; background: #cbd5e1; display: block; }
      .doc-line--cyan { background: #0891b2; opacity: 0.45; }
      .rag-vectors { display: grid; grid-template-columns: repeat(3, 8px); gap: 5px; }
      .vec-dot { width: 8px; height: 8px; border-radius: 9999px; background: #4f46e5; opacity: 0.78; animation: pulseGlow 2.4s ease-in-out infinite; }
      .rag-arrow { color: #94a3b8; font-family: var(--font-mono); font-weight: 600; font-size: 0.8rem; }

      .vis-fullstack { position: relative; width: 100%; height: 92px; }
      .browser-layer { position: absolute; border-radius: 10px; border: 1px solid rgba(15, 23, 42, 0.09); }
      .browser-back { top: 0; left: 8%; right: 16%; bottom: 14px; background: rgba(37, 99, 235, 0.07); }
      .browser-front { top: 14px; left: 16%; right: 8%; bottom: 0; background: #ffffff; padding: 0.5rem 0.7rem; box-shadow: 0 8px 18px -6px rgba(15, 23, 42, 0.08); }
      .browser-dots {
        display: flex; gap: 4px; margin-bottom: 0.45rem;
        span { width: 6px; height: 6px; border-radius: 9999px; background: rgba(15, 23, 42, 0.2); }
      }
      .browser-metrics { display: grid; grid-template-columns: 1fr 1fr 1.3fr; gap: 0.45rem; height: 40px; }
      .metric-block { border-radius: 6px; background: #f1f5f9; }
      .metric-chart {
        border-radius: 6px; background: #eff6ff; display: flex; align-items: flex-end; gap: 4px; padding: 5px;
        span {
          flex: 1; border-radius: 2px; background: #2563eb;
          &:nth-child(1) { height: 40%; opacity: 0.45; }
          &:nth-child(2) { height: 75%; opacity: 0.7; }
          &:nth-child(3) { height: 55%; opacity: 0.55; }
          &:nth-child(4) { height: 90%; }
        }
      }

      .vis-saas { width: 100%; display: flex; flex-direction: column; gap: 0.65rem; }
      .tenant-row { display: flex; flex-wrap: wrap; gap: 0.4rem; }
      .tenant-pill {
        padding: 0.24rem 0.55rem; border-radius: 7px; font-family: var(--font-mono); font-size: 0.63rem;
        background: #ffffff; border: 1px solid rgba(15, 23, 42, 0.08); color: #475569;
        &.active { background: #eff6ff; color: #1d4ed8; border-color: rgba(37, 99, 235, 0.2); font-weight: 600; }
      }
      .saas-lanes { display: flex; flex-direction: column; gap: 0.4rem; }
      .lane-bar {
        display: block; height: 10px; border-radius: 9999px; background: #ffffff; border: 1px solid rgba(15, 23, 42, 0.07); padding: 2px;
        i { display: block; height: 100%; border-radius: 9999px; background: linear-gradient(90deg, #2563eb, #0891b2); }
      }

      .vis-backend { width: 100%; display: flex; flex-direction: column; gap: 0.4rem; }
      .api-row {
        display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.3rem 0.58rem;
        border-radius: 7px; background: #ffffff; border: 1px solid rgba(15, 23, 42, 0.07); font-family: var(--font-mono); font-size: 0.64rem;
      }
      .http-verb { color: #0891b2; font-weight: 600; }
      .verb-ws { color: #4f46e5; }
      .verb-db { color: #2563eb; }
      .api-path { color: #475569; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .api-status { color: #059669; font-weight: 600; }

      .tile-meta { display: flex; align-items: center; gap: 0.55rem; }
      .tile-icon {
        width: 28px; height: 28px; border-radius: 8px;
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.16);
        color: #2563eb; display: grid; place-items: center;
      }

      .status-tag {
        font-family: var(--font-mono);
        font-size: 0.61rem;
        font-weight: 600;
        padding: 0.16rem 0.5rem;
        border-radius: 9999px;
        background: #f1f5f9;
        color: #475569;
        border: 1px solid rgba(15, 23, 42, 0.08);
      }

      .status-tag--demo {
        background: rgba(5, 150, 105, 0.08);
        color: #065f46;
        border-color: rgba(5, 150, 105, 0.22);
      }

      .problem-note {
        padding: 0.55rem 0.75rem;
        border-left: 2px solid rgba(37, 99, 235, 0.35);
        background: #f8fafc;
        border-radius: 0 8px 8px 0;
      }

      .cap-list {
        list-style: none; padding: 0; margin: 1rem 0 0;
        display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 0.45rem 0.75rem;
      }
      .cap-chip { display: flex; align-items: center; gap: 0.45rem; font-size: 0.81rem; color: var(--color-text-secondary); }

      .tile-actions {
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
        gap: 0.75rem; margin-top: auto; padding-top: 1rem; border-top: 1px solid rgba(15, 23, 42, 0.07);
      }

      .expand-btn {
        display: inline-flex; align-items: center; gap: 0.3rem; background: transparent; border: none;
        padding: 0.2rem 0; font-family: var(--font-mono); font-size: 0.71rem; font-weight: 500;
        color: var(--color-text-muted); cursor: pointer;
        &:hover { color: #0f172a; }
      }

      .rel-link {
        font-family: var(--font-mono);
        font-size: 0.71rem;
        font-weight: 600;
        color: #2563eb;
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }
      }

      .service-cta {
        display: inline-flex; align-items: center; gap: 0.38rem; padding: 0.44rem 0.88rem;
        border-radius: 9999px; background: #f8fafc; border: 1px solid rgba(15, 23, 42, 0.12);
        font-family: var(--font-display); font-size: 0.8rem; font-weight: 600; color: #0f172a; cursor: pointer;
        transition: background 180ms ease, color 180ms ease, border-color 180ms ease;

        &:hover {
          background: #0f172a;
          border-color: #0f172a;
          color: #ffffff;
        }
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
    { id: 1, h: '14px', d: '0ms' },
    { id: 2, h: '28px', d: '120ms' },
    { id: 3, h: '20px', d: '220ms' },
    { id: 4, h: '32px', d: '80ms' },
    { id: 5, h: '24px', d: '300ms' },
    { id: 6, h: '32px', d: '160ms' },
    { id: 7, h: '18px', d: '260ms' },
    { id: 8, h: '26px', d: '60ms' },
    { id: 9, h: '16px', d: '180ms' },
  ];

  getIcon(type: ServiceVisualType) {
    const map = {
      voice: Mic,
      rag: FileSearch,
      fullstack: LayoutGrid,
      saas: Layers,
      backend: Server,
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
