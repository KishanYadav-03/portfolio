import { CommonModule, isPlatformBrowser } from '@angular/common';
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
  imports: [CommonModule, RevealOnScrollDirective],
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
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="quest-badge">LEVEL PROGRESSION</span>
              <span class="section-kicker">07 / HOW I WORK</span>
            </div>
            <h2 id="process-heading" class="heading-section mt-4">
              From Concept to <span class="text-gradient">Creation.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Click any stage node to move the KY player token along the six-stage delivery map.
          </p>
        </div>

        <div class="roadmap-wrap mt-12">
          <div class="roadmap-line-bg" aria-hidden="true">
            <div
              class="roadmap-line-fill"
              [style.--progress]="(activeCount() / stages.length) * 100 + '%'"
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
                    <span class="player-token font-mono-tech" title="Current Stage">KY</span>
                  } @else {
                    <span class="stage-num font-mono-tech">{{ stage.step }}</span>
                  }
                </div>
                <div class="stage-content">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono-tech text-[10px] font-bold text-blue-700">LVL {{ stage.step }}</span>
                    @if (idx + 1 === activeCount()) {
                      <span class="font-mono-tech text-[10px] font-bold text-amber-700">★ ACTIVE</span>
                    }
                  </div>
                  <h3 class="font-display text-lg font-bold text-slate-900 m-0 mt-1">
                    {{ stage.title }}
                  </h3>
                  <p class="text-sm text-slate-600 mt-2 mb-3 leading-relaxed">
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
        background: #eff2f8;
        border-top: 2px solid #0f172a;
        border-bottom: 2px solid #0f172a;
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
        top: 16px;
        left: 21px;
        bottom: 16px;
        width: 4px;
        background: rgba(15, 23, 42, 0.14);
        border-radius: 9999px;

        @media (min-width: 1024px) {
          top: 20px;
          left: 22px;
          right: calc((100% - 5rem) / 6 - 22px);
          bottom: auto;
          width: auto;
          height: 4px;
        }
      }

      .roadmap-line-fill {
        width: 100%;
        height: var(--progress, 100%);
        background: #3b66f5;
        transition: width 360ms var(--ease-out-expo), height 360ms var(--ease-out-expo);

        @media (min-width: 1024px) {
          height: 100%;
          width: var(--progress, 100%);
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
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        transition: transform 200ms ease, background 200ms ease;
      }

      .stage-num {
        font-size: 0.78rem;
        font-weight: 700;
        color: #0f172a;
      }

      .player-token {
        font-size: 0.8rem;
        font-weight: 800;
        color: #0f172a;
      }

      .stage-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 1.15rem;
        border-radius: 14px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 4px 4px 0px #0f172a;
        width: 100%;
        transition: transform 160ms ease, background 160ms ease;
      }

      .stage-node--lit {
        .stage-marker {
          background: #dbeafe;
        }
        .stage-content {
          background: #ffffff;
        }
      }

      .stage-node--current {
        .stage-marker {
          background: #fef08a;
          transform: translateY(-3px) scale(1.08);
        }
        .stage-content {
          background: #fefce8;
          box-shadow: 5px 5px 0px #3b66f5;
        }
      }

      .deliverable-chip {
        display: inline-block;
        margin-top: auto;
        align-self: flex-start;
        padding: 0.22rem 0.55rem;
        border-radius: 6px;
        background: #eff2f8;
        border: 1.5px solid #0f172a;
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 600;
        color: #0f172a;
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
