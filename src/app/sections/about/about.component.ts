import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, MapPin, Globe, Layers, Cpu, CheckCircle2 } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="about" class="section-block about-section" aria-labelledby="about-heading">
      <div class="site-container about-grid">
        <!-- Editorial Biography & Supporting Highlights -->
        <div class="about-copy" appReveal>
          <div class="flex flex-wrap items-center gap-3">
            <span class="section-kicker">{{ profile.aboutLabel }}</span>
            <span class="quest-badge">{{ profile.experienceLabel }}</span>
          </div>

          <h2 id="about-heading" class="heading-section mt-4">
            <span class="block">{{ profile.aboutHeading[0] }}</span>
            <span class="block text-accent-muted">{{ profile.aboutHeading[1] }}</span>
          </h2>

          <div class="about-paragraphs mt-6">
            @for (paragraph of profile.aboutParagraphs; track paragraph) {
              <p class="text-body">{{ paragraph }}</p>
            }
          </div>

          <!-- Six Engineering Focus Highlights (Section 10) -->
          <ul class="highlights-grid mt-7" role="list">
            @for (highlight of profile.aboutHighlights; track highlight) {
              <li class="highlight-item">
                <lucide-icon [img]="checkIcon" class="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                <span>{{ highlight }}</span>
              </li>
            }
          </ul>

          <!-- Principal Identity Strip (Gracefully hides broken/unconfigured portrait) -->
          <div class="engineer-strip mt-8">
            <div class="engineer-avatar">
              @if (profile.photoUrl && !photoFailed()) {
                <img
                  [src]="profile.photoUrl"
                  [alt]="profile.photoAlt ?? profile.name"
                  class="w-full h-full object-cover"
                  loading="lazy"
                  (error)="photoFailed.set(true)"
                />
              } @else {
                <div class="avatar-emblem" aria-hidden="true">
                  <lucide-icon [img]="cpuIcon" class="w-5 h-5 text-blue-600" />
                  <span class="avatar-live-dot"></span>
                </div>
              }
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-display font-semibold text-slate-950 text-base tracking-tight">
                  {{ profile.name }}
                </div>
                <span class="studio-pill">{{ profile.experienceLabel }}</span>
              </div>
              <div class="text-sm text-slate-600 mt-0.5">{{ profile.title }}</div>
              <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2.5 text-xs font-mono-tech text-slate-500">
                <span class="inline-flex items-center gap-1.5">
                  <lucide-icon [img]="pinIcon" class="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                  {{ profile.location }}
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <lucide-icon [img]="globeIcon" class="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  {{ profile.workingModel }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Frameless Interactive Discipline Orbit -->
        <div class="about-orbital-panel" appReveal [revealDelay]="120">
          <div class="orbital-header">
            <span class="font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Engineering Core • Select A Discipline
            </span>
            <span class="font-mono-tech text-[11px] text-blue-600 font-medium">
              Optional Explorer
            </span>
          </div>

          <div class="orbital-stage" role="group" aria-label="Connected engineering disciplines">
            <div class="orbit-aura" aria-hidden="true"></div>
            <div class="orbit-ring orbit-ring-outer" aria-hidden="true"></div>
            <div class="orbit-ring orbit-ring-inner" aria-hidden="true"></div>

            <svg class="orbit-lines" viewBox="0 0 400 400" aria-hidden="true">
              @for (node of positionedNodes; track node.id) {
                <line
                  x1="200"
                  y1="200"
                  [attr.x2]="node.svgX"
                  [attr.y2]="node.svgY"
                  [attr.stroke]="selectedId() === node.id ? '#2563EB' : '#0F172A'"
                  [attr.stroke-opacity]="selectedId() === node.id ? 0.55 : 0.1"
                  [attr.stroke-width]="selectedId() === node.id ? 2 : 1"
                  [attr.stroke-dasharray]="selectedId() === node.id ? 'none' : '4 4'"
                />
              }
            </svg>

            <div class="orbit-center">
              <lucide-icon [img]="cpuIcon" class="w-5 h-5 text-blue-600" aria-hidden="true" />
              <span class="font-mono-tech text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-800 mt-1.5">
                AI CORE
              </span>
            </div>

            @for (node of positionedNodes; track node.id) {
              <button
                type="button"
                class="orbit-node"
                [class.orbit-node--active]="selectedId() === node.id"
                [style.left.%]="node.leftPct"
                [style.top.%]="node.topPct"
                (click)="selectNode(node.id, true)"
                (mouseenter)="selectNode(node.id, false)"
                [attr.aria-pressed]="selectedId() === node.id"
              >
                <span class="orbit-node-dot" [attr.data-accent]="node.accent"></span>
                <span>{{ node.label }}</span>
              </button>
            }
          </div>

          <div class="orbital-readout" aria-live="polite">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 font-display font-semibold text-slate-950 text-sm">
                <lucide-icon [img]="layersIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                {{ activeNode().label }}
              </span>
              <span class="font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/80">
                Core Discipline
              </span>
            </div>
            <p class="text-sm text-slate-600 mt-2 mb-0 leading-relaxed">
              {{ activeNode().summary }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .about-section {
        background: var(--color-bg-primary);
      }

      .about-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 3.25rem;
        align-items: center;
      }

      @media (min-width: 1024px) {
        .about-grid {
          grid-template-columns: 1.05fr 0.95fr;
          gap: 4.5rem;
        }
      }

      .about-paragraphs {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        p {
          margin: 0;
        }
      }

      .highlights-grid {
        list-style: none;
        padding: 0;
        margin: 1.5rem 0 0;
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.6rem 1.25rem;
      }

      @media (min-width: 640px) {
        .highlights-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      .highlight-item {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        font-size: 0.9rem;
        font-weight: 500;
        color: #1e293b;
      }

      .engineer-strip {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1.1rem 1.25rem;
        border-radius: var(--radius-md);
        background: var(--color-card);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      .engineer-avatar {
        position: relative;
        width: 54px;
        height: 54px;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid rgba(37, 99, 235, 0.2);
        background: linear-gradient(135deg, #eff6ff, #f5f3ff);
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .avatar-emblem {
        position: relative;
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
      }

      .avatar-live-dot {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #059669;
        box-shadow: 0 0 0 2px #ffffff;
      }

      .studio-pill {
        font-family: var(--font-mono);
        font-size: 0.65rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #2563eb;
        background: rgba(37, 99, 235, 0.08);
        padding: 0.2rem 0.58rem;
        border-radius: 9999px;
      }

      .about-orbital-panel {
        position: relative;
        padding: 1.65rem;
        border-radius: var(--radius-lg);
        background: rgba(255, 255, 255, 0.78);
        backdrop-filter: blur(12px);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-md);
      }

      .orbital-header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.75rem;
      }

      .orbital-stage {
        position: relative;
        width: 100%;
        max-width: 400px;
        aspect-ratio: 1;
        margin-inline: auto;
      }

      .orbit-aura {
        position: absolute;
        inset: 18%;
        border-radius: 9999px;
        background: radial-gradient(circle, rgba(37, 99, 235, 0.09) 0%, rgba(79, 70, 229, 0.04) 55%, transparent 72%);
        pointer-events: none;
      }

      .orbit-ring {
        position: absolute;
        border-radius: 9999px;
        border: 1px dashed rgba(15, 23, 42, 0.14);
        pointer-events: none;
      }

      .orbit-ring-outer {
        inset: 11%;
        animation: orbitSpin 56s linear infinite;
      }

      .orbit-ring-inner {
        inset: 28%;
        border-style: solid;
        border-color: rgba(37, 99, 235, 0.18);
      }

      .orbit-lines {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      .orbit-center {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 88px;
        height: 88px;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid rgba(37, 99, 235, 0.25);
        box-shadow: 0 10px 28px -8px rgba(37, 99, 235, 0.22);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 2;
      }

      .orbit-node {
        position: absolute;
        transform: translate(-50%, -50%);
        z-index: 3;
        display: inline-flex;
        align-items: center;
        gap: 0.42rem;
        padding: 0.44rem 0.82rem;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid rgba(15, 23, 42, 0.11);
        box-shadow: var(--shadow-sm);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 500;
        color: #1e293b;
        cursor: pointer;
        white-space: nowrap;
        transition:
          transform 180ms var(--ease-out-expo),
          background 180ms ease,
          border-color 180ms ease,
          box-shadow 180ms ease,
          color 180ms ease;

        &:hover,
        &.orbit-node--active {
          color: #ffffff;
          background: #0f172a;
          border-color: #0f172a;
          box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.35);
          transform: translate(-50%, -50%) scale(1.05);

          .orbit-node-dot {
            background: #60a5fa;
          }
        }
      }

      .orbit-node-dot {
        width: 6px;
        height: 6px;
        border-radius: 9999px;
        background: var(--color-accent-primary);

        &[data-accent='cyan'] { background: var(--color-accent-cyan); }
        &[data-accent='secondary'] { background: var(--color-accent-secondary); }
      }

      .orbital-readout {
        margin-top: 1rem;
        padding: 1rem 1.15rem;
        border-radius: 12px;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
      }
    `,
  ],
})
export class AboutSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly game = inject(GameStateService);

  readonly profile = this.data.profile;
  readonly pinIcon = MapPin;
  readonly globeIcon = Globe;
  readonly layersIcon = Layers;
  readonly cpuIcon = Cpu;
  readonly checkIcon = CheckCircle2;

  readonly selectedId = signal(this.profile.orbitalNodes[2]?.id ?? 'ai');
  readonly photoFailed = signal(false);

  readonly positionedNodes = this.profile.orbitalNodes.map((node, index, list) => {
    const angle = ((index / list.length) * Math.PI * 2) - Math.PI / 2;
    const radiusPct = 37;
    const leftPct = 50 + radiusPct * Math.cos(angle);
    const topPct = 50 + radiusPct * Math.sin(angle);
    return {
      ...node,
      leftPct: Number(leftPct.toFixed(2)),
      topPct: Number(topPct.toFixed(2)),
      svgX: Math.round(leftPct * 4),
      svgY: Math.round(topPct * 4),
    };
  });

  readonly activeNode = computed(
    () =>
      this.profile.orbitalNodes.find((n) => n.id === this.selectedId()) ??
      this.profile.orbitalNodes[0]
  );

  selectNode(id: string, awardXp: boolean): void {
    this.selectedId.set(id);
    if (awardXp) {
      this.game.addXp(10);
    }
  }
}
