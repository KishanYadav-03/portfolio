import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-process-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      #processRoot
      id="process"
      class="section-block process-section"
      aria-labelledby="process-heading"
    >
      <div class="site-container">
        <div class="process-head" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">09 / ENGINEERING PROCESS</span>
              <span class="quest-badge">6-STAGE DELIVERY CADENCE</span>
            </div>
            <h2 id="process-heading" class="heading-section mt-4">
              From Concept to <span class="text-accent-cobalt">Creation.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Select any milestone below to inspect deliverables across discovery, architecture,
            iterative delivery, and long-term scale.
          </p>
        </div>

        <div class="roadmap-wrap mt-12">
          <div class="roadmap-line-bg" aria-hidden="true">
            <div
              class="roadmap-line-fill"
              [style.--progress]="((activeCount() - 1) / (stages.length - 1)) * 100 + '%'"
            ></div>
          </div>

          <div class="roadmap-grid">
            @for (stage of stages; track stage.step; let idx = $index) {
              <article
                class="stage-node"
                [class.stage-node--lit]="idx < activeCount()"
                [class.stage-node--current]="idx + 1 === activeCount()"
                (click)="highlightUpTo(idx + 1)"
                (mouseenter)="highlightUpTo(idx + 1)"
                (focusin)="highlightUpTo(idx + 1)"
                tabindex="0"
              >
                <div class="stage-marker">
                  @if (idx + 1 === activeCount()) {
                    <span class="active-pulse" aria-hidden="true"></span>
                  } @else {
                    <span class="stage-num font-mono-tech">{{ stage.step }}</span>
                  }
                </div>
                <div class="stage-content">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                      Phase {{ stage.step }}
                    </span>
                    @if (idx + 1 === activeCount()) {
                      <span class="font-mono-tech text-[10px] font-semibold text-emerald-700">
                        ACTIVE
                      </span>
                    }
                  </div>
                  <h3 class="font-display text-base font-semibold text-slate-950 m-0 mt-1.5">
                    {{ stage.title }}
                  </h3>
                  <p class="text-sm text-slate-600 mt-2 mb-4 leading-relaxed">
                    {{ stage.description }}
                  </p>
                  <span class="deliverable-chip">{{ stage.deliverable }}</span>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .process-section {
        background: var(--color-surface);
        border-top: 1px solid var(--color-border);
        border-bottom: 1px solid var(--color-border);
      }

      .process-head {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .process-head {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .roadmap-wrap { position: relative; }

      .roadmap-line-bg {
        position: absolute;
        top: 18px;
        left: 19px;
        bottom: 18px;
        width: 2px;
        background: rgba(15, 23, 42, 0.1);
        border-radius: 9999px;

        @media (min-width: 1024px) {
          top: 20px;
          left: 20px;
          right: calc((100% - 5rem) / 6 - 20px);
          bottom: auto;
          width: auto;
          height: 2px;
        }
      }

      .roadmap-line-fill {
        width: 100%;
        height: var(--progress, 100%);
        background: linear-gradient(180deg, #c95638, #477a72);
        transition: width 360ms var(--ease-out-expo), height 360ms var(--ease-out-expo);

        @media (min-width: 1024px) {
          height: 100%;
          width: var(--progress, 100%);
          background: linear-gradient(90deg, #c95638, #477a72);
        }
      }

      .roadmap-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        align-items: stretch;
      }

      @media (min-width: 1024px) {
        .roadmap-grid {
          grid-template-columns: repeat(6, 1fr);
          gap: 1rem;
        }
      }

      .stage-node {
        display: flex;
        align-items: stretch;
        gap: 1rem;
        height: 100%;
        outline: none;
        cursor: pointer;

        @media (min-width: 1024px) {
          flex-direction: column;
        }
      }

      .stage-marker {
        width: 40px;
        height: 40px;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid rgba(23, 35, 31, 0.16);
        box-shadow: none;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        transition: transform 200ms var(--ease-out-expo), background 200ms ease, border-color 200ms ease;
      }

      .stage-num {
        font-size: 0.74rem;
        font-weight: 600;
        color: #475569;
      }

      .active-pulse {
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        background: #ffffff;
        box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.25);
      }

      .stage-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 1.2rem 0.5rem 1.2rem 0;
        border-radius: 0;
        background: transparent;
        border: 0;
        border-top: 1px solid var(--color-border-medium);
        width: 100%;
        transition: transform 180ms var(--ease-out-expo), background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
      }

      .stage-node--lit {
        .stage-marker {
          background: rgba(201, 86, 56, 0.1);
          border-color: rgba(201, 86, 56, 0.42);
          .stage-num { color: #9f3f2a; }
        }
        .stage-content {
          border-top-color: var(--color-accent-primary);
        }
      }

      .stage-node--current {
        .stage-marker {
          background: var(--color-accent-primary);
          border-color: var(--color-accent-primary);
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 8px 18px -4px rgba(201, 86, 56, 0.35);
        }
        .stage-content {
          border-top-color: var(--color-accent-primary);
        }
      }

      .deliverable-chip {
        display: inline-block;
        margin-top: auto;
        align-self: flex-start;
        padding: 0.24rem 0.58rem;
        border-radius: 2px;
        background: rgba(201, 86, 56, 0.07);
        border: 0;
        font-family: var(--font-mono);
        font-size: 0.65rem;
        font-weight: 500;
        color: #9f3f2a;
      }
    `,
  ],
})
export class ProcessSectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('processRoot', { static: true }) rootRef!: ElementRef<HTMLElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly stages = this.data.processStages;
  readonly activeCount = signal(this.stages.length);

  private observer: IntersectionObserver | null = null;
  private timerId: number | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || this.motion.prefersReducedMotion()) {
      this.activeCount.set(this.stages.length);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.activeCount.set(1);
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          this.animateStages();
          this.observer?.disconnect();
          this.observer = null;
        }
      },
      { threshold: 0.25 }
    );
    this.observer.observe(this.rootRef.nativeElement);
  }

  highlightUpTo(count: number): void {
    this.activeCount.set(count);
  }

  private animateStages(): void {
    let step = 1;
    this.ngZone.runOutsideAngular(() => {
      const tick = () => {
        step += 1;
        this.ngZone.run(() => this.activeCount.set(step));
        if (step < this.stages.length) {
          this.timerId = window.setTimeout(tick, 180);
        }
      };
      this.timerId = window.setTimeout(tick, 180);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
    }
  }
}
