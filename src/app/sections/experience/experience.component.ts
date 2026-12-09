import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, CheckCircle2, Layers } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="experience" class="section-block exp-section" aria-labelledby="experience-heading">
      <div class="site-container">
        <div class="exp-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">07 / ENGINEERING EVOLUTION</span>
              <span class="quest-badge">{{ profile.experienceLabel }}</span>
            </div>
            <h2 id="experience-heading" class="heading-section mt-4">
              The Evolution of an <span class="text-accent-cobalt">Engineer.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Progression across 5+ years from database-driven PHP and full-stack TypeScript architectures
            to Generative AI workflows and real-time voice telephony.
          </p>
        </div>

        <!-- Four-Stage Animated Engineering Journey -->
        <div class="exp-timeline mt-12">
          <div class="exp-spine" aria-hidden="true"></div>

          @for (stage of stages; track stage.id; let idx = $index) {
            <article
              class="exp-card"
              [class.exp-card--active]="selectedStageId() === stage.id"
              (click)="selectedStageId.set(stage.id)"
              appReveal
              [revealDelay]="idx * 60"
            >
              <div class="exp-node-header">
                <span class="exp-step-badge">{{ stage.step }}</span>
                <span class="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-700">
                  Stage {{ stage.step }}
                </span>
              </div>

              <h3 class="heading-card mt-3.5">{{ stage.title }}</h3>
              <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                {{ stage.summary }}
              </p>

              <ul class="exp-focus-list mt-4" role="list">
                @for (item of stage.focusAreas; track item) {
                  <li class="flex items-start gap-2 text-xs text-slate-700">
                    <lucide-icon [img]="checkIcon" class="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>

              <div class="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-100">
                @for (tech of stage.technologies; track tech) {
                  <span class="tech-pill">{{ tech }}</span>
                }
              </div>
            </article>
          }
        </div>

        <!-- Optional Stage Focus Strip -->
        <div class="exp-active-bar mt-6" appReveal>
          <div class="flex items-center gap-3">
            <span class="exp-active-icon">
              <lucide-icon [img]="layersIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
            </span>
            <div>
              <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-blue-700">
                Highlighted Stage • {{ activeStage().step }}
              </span>
              <div class="font-display font-semibold text-slate-950 text-base">
                {{ activeStage().title }}
              </div>
            </div>
          </div>
          <p class="text-sm text-slate-600 m-0 max-w-2xl">
            {{ activeStage().summary }}
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .exp-section {
        background: var(--color-surface);
        border-top: 1px solid var(--color-border);
        border-bottom: 1px solid var(--color-border);
      }

      .exp-header {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .exp-header {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .exp-timeline {
        position: relative;
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        align-items: stretch;
      }

      @media (min-width: 768px) {
        .exp-timeline {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (min-width: 1024px) {
        .exp-timeline {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.15rem;
        }
      }

      .exp-spine {
        display: none;
      }

      @media (min-width: 1024px) {
        .exp-spine {
          display: block;
          position: absolute;
          top: 2.35rem;
          left: 3rem;
          right: 3rem;
          height: 1px;
          background: linear-gradient(
            90deg,
            rgba(37, 99, 235, 0.18),
            rgba(14, 165, 233, 0.35),
            rgba(37, 99, 235, 0.18)
          );
          pointer-events: none;
          z-index: 0;
        }
      }

      .exp-card {
        position: relative;
        z-index: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        padding: 1.35rem;
        border-radius: var(--radius-lg);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          transform 200ms var(--ease-out-expo),
          border-color 200ms ease,
          box-shadow 200ms ease;

        &:hover,
        &.exp-card--active {
          transform: translateY(-3px);
          border-color: rgba(37, 99, 235, 0.34);
          box-shadow: var(--shadow-md);
        }
      }

      .exp-node-header {
        display: flex;
        align-items: center;
        gap: 0.6rem;
      }

      .exp-step-badge {
        width: 28px;
        height: 28px;
        border-radius: 9999px;
        background: rgba(37, 99, 235, 0.1);
        border: 1px solid rgba(37, 99, 235, 0.22);
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: #1d4ed8;
        display: grid;
        place-items: center;
      }

      .exp-focus-list {
        list-style: none;
        padding: 0;
        margin: 1rem 0 0;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }

      .exp-card .flex-wrap.mt-5 {
        margin-top: auto;
      }

      .exp-active-bar {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        padding: 1.2rem 1.4rem;
        border-radius: var(--radius-md);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);

        @media (min-width: 1024px) {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .exp-active-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.18);
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }
    `,
  ],
})
export class ExperienceSectionComponent {
  private readonly data = inject(PortfolioDataService);

  readonly profile = this.data.profile;
  readonly stages = this.data.experienceStages;
  readonly checkIcon = CheckCircle2;
  readonly layersIcon = Layers;

  readonly selectedStageId = signal(this.stages[this.stages.length - 1]?.id ?? 'stage-4');

  readonly activeStage = computed(
    () =>
      this.stages.find((s) => s.id === this.selectedStageId()) ??
      this.stages[this.stages.length - 1]
  );
}
