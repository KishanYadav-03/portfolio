import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LucideAngularModule, ArrowUpRight, Handshake } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-engagement-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="engagement" class="section-block engagement-section" aria-labelledby="engagement-heading">
      <div class="site-container">
        <div class="eng-header" appReveal>
          <div>
            <span class="section-kicker">Collaboration Models</span>
            <h2 id="engagement-heading" class="heading-section mt-4">
              Flexible Ways to <span class="text-gradient">Collaborate.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Structured around your stage, scope clarity, and engineering velocity — tailored
            per engagement after reviewing your requirements.
          </p>
        </div>

        <div class="eng-grid mt-10">
          @for (model of models; track model.id; let idx = $index) {
            <article class="eng-row" appReveal [revealDelay]="idx * 55">
              <div class="eng-top">
                <span class="font-mono-tech text-xs text-cyan-700">0{{ idx + 1 }}</span>
                <span class="eng-tag">{{ model.tag }}</span>
              </div>
              <h3 class="font-display text-xl font-semibold text-slate-900 mt-3 mb-2">
                {{ model.title }}
              </h3>
              <p class="text-sm text-slate-600 leading-relaxed mb-4">
                {{ model.description }}
              </p>
              <div class="eng-foot">
                <span class="font-mono-tech text-[11px] text-slate-500">
                  Ideal for: {{ model.idealFor }}
                </span>
              </div>
            </article>
          }
        </div>

        <div class="eng-cta-bar mt-10" appReveal>
          <div class="flex items-center gap-3.5">
            <span class="eng-cta-icon">
              <lucide-icon [img]="handshakeIcon" class="w-5 h-5 text-blue-600" aria-hidden="true" />
            </span>
            <div>
              <div class="font-display font-semibold text-slate-900">
                Not sure which collaboration model fits best?
              </div>
              <p class="text-sm text-slate-600 m-0">
                Share your goals and timeline — we can align on the right scope and format.
              </p>
            </div>
          </div>
          <a href="#contact" (click)="scrollToContact($event)" class="btn-primary shrink-0">
            <span>Discuss Your Requirements</span>
            <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .eng-header {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .eng-header {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .eng-grid {
        display: grid;
        grid-template-columns: 1fr;
        border: 2.5px solid #0f172a;
        border-radius: 18px;
        overflow: hidden;
        box-shadow: 6px 6px 0px #0f172a;
      }

      @media (min-width: 768px) {
        .eng-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1200px) {
        .eng-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .eng-row {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 1.6rem;
        background: #ffffff;
        border-right: 2px solid #0f172a;
        border-bottom: 2px solid #0f172a;
        transition: background 180ms ease;

        &:hover {
          background: #fefce8;
        }
      }

      .eng-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .eng-tag {
        padding: 0.22rem 0.6rem;
        border-radius: 6px;
        background: #dbeafe;
        border: 1.5px solid #0f172a;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 700;
        color: #0f172a;
      }

      .eng-foot {
        padding-top: 0.85rem;
        border-top: 2px dashed rgba(15, 23, 42, 0.14);
      }

      .eng-cta-bar {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        padding: 1.5rem;
        border-radius: 18px;
        background: #fef3c7;
        border: 2.5px solid #0f172a;
        box-shadow: 6px 6px 0px #0f172a;

        @media (min-width: 768px) {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .eng-cta-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: #ffffff;
        border: 2px solid #0f172a;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }
    `,
  ],
})
export class EngagementSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly models = this.data.engagementModels;
  readonly arrowIcon = ArrowUpRight;
  readonly handshakeIcon = Handshake;

  scrollToContact(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('contact');
  }
}
