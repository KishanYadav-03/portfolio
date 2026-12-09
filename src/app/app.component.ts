
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MotionService } from './core/services/motion.service';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { OpeningSequenceComponent } from './shared/components/opening-sequence/opening-sequence.component';
import { CustomCursorComponent } from './shared/components/custom-cursor/custom-cursor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    OpeningSequenceComponent,
    CustomCursorComponent,
  ],
  template: `
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <app-opening-sequence />
    <app-custom-cursor />
    <app-navbar />

    <router-outlet />

    <app-footer />
  `,
})
export class AppComponent implements OnInit {
  private readonly motion = inject(MotionService);

  ngOnInit(): void {
    this.motion.initSmoothScroll();
  }
}
