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

        <div class="studio-boot-card">
          <div class="boot-top">
            <span class="font-mono-tech text-[10px] font-medium tracking-[0.18em] uppercase text-slate-500">
              AI SYSTEMS &amp; FULL-STACK STUDIO
            </span>
            <span class="led-dot" aria-hidden="true"></span>
          </div>

          <div class="opening-logo">
            <div class="opening-mark">
              <span class="crest-dot" aria-hidden="true"></span>
              <span class="mark-name">Kishan Kumar Yadav</span>
            </div>
          </div>

          <div class="opening-words" aria-hidden="true">
            <span [class.active]="wordIndex() === 0">ARCHITECTURE</span>
            <span class="dot">/</span>
            <span [class.active]="wordIndex() === 1">INTELLIGENCE</span>
            <span class="dot">/</span>
            <span [class.active]="wordIndex() === 2">PRODUCTION</span>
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
            Skip Intro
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
        background: #faf9f6;
        transition: opacity 320ms var(--ease-out-expo), transform 320ms var(--ease-out-expo);
      }

      .opening-overlay--exiting {
        opacity: 0;
        transform: scale(1.015);
        pointer-events: none;
      }

      .opening-grid {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px);
        background-size: 28px 28px;
      }

      .studio-boot-card {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.25rem;
        padding: 2rem 2.5rem;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: var(--shadow-lg);
        animation: popIn 420ms var(--ease-out-expo) forwards;
      }

      @keyframes popIn {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.97);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .boot-top {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 2rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px solid rgba(15, 23, 42, 0.08);
      }

      .led-dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #10b981;
        box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.16);
      }

      .opening-mark {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.55rem 1.15rem;
        border-radius: 9999px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.08);
        font-family: var(--font-display);
        font-size: 1.35rem;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #0f172a;
        line-height: 1.1;
      }

      .crest-dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #2563eb;
      }

      .opening-words {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        letter-spacing: 0.14em;
        color: #94a3b8;

        span.active {
          color: #0f172a;
          font-weight: 600;
        }

        .dot {
          color: rgba(15, 23, 42, 0.2);
        }
      }

      .opening-progress-track {
        width: 240px;
        height: 4px;
        border-radius: 9999px;
        background: rgba(15, 23, 42, 0.07);
        overflow: hidden;
      }

      .opening-progress-bar {
        height: 100%;
        background: linear-gradient(90deg, #2563eb, #6d28d9, #0891b2);
        border-radius: 9999px;
        transition: width 160ms linear;
      }

      .opening-skip {
        padding: 0.35rem 0.85rem;
        border-radius: 9999px;
        background: transparent;
        border: 1px solid rgba(15, 23, 42, 0.12);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #475569;
        cursor: pointer;
        transition: color 180ms ease, border-color 180ms ease;

        &:hover {
          color: #0f172a;
          border-color: rgba(15, 23, 42, 0.3);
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
