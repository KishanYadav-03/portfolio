import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import type Lenis from 'lenis';

@Injectable({ providedIn: 'root' })
export class MotionService implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly ngZone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly prefersReducedMotion = signal(false);
  readonly isLowPowerDevice = signal(false);
  readonly scrollProgress = signal(0);
  readonly activeSection = signal('home');

  private lenis: Lenis | null = null;
  private rafId: number | null = null;
  private mediaQuery: MediaQueryList | null = null;
  private scrollListener: (() => void) | null = null;
  private initialized = false;
  private scrollTriggerKillAll: (() => void) | null = null;

  constructor() {
    if (this.isBrowser) {
      this.mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion.set(this.mediaQuery.matches);
      this.mediaQuery.addEventListener('change', this.onReducedMotionChange);

      const cores = navigator.hardwareConcurrency ?? 8;
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      this.isLowPowerDevice.set(cores <= 4 && isTouch);
    }
  }

  async initSmoothScroll(): Promise<void> {
    if (!this.isBrowser || this.initialized) {
      return;
    }
    this.initialized = true;

    this.ngZone.runOutsideAngular(() => {
      this.scrollListener = () => this.updateScrollProgress();
      window.addEventListener('scroll', this.scrollListener, { passive: true });
      this.updateScrollProgress();
    });

    if (this.prefersReducedMotion()) {
      return;
    }

    try {
      const [{ default: LenisCtor }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      gsap.registerPlugin(ScrollTrigger);
      this.scrollTriggerKillAll = () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };

      this.ngZone.runOutsideAngular(() => {
        this.lenis = new LenisCtor({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.2,
        });

        this.lenis.on('scroll', () => {
          ScrollTrigger.update();
          this.updateScrollProgress();
        });

        const tick = (time: number) => {
          this.lenis?.raf(time);
          this.rafId = window.requestAnimationFrame(tick);
        };
        this.rafId = window.requestAnimationFrame(tick);
      });
    } catch {
      // Fall back cleanly to native scroll if async module load fails
    }
  }

  scrollToTarget(target: string | number, offset = -76): void {
    if (!this.isBrowser) {
      return;
    }

    if (typeof target === 'string') {
      const id = target.replace(/^#/, '');
      const el = this.document.getElementById(id);
      if (!el) {
        return;
      }
      if (this.lenis && !this.prefersReducedMotion()) {
        this.lenis.scrollTo(el, { offset });
      } else {
        el.scrollIntoView({
          behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      return;
    }

    if (this.lenis && !this.prefersReducedMotion()) {
      this.lenis.scrollTo(target);
    } else {
      window.scrollTo({
        top: target,
        behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }

  setActiveSection(sectionId: string): void {
    this.activeSection.set(sectionId);
  }

  private updateScrollProgress(): void {
    const docEl = this.document.documentElement;
    const scrollable = docEl.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (Math.abs(progress - this.scrollProgress()) > 0.002) {
      this.ngZone.run(() => this.scrollProgress.set(progress));
    }
  }

  private readonly onReducedMotionChange = (event: MediaQueryListEvent): void => {
    this.ngZone.run(() => {
      this.prefersReducedMotion.set(event.matches);
      if (event.matches && this.lenis) {
        this.destroySmoothScroll();
      }
    });
  };

  private destroySmoothScroll(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lenis?.destroy();
    this.lenis = null;
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) {
      return;
    }
    this.destroySmoothScroll();
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
    this.mediaQuery?.removeEventListener('change', this.onReducedMotionChange);
    this.scrollTriggerKillAll?.();
  }
}
