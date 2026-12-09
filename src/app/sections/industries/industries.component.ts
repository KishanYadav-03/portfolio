import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-industries-section',
  standalone: true,
  imports: [LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="industries" class="section-block industries-section" aria-labelledby="industries-heading">
      <div class="site-container">
        <div class="industries-head" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">08 / INDUSTRIES &amp; USE CASES</span>
              <span class="quest-badge">{{ industries.length }} KEY SECTORS</span>
            </div>
            <h2 id="industries-heading" class="heading-section mt-4">
              Technology That Understands <span class="text-accent-muted">Business.</span>
            </h2>
          </div>
          <p class="text-lead max-w-md m-0">
            Explicitly separating sectors with demonstrated project architectures from applicable domain blueprints.
          </p>
        </div>

        <div class="industries-layout mt-10" appReveal [revealDelay]="80">
          <!-- Editorial Numbered Index -->
          <div class="sector-index" role="tablist" aria-label="Business industries">
            @for (ind of industries; track ind.id; let idx = $index) {
              <button
                type="button"
                role="tab"
                class="sector-row"
                [class.sector-row--active]="selectedId() === ind.id"
                [attr.aria-selected]="selectedId() === ind.id"
                (click)="selectIndustry(ind.id)"
              >
                <span class="sector-num">{{ (idx + 1).toString().padStart(2, '0') }}</span>
                <span class="sector-name">{{ ind.name }}</span>
                <span
                  class="evidence-dot"
                  [class.evidence-dot--demo]="ind.evidenceLevel === 'Demonstrated Project Work'"
                  [title]="ind.evidenceLevel"
                ></span>
                <lucide-icon [img]="arrowIcon" class="sector-arrow w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            }
          </div>

          <!-- Blueprint Panel -->
          <div class="sector-detail" role="tabpanel" aria-live="polite">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-blue-600">
                {{ activeIndustry().name }} Solutions
              </span>
              <span
                class="evidence-pill"
                [class.evidence-pill--demo]="activeIndustry().evidenceLevel === 'Demonstrated Project Work'"
              >
                {{ activeIndustry().evidenceLevel }}
              </span>
            </div>

            <h3 class="heading-sub mt-4">{{ activeIndustry().headline }}</h3>
            <p class="text-body mt-3">{{ activeIndustry().description }}</p>

            <ul class="app-list mt-6" role="list">
              @for (app of activeIndustry().applications; track app) {
                <li class="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <lucide-icon [img]="checkIcon" class="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{{ app }}</span>
                </li>
              }
            </ul>

            <div class="workflow-strip mt-7">
              @for (node of activeIndustry().workflowPreview; track node; let last = $last) {
                <span class="wf-node">{{ node }}</span>
                @if (!last) {
                  <lucide-icon [img]="arrowIcon" class="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                }
              }
            </div>

            <div class="mt-7 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
              <span class="text-xs text-slate-500">
                Exploring how AI or full-stack architecture fits your {{ activeIndustry().name.toLowerCase() }} workflow?
              </span>
              <a href="#contact" (click)="scrollToContact($event)" class="btn-secondary">
                <span>Discuss {{ activeIndustry().name }} Use Case</span>
                <lucide-icon [img]="upRightIcon" class="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .industries-section {
        background: var(--color-bg-primary);
      }

      .industries-head {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .industries-head {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .industries-layout {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      @media (min-width: 1024px) {
        .industries-layout {
          grid-template-columns: 0.78fr 1.22fr;
          align-items: start;
          gap: 2.75rem;
        }
      }

      .sector-index {
        display: flex;
        flex-direction: column;
        border-top: 1px solid var(--color-border);
      }

      .sector-row {
        display: flex;
        align-items: center;
        gap: 0.9rem;
        width: 100%;
        padding: 0.95rem 0.9rem;
        border: none;
        border-bottom: 1px solid var(--color-border);
        border-left: 2px solid transparent;
        background: transparent;
        text-align: left;
        cursor: pointer;
        transition:
          background 160ms ease,
          border-left-color 160ms ease,
          padding-left 160ms ease,
          color 160ms ease;

        &:hover {
          background: rgba(255, 255, 255, 0.7);
          padding-left: 1.15rem;

          .sector-arrow {
            opacity: 1;
            transform: translateX(2px);
          }
        }

        &.sector-row--active {
          background: #ffffff;
          border-left-color: #2563eb;
          padding-left: 1.15rem;
          box-shadow: var(--shadow-sm);

          .sector-num {
            color: #2563eb;
          }

          .sector-name {
            color: #0f172a;
            font-weight: 600;
          }

          .sector-arrow {
            opacity: 1;
            color: #2563eb;
          }
        }
      }

      .sector-num {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: var(--color-text-muted);
      }

      .sector-name {
        flex: 1;
        font-family: var(--font-display);
        font-size: 0.98rem;
        font-weight: 500;
        color: var(--color-text-secondary);
      }

      .evidence-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #94a3b8;

        &.evidence-dot--demo {
          background: #059669;
        }
      }

      .sector-arrow {
        opacity: 0;
        color: var(--color-text-muted);
        transition: opacity 160ms ease, transform 160ms ease;
      }

      .sector-detail {
        padding: clamp(1.5rem, 3vw, 2.35rem);
        border-radius: var(--radius-xl);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-md);
      }

      .evidence-pill {
        font-family: var(--font-mono);
        font-size: 0.64rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        padding: 0.2rem 0.6rem;
        border-radius: 9999px;
        background: rgba(37, 99, 235, 0.08);
        color: #1d4ed8;
        border: 1px solid rgba(37, 99, 235, 0.2);

        &.evidence-pill--demo {
          background: rgba(5, 150, 105, 0.09);
          color: #065f46;
          border-color: rgba(5, 150, 105, 0.24);
        }
      }

      .app-list {
        list-style: none;
        padding: 0;
        margin: 1.35rem 0 0;
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
      }

      .workflow-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
        padding: 0.9rem 1rem;
        border-radius: 12px;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
      }

      .wf-node {
        padding: 0.3rem 0.65rem;
        border-radius: 7px;
        background: #ffffff;
        border: 1px solid rgba(37, 99, 235, 0.2);
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 500;
        color: #1e3a8a;
      }
    `,
  ],
})
export class IndustriesSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly industries = this.data.industries;
  readonly checkIcon = CheckCircle2;
  readonly arrowIcon = ArrowRight;
  readonly upRightIcon = ArrowUpRight;

  readonly selectedId = signal(this.industries[0].id);

  readonly activeIndustry = computed(
    () =>
      this.industries.find((ind) => ind.id === this.selectedId()) ??
      this.industries[0]
  );

  selectIndustry(id: string): void {
    this.selectedId.set(id);
  }

  scrollToContact(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('contact');
  }
}
