import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, CheckCircle2, ArrowRight } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-industries-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="industries" class="section-block industries-section" aria-labelledby="industries-heading">
      <div class="site-container">
        <div class="industries-head" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="quest-badge">WORLD MAP SECTORS</span>
              <span class="section-kicker">06 / BUSINESS APPLICATIONS</span>
            </div>
            <h2 id="industries-heading" class="heading-section mt-4">
              Technology That Understands <span class="text-gradient">Business.</span>
            </h2>
          </div>
          <p class="text-sm font-mono-tech text-slate-600 max-w-md m-0">
            Select a sector tile to inspect potential domain blueprints and workflow automations.
          </p>
        </div>

        <div class="industries-layout mt-10" appReveal [revealDelay]="80">
          <div class="sector-list" role="tablist" aria-label="Business industries">
            @for (ind of industries; track ind.id) {
              <button
                type="button"
                role="tab"
                class="sector-btn"
                [class.sector-btn--active]="selectedId() === ind.id"
                [attr.aria-selected]="selectedId() === ind.id"
                (click)="selectIndustry(ind.id)"
              >
                {{ ind.name }}
              </button>
            }
          </div>

          <div class="sector-detail" role="tabpanel" aria-live="polite">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="quest-badge">
                Potential Applications • {{ activeIndustry().name }}
              </span>
              <span class="font-mono-tech text-[11px] font-bold text-slate-500">
                BLUEPRINT
              </span>
            </div>

            <h3 class="heading-sub mt-4">{{ activeIndustry().headline }}</h3>
            <p class="text-body mt-3">{{ activeIndustry().description }}</p>

            <ul class="app-list mt-5" role="list">
              @for (app of activeIndustry().applications; track app) {
                <li class="flex items-start gap-2.5 text-sm text-slate-800">
                  <lucide-icon [img]="checkIcon" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{{ app }}</span>
                </li>
              }
            </ul>

            <div class="workflow-strip mt-6">
              @for (node of activeIndustry().workflowPreview; track node; let last = $last) {
                <span class="wf-node">{{ node }}</span>
                @if (!last) {
                  <lucide-icon [img]="arrowIcon" class="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                }
              }
            </div>

            <div class="mt-7 pt-5 border-t-2 border-dashed border-slate-300 flex flex-wrap items-center justify-between gap-4">
              <span class="text-xs text-slate-600">
                Looking to adapt this workflow for your {{ activeIndustry().name.toLowerCase() }} team?
              </span>
              <a href="#contact" (click)="scrollToContact($event)" class="btn-secondary">
                <span>Discuss {{ activeIndustry().name }} Use Case</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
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
        gap: 1.5rem;
      }

      @media (min-width: 1024px) {
        .industries-layout {
          grid-template-columns: 0.85fr 1.15fr;
          align-items: stretch;
        }
      }

      .sector-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
        align-content: flex-start;
      }

      .sector-btn {
        padding: 0.6rem 0.95rem;
        border-radius: 10px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        font-family: var(--font-display);
        font-size: 0.88rem;
        font-weight: 600;
        color: #0f172a;
        cursor: pointer;
        transition: all 140ms ease;

        &:hover {
          background: #fef9c3;
          transform: translate(-1px, -1px);
        }

        &.sector-btn--active {
          color: #ffffff;
          background: #3b66f5;
          box-shadow: 4px 4px 0px #0f172a;
        }
      }

      .sector-detail {
        padding: clamp(1.35rem, 3vw, 2rem);
        border-radius: 20px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        box-shadow: 7px 7px 0px #0f172a;
      }

      .app-list {
        list-style: none;
        padding: 0;
        margin: 1.25rem 0 0;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }

      .workflow-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
        padding: 0.85rem;
        border-radius: 12px;
        background: #faf9f5;
        border: 2px solid #0f172a;
      }

      .wf-node {
        padding: 0.3rem 0.62rem;
        border-radius: 6px;
        background: #dbeafe;
        border: 1.5px solid #0f172a;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: #0f172a;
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
