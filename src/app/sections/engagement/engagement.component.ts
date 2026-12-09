import { Component, inject } from '@angular/core';
import { LucideAngularModule, ArrowUpRight, Handshake, Quote } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-engagement-section',
  standalone: true,
  imports: [LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="engagement" class="section-block engagement-section" aria-labelledby="engagement-heading">
      <div class="site-container">
        <div class="eng-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">10 / COLLABORATION</span>
              <span class="quest-badge">{{ profile.availabilityLabel }}</span>
            </div>
            <h2 id="engagement-heading" class="heading-section mt-4">
              Great Products Start With <span class="text-accent-cobalt">Great Conversations.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Whether you are building a new product, improving an existing application or exploring
            how AI can transform your business workflows, I am open to discussing meaningful
            engineering collaborations.
          </p>
        </div>

        <div class="eng-grid mt-12">
          @for (model of models; track model.id; let idx = $index) {
            <article class="eng-row" appReveal [revealDelay]="idx * 55">
              <div class="eng-top">
                <span class="font-mono-tech text-xs font-medium text-blue-600">0{{ idx + 1 }}</span>
                <span class="eng-tag">{{ model.tag }}</span>
              </div>
              <h3 class="font-display text-xl font-semibold text-slate-950 mt-4 mb-2">
                {{ model.title }}
              </h3>
              <p class="text-sm text-slate-600 leading-relaxed mb-5">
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

        <!-- Configurable Genuine Testimonials Band (hidden cleanly when empty) -->
        @if (testimonials.length) {
          <div class="testimonials-grid mt-12" appReveal>
            @for (item of testimonials; track item.id) {
              <blockquote class="testimonial-card">
                <lucide-icon [img]="quoteIcon" class="w-5 h-5 text-blue-600 mb-3" aria-hidden="true" />
                <p class="text-sm text-slate-700 leading-relaxed m-0">"{{ item.quote }}"</p>
                <footer class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono-tech text-slate-500">
                  {{ item.author }} • {{ item.role }}{{ item.organization ? ', ' + item.organization : '' }}
                </footer>
              </blockquote>
            }
          </div>
        }

        <div class="eng-cta-bar mt-8" appReveal>
          <div class="flex items-center gap-4">
            <span class="eng-cta-icon">
              <lucide-icon [img]="handshakeIcon" class="w-5 h-5 text-blue-600" aria-hidden="true" />
            </span>
            <div>
              <div class="font-display font-semibold text-slate-950">
                Let's build something impactful together.
              </div>
              <p class="text-sm text-slate-600 m-0">
                Share your goals and product context — we can align on scope, architecture, and next steps.
              </p>
            </div>
          </div>
          <a href="#contact" (click)="scrollToContact($event)" class="btn-primary shrink-0">
            <span>Let's Connect</span>
            <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .engagement-section {
        background: var(--color-bg-primary);
      }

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
        gap: 1px;
        background: var(--color-border);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-xl);
        overflow: hidden;
        box-shadow: var(--shadow-sm);
      }

      @media (min-width: 768px) {
        .eng-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1180px) {
        .eng-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .eng-row {
        display: flex;
        flex-direction: column;
        padding: clamp(1.5rem, 2.8vw, 2rem);
        background: #ffffff;
        transition: background 180ms ease;

        &:hover {
          background: #fcfdff;
        }
      }

      .eng-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }

      .eng-tag {
        font-family: var(--font-mono);
        font-size: 0.67rem;
        font-weight: 500;
        color: #1d4ed8;
        padding: 0.22rem 0.65rem;
        border-radius: 9999px;
        background: rgba(37, 99, 235, 0.07);
        border: 1px solid rgba(37, 99, 235, 0.14);
      }

      .eng-foot {
        margin-top: auto;
        padding-top: 0.9rem;
        border-top: 1px solid rgba(15, 23, 42, 0.06);
      }

      .testimonials-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 1.25rem;
      }

      .testimonial-card {
        margin: 0;
        padding: 1.5rem;
        border-radius: var(--radius-lg);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      .eng-cta-bar {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1.25rem;
        padding: 1.5rem 1.75rem;
        border-radius: var(--radius-lg);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);

        @media (min-width: 768px) {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .eng-cta-icon {
        width: 42px;
        height: 42px;
        border-radius: 11px;
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.16);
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

  readonly profile = this.data.profile;
  readonly models = this.data.engagementModels;
  readonly testimonials = this.data.testimonials;
  readonly arrowIcon = ArrowUpRight;
  readonly handshakeIcon = Handshake;
  readonly quoteIcon = Quote;

  scrollToContact(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('contact');
  }
}
