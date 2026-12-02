import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { MotionService } from '../../core/services/motion.service';

@Directive({
  selector: '[appMagnetic]',
  standalone: true,
})
export class MagneticDirective implements AfterViewInit, OnDestroy {
  @Input() magneticStrength = 0.24;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly motion = inject(MotionService);
  private active = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || this.motion.prefersReducedMotion()) {
      return;
    }

    this.active = true;
    const node = this.el.nativeElement;
    this.ngZone.runOutsideAngular(() => {
      node.addEventListener('mousemove', this.onMouseMove);
      node.addEventListener('mouseleave', this.onMouseLeave);
    });
  }

  private readonly onMouseMove = (event: MouseEvent): void => {
    if (this.motion.prefersReducedMotion()) {
      return;
    }
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * this.magneticStrength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * this.magneticStrength;
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  private readonly onMouseLeave = (): void => {
    this.el.nativeElement.style.transform = 'translate3d(0, 0, 0)';
  };

  ngOnDestroy(): void {
    if (!this.active) {
      return;
    }
    const node = this.el.nativeElement;
    node.removeEventListener('mousemove', this.onMouseMove);
    node.removeEventListener('mouseleave', this.onMouseLeave);
  }
}
