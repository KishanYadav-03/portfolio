import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { MotionService } from '../../../core/services/motion.service';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (enabled()) {
      <div
        class="cursor-spotlight"
        aria-hidden="true"
        [style.transform]="'translate3d(' + spotlightX() + 'px, ' + spotlightY() + 'px, 0)'"
      ></div>
      <div
        class="cursor-ring"
        [class.cursor-ring--hover]="isInteractive()"
        [class.cursor-ring--visible]="visible()"
        aria-hidden="true"
        [style.transform]="'translate3d(' + ringX() + 'px, ' + ringY() + 'px, 0)'"
      ></div>
    }
  `,
  styles: [
    `
      .cursor-spotlight {
        position: fixed;
        top: 0;
        left: 0;
        width: 560px;
        height: 560px;
        margin-left: -280px;
        margin-top: -280px;
        border-radius: 9999px;
        background: radial-gradient(
          circle,
          rgba(59, 102, 245, 0.08) 0%,
          rgba(124, 58, 237, 0.04) 40%,
          transparent 70%
        );
        pointer-events: none;
        z-index: 2;
        will-change: transform;
      }

      .cursor-ring {
        position: fixed;
        top: 0;
        left: 0;
        width: 26px;
        height: 26px;
        margin-left: -13px;
        margin-top: -13px;
        border-radius: 9999px;
        border: 1.5px solid rgba(59, 102, 245, 0.55);
        background: rgba(59, 102, 245, 0.05);
        pointer-events: none;
        z-index: var(--z-cursor);
        opacity: 0;
        transition:
          opacity 200ms ease,
          width 180ms ease,
          height 180ms ease,
          margin 180ms ease,
          border-color 180ms ease,
          background 180ms ease;
        will-change: transform;
      }

      .cursor-ring--visible {
        opacity: 1;
      }

      .cursor-ring--hover {
        width: 42px;
        height: 42px;
        margin-left: -21px;
        margin-top: -21px;
        border-color: rgba(79, 124, 255, 0.85);
        background: rgba(79, 124, 255, 0.14);
      }
    `,
  ],
})
export class CustomCursorComponent implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly motion = inject(MotionService);
  private readonly data = inject(PortfolioDataService);

  readonly enabled = signal(false);
  readonly visible = signal(false);
  readonly isInteractive = signal(false);
  readonly spotlightX = signal(-999);
  readonly spotlightY = signal(-999);
  readonly ringX = signal(-999);
  readonly ringY = signal(-999);

  private targetX = -999;
  private targetY = -999;
  private currentX = -999;
  private currentY = -999;
  private rafId: number | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (
      !this.data.siteConfig.enableCustomCursor ||
      !isFinePointer ||
      this.motion.prefersReducedMotion() ||
      this.motion.isLowPowerDevice()
    ) {
      return;
    }

    this.enabled.set(true);
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('mousemove', this.onMouseMove, { passive: true });
      window.addEventListener('mouseleave', this.onMouseLeave);
      this.loop();
    });
  }

  private readonly onMouseMove = (event: MouseEvent): void => {
    this.targetX = event.clientX;
    this.targetY = event.clientY;
    if (this.currentX < -500) {
      this.currentX = this.targetX;
      this.currentY = this.targetY;
    }

    const target = event.target as HTMLElement | null;
    const interactive = Boolean(
      target?.closest('a, button, input, select, textarea, [role="button"], [tabindex="0"]')
    );

    if (!this.visible() || interactive !== this.isInteractive()) {
      this.ngZone.run(() => {
        this.visible.set(true);
        this.isInteractive.set(interactive);
      });
    }
  };

  private readonly onMouseLeave = (): void => {
    this.ngZone.run(() => this.visible.set(false));
  };

  private readonly loop = (): void => {
    if (!this.enabled()) {
      return;
    }
    this.currentX += (this.targetX - this.currentX) * 0.22;
    this.currentY += (this.targetY - this.currentY) * 0.22;

    this.ringX.set(Math.round(this.currentX));
    this.ringY.set(Math.round(this.currentY));
    this.spotlightX.set(Math.round(this.currentX));
    this.spotlightY.set(Math.round(this.currentY));

    this.rafId = window.requestAnimationFrame(this.loop);
  };

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
    }
  }
}
