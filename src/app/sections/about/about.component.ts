import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, MapPin, Globe, Layers, Cpu } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { KyMonogramComponent } from '../../shared/components/ky-monogram/ky-monogram.component';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RevealOnScrollDirective, KyMonogramComponent],
  template: `
    <section id="about" class="section-block about-section" aria-labelledby="about-heading">
      <div class="site-container about-grid">
        <!-- Character Lore & Stats -->
        <div class="about-copy" appReveal>
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="quest-badge">CHARACTER SHEET</span>
            <span class="section-kicker">{{ profile.aboutLabel }}</span>
          </div>

          <h2 id="about-heading" class="heading-section mt-4">
            <span class="block">{{ profile.aboutHeading[0] }}</span>
            <span class="block text-gradient">{{ profile.aboutHeading[1] }}</span>
          </h2>

          <div class="about-paragraphs mt-6">
            @for (paragraph of profile.aboutParagraphs; track paragraph) {
              <p class="text-body">{{ paragraph }}</p>
            }
          </div>

          <!-- RPG Character Card -->
          <div class="engineer-badge mt-7">
            <div class="engineer-avatar">
              @if (profile.photoUrl) {
                <img
                  [src]="profile.photoUrl"
                  [alt]="profile.photoAlt ?? profile.name"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              } @else {
                <div class="avatar-monogram" aria-hidden="true">
                  <app-ky-monogram [size]="36" />
                </div>
              }
            </div>
            <div class="min-w-0 flex-1">
              <div class="font-display font-bold text-slate-900 text-base">
                {{ profile.name }}
              </div>
              <div class="text-sm text-slate-600 mt-0.5">{{ profile.title }}</div>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs font-mono-tech text-blue-700 font-semibold">
                <span class="inline-flex items-center gap-1.5">
                  <lucide-icon [img]="pinIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  Server: {{ profile.location }}
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <lucide-icon [img]="globeIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  Mode: Remote Co-op
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive Skill Tree Orbit -->
        <div class="about-orbital-panel" appReveal [revealDelay]="120">
          <div class="orbital-header">
            <span class="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
              SKILL TREE REACTOR
            </span>
            <span class="quest-badge">CLICK A NODE (+10 XP)</span>
          </div>

          <div class="orbital-stage" role="group" aria-label="Connected engineering disciplines">
            <div class="orbit-ring orbit-ring-outer" aria-hidden="true"></div>
            <div class="orbit-ring orbit-ring-inner" aria-hidden="true"></div>

            <svg class="orbit-lines" viewBox="0 0 400 400" aria-hidden="true">
              @for (node of positionedNodes; track node.id) {
                <line
                  x1="200"
                  y1="200"
                  [attr.x2]="node.svgX"
                  [attr.y2]="node.svgY"
                  [attr.stroke]="selectedId() === node.id ? '#3B66F5' : '#0F172A'"
                  [attr.stroke-opacity]="selectedId() === node.id ? 0.9 : 0.22"
                  [attr.stroke-width]="selectedId() === node.id ? 2.5 : 1.5"
                  stroke-dasharray="5 4"
                />
              }
            </svg>

            <div class="orbit-center">
              <lucide-icon [img]="cpuIcon" class="w-6 h-6 text-blue-600" aria-hidden="true" />
              <span class="font-mono-tech text-[10px] font-bold tracking-[0.12em] uppercase text-slate-900 mt-1">
                KY CORE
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
              <span class="inline-flex items-center gap-2 font-display font-bold text-slate-900">
                <lucide-icon [img]="layersIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                {{ activeNode().label }}
              </span>
              <span class="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                EQUIPPED
              </span>
            </div>
            <p class="text-sm text-slate-700 mt-2 mb-0 leading-relaxed">
              {{ activeNode().summary }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .about-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: center;
      }

      @media (min-width: 1024px) {
        .about-grid {
          grid-template-columns: 1.05fr 0.95fr;
          gap: 3.75rem;
        }
      }

      .about-paragraphs {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;

        p {
          margin: 0;
        }
      }

      .engineer-badge {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem 1.15rem;
        border-radius: 14px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 5px 5px 0px #0f172a;
      }

      .engineer-avatar {
        width: 58px;
        height: 58px;
        border-radius: 10px;
        overflow: hidden;
        border: 2px solid #0f172a;
        background: #fef3c7;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .about-orbital-panel {
        position: relative;
        padding: 1.5rem;
        border-radius: 20px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        box-shadow: 7px 7px 0px #0f172a;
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
        max-width: 410px;
        aspect-ratio: 1;
        margin-inline: auto;
      }

      .orbit-ring {
        position: absolute;
        border-radius: 9999px;
        border: 1.5px dashed rgba(15, 23, 42, 0.2);
        pointer-events: none;
      }

      .orbit-ring-outer {
        inset: 11%;
        animation: orbitSpin 50s linear infinite;
      }

      .orbit-ring-inner {
        inset: 28%;
        border-style: solid;
        border-color: rgba(59, 102, 245, 0.3);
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
        width: 98px;
        height: 98px;
        border-radius: 9999px;
        background: #fef3c7;
        border: 2.5px solid #0f172a;
        box-shadow: 4px 4px 0px #0f172a;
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
        padding: 0.44rem 0.78rem;
        border-radius: 9999px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        font-weight: 600;
        color: #0f172a;
        cursor: pointer;
        white-space: nowrap;
        transition: transform 150ms ease, background 150ms ease, box-shadow 150ms ease;

        &:hover,
        &.orbit-node--active {
          color: #ffffff;
          background: #3b66f5;
          box-shadow: 4px 4px 0px #0f172a;
          transform: translate(-50%, -50%) scale(1.06);

          .orbit-node-dot {
            background: #fef08a;
          }
        }
      }

      .orbit-node-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: var(--color-accent-primary);

        &[data-accent='cyan'] { background: var(--color-accent-cyan); }
        &[data-accent='secondary'] { background: var(--color-accent-secondary); }
      }

      .orbital-readout {
        margin-top: 1rem;
        padding: 1rem 1.1rem;
        border-radius: 12px;
        background: #eff2f8;
        border: 2px solid #0f172a;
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

  readonly selectedId = signal(this.profile.orbitalNodes[2]?.id ?? 'ai');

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
