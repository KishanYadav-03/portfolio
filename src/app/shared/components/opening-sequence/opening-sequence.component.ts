import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { MotionService } from '../../../core/services/motion.service';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-opening-sequence',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible()) {
      <div
        class="opening-overlay"
        [class.opening-overlay--exiting]="exiting()"
        role="status"
        aria-live="polite"
        aria-label="Portfolio opening sequence"
      >
        <div class="opening-grid" aria-hidden="true"></div>

        <div class="cartridge-card">
          <div class="cartridge-top">
            <span class="font-mono-tech text-[10px] font-bold tracking-[0.18em] uppercase text-slate-900">
              KY • PORTFOLIO CARTRIDGE
            </span>
            <span class="led-dot" aria-hidden="true"></span>
          </div>

          <div class="opening-logo">
            <div class="opening-crest" aria-hidden="true">
              <span class="crest-dot"></span>
              <span class="crest-k">K</span><span class="crest-y">Y</span>
            </div>
          </div>

          <div class="opening-words" aria-hidden="true">
            <span [class.active]="wordIndex() === 0">ENGINEERING</span>
            <span class="dot">★</span>
            <span [class.active]="wordIndex() === 1">INTELLIGENCE</span>
            <span class="dot">★</span>
            <span [class.active]="wordIndex() === 2">EXPERIENCE</span>
          </div>

          <div class="opening-progress-track" aria-hidden="true">
            <div class="opening-progress-bar" [style.width.%]="progress()"></div>
          </div>

          <button
            type="button"
            class="opening-skip"
            (click)="skip()"
            aria-label="Skip intro animation"
          >
            Skip Intro ▶
          </button>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .opening-overlay {
        position: fixed;
        inset: 0;
        z-index: var(--z-loader);
        display: grid;
        place-items: center;
        background: #faf9f5;
        transition: opacity 320ms var(--ease-out-expo), transform 320ms var(--ease-out-expo);
      }

      .opening-overlay--exiting {
        opacity: 0;
        transform: scale(1.02);
        pointer-events: none;
      }

      .opening-grid {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(15, 23, 42, 0.14) 1px, transparent 1px);
        background-size: 24px 24px;
      }

      .cartridge-card {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.25rem;
        padding: 1.75rem 2.25rem;
        border-radius: 20px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        box-shadow: 8px 8px 0px #0f172a;
        animation: popIn 420ms var(--ease-spring) forwards;
      }

      @keyframes popIn {
        from {
          opacity: 0;
          transform: translateY(14px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .cartridge-top {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        padding-bottom: 0.65rem;
        border-bottom: 2px dashed rgba(15, 23, 42, 0.14);
      }

      .led-dot {
        width: 9px;
        height: 9px;
        border-radius: 9999px;
        background: #10b981;
        border: 1.5px solid #0f172a;
      }

      .opening-crest {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.65rem 1.25rem;
        border-radius: 14px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        box-shadow: 5px 5px 0px #0f172a;
        font-family: var(--font-display);
        font-size: 2rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        line-height: 1;
      }

      .crest-dot {
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        background: #10b981;
        border: 2px solid #0f172a;
      }

      .crest-k { color: #0f172a; }
      .crest-y { color: #3b66f5; }

      .opening-words {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        letter-spacing: 0.14em;
        color: #64748b;

        span.active {
          color: #0f172a;
          font-weight: 700;
          background: #fef3c7;
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
        }

        .dot {
          color: #f59e0b;
        }
      }

      .opening-progress-track {
        width: 240px;
        height: 10px;
        border-radius: 9999px;
        background: #eff2f8;
        border: 2px solid #0f172a;
        overflow: hidden;
      }

      .opening-progress-bar {
        height: 100%;
        background: linear-gradient(90deg, #3b66f5, #7c3aed, #0891b2);
        transition: width 160ms linear;
      }

      .opening-skip {
        padding: 0.35rem 0.9rem;
        border-radius: 8px;
        background: #ffffff;
        border: 1.5px solid #0f172a;
        box-shadow: 2px 2px 0px #0f172a;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 600;
        text-transform: uppercase;
        color: #0f172a;
        cursor: pointer;

        &:hover {
          background: #fef9c3;
        }
      }
    `,
  ],
})
export class OpeningSequenceComponent implements OnInit, OnDestroy {
  @Output() completed = new EventEmitter<void>();

  private readonly platformId = inject(PLATFORM_ID);
  private readonly motion = inject(MotionService);
  private readonly data = inject(PortfolioDataService);

  readonly visible = signal(false);
  readonly exiting = signal(false);
  readonly progress = signal(22);
  readonly wordIndex = signal(0);

  private timers: number[] = [];

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.completed.emit();
      return;
    }

    const storageKey = 'ky_intro_seen_v1';
    const alreadySeen = sessionStorage.getItem(storageKey) === '1';

    if (
      !this.data.siteConfig.enableOpeningSequence ||
      alreadySeen ||
      this.motion.prefersReducedMotion()
    ) {
      this.completed.emit();
      return;
    }

    sessionStorage.setItem(storageKey, '1');
    this.visible.set(true);

    this.timers.push(
      window.setTimeout(() => {
        this.wordIndex.set(1);
        this.progress.set(65);
      }, 360),
      window.setTimeout(() => {
        this.wordIndex.set(2);
        this.progress.set(100);
      }, 760),
      window.setTimeout(() => this.finish(), 1120)
    );
  }

  skip(): void {
    this.clearTimers();
    this.finish();
  }

  private finish(): void {
    if (this.exiting() || !this.visible()) {
      return;
    }
    this.exiting.set(true);
    this.timers.push(
      window.setTimeout(() => {
        this.visible.set(false);
        this.completed.emit();
      }, 300)
    );
  }

  private clearTimers(): void {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }
}
