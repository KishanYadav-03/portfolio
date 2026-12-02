import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LucideAngularModule, Trophy, X } from 'lucide-angular';
import { MotionService } from './core/services/motion.service';
import { GameStateService } from './core/services/game-state.service';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { OpeningSequenceComponent } from './shared/components/opening-sequence/opening-sequence.component';
import { CustomCursorComponent } from './shared/components/custom-cursor/custom-cursor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    LucideAngularModule,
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

    @if (game.latestToast(); as badge) {
      <aside class="achievement-toast" role="status" aria-live="polite">
        <span class="toast-icon">
          <lucide-icon [img]="trophyIcon" class="w-4 h-4 text-amber-700" aria-hidden="true" />
        </span>
        <div class="min-w-0">
          <div class="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-blue-700">
            Badge Unlocked • +{{ badge.xpReward }} XP
          </div>
          <div class="font-display text-sm font-bold text-slate-900">{{ badge.title }}</div>
          <div class="text-xs text-slate-600">{{ badge.description }}</div>
        </div>
        <button
          type="button"
          class="toast-close"
          (click)="game.dismissToast()"
          aria-label="Dismiss achievement notification"
        >
          <lucide-icon [img]="closeIcon" class="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </aside>
    }

    <app-footer />
  `,
  styles: [
    `
      .achievement-toast {
        position: fixed;
        bottom: 1.25rem;
        right: 1.25rem;
        z-index: 80;
        max-width: 340px;
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.9rem 1.05rem;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(15, 23, 42, 0.12);
        box-shadow: var(--shadow-lg);
        animation: toastPop 260ms var(--ease-spring) forwards;
      }

      @keyframes toastPop {
        from {
          opacity: 0;
          transform: translateY(16px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .toast-icon {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        background: #fef3c7;
        border: 1px solid rgba(217, 119, 6, 0.25);
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .toast-close {
        background: transparent;
        border: none;
        color: #64748b;
        cursor: pointer;
        padding: 0.15rem;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  private readonly motion = inject(MotionService);
  readonly game = inject(GameStateService);
  readonly trophyIcon = Trophy;
  readonly closeIcon = X;

  ngOnInit(): void {
    this.motion.initSmoothScroll();
  }
}
