import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { LucideAngularModule, Menu, X, ArrowUpRight, Trophy, Zap } from 'lucide-angular';
import { MotionService } from '../../../core/services/motion.service';
import { GameStateService } from '../../../core/services/game-state.service';
import { MagneticDirective } from '../../directives/magnetic.directive';

interface NavLinkItem {
  label: string;
  sectionId: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LucideAngularModule,
    MagneticDirective,
  ],
  template: `
    <header
      class="nav-shell"
      [class.nav-shell--scrolled]="isScrolled()"
      role="banner"
    >
      <div
        class="scroll-progress-bar"
        aria-hidden="true"
        [style.transform]="'scaleX(' + motion.scrollProgress() + ')'"
      ></div>

      <nav
        class="site-container nav-inner"
        aria-label="Primary navigation"
      >
        <a
          routerLink="/"
          (click)="navigateToSection($event, 'home')"
          class="nav-brand"
          aria-label="Kishan Kumar Yadav — Home"
        >
          <span class="brand-wordmark">
            <span class="brand-dot" aria-hidden="true"></span>
            <span>Kishan Kumar Yadav</span>
          </span>
        </a>

        <ul class="nav-links" role="list">
          @for (item of navItems; track item.sectionId) {
            <li>
              <a
                [href]="'#' + item.sectionId"
                (click)="navigateToSection($event, item.sectionId)"
                class="nav-link"
                [class.nav-link--active]="isHomeRoute() && motion.activeSection() === item.sectionId"
              >
                <span>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>

        <div class="nav-actions">
          <!-- Compact Game HUD XP Pill -->
          <div
            class="hud-xp-pill"
            [title]="'Level ' + game.level() + ' • ' + game.xp() + ' XP • ' + game.unlockedCount() + '/' + game.totalBadgesCount + ' Badges'"
            aria-label="Portfolio exploration level and XP"
          >
            <span class="hud-lvl">LVL {{ game.level() }}</span>
            <span class="hud-xp">
              <lucide-icon [img]="zapIcon" class="w-3 h-3 text-amber-600" aria-hidden="true" />
              {{ game.xp() }} XP
            </span>
            <span class="hud-badges">
              <lucide-icon [img]="trophyIcon" class="w-3 h-3 text-blue-600" aria-hidden="true" />
              {{ game.unlockedCount() }}/{{ game.totalBadgesCount }}
            </span>
          </div>

          <a
            href="#contact"
            (click)="navigateToSection($event, 'contact')"
            appMagnetic
            class="nav-cta"
          >
            <span>Let's Talk</span>
            <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            class="mobile-toggle"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobile-nav-drawer"
            [attr.aria-label]="mobileMenuOpen() ? 'Close navigation menu' : 'Open navigation menu'"
          >
            @if (mobileMenuOpen()) {
              <lucide-icon [img]="closeIcon" class="w-5 h-5" aria-hidden="true" />
            } @else {
              <lucide-icon [img]="menuIcon" class="w-5 h-5" aria-hidden="true" />
            }
          </button>
        </div>
      </nav>
    </header>

    @if (mobileMenuOpen()) {
      <div
        class="mobile-backdrop"
        (click)="closeMobileMenu()"
        aria-hidden="true"
      ></div>
      <aside
        id="mobile-nav-drawer"
        class="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div class="mobile-drawer-head">
          <span class="brand-wordmark">
            <span class="brand-dot" aria-hidden="true"></span>
            <span>Kishan Kumar Yadav</span>
          </span>
          <button
            type="button"
            class="mobile-toggle"
            (click)="closeMobileMenu()"
            aria-label="Close navigation menu"
          >
            <lucide-icon [img]="closeIcon" class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div class="mobile-hud-strip mt-4">
          <span class="font-mono-tech text-xs font-bold text-slate-900">
            LVL {{ game.level() }} • {{ game.xp() }} XP
          </span>
          <span class="font-mono-tech text-xs text-blue-700 font-semibold">
            Badges {{ game.unlockedCount() }}/{{ game.totalBadgesCount }}
          </span>
        </div>

        <ul class="mobile-nav-list" role="list">
          @for (item of navItems; track item.sectionId; let idx = $index) {
            <li>
              <a
                [href]="'#' + item.sectionId"
                (click)="navigateToSection($event, item.sectionId)"
                class="mobile-nav-link"
                [class.mobile-nav-link--active]="isHomeRoute() && motion.activeSection() === item.sectionId"
              >
                <span class="mobile-index">0{{ idx + 1 }}</span>
                <span>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>

        <a
          href="#contact"
          (click)="navigateToSection($event, 'contact')"
          class="btn-primary w-full justify-center mt-auto"
        >
          <span>Let's Talk</span>
          <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
        </a>
      </aside>
    }
  `,
  styles: [
    `
      .nav-shell {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: var(--z-header);
        transition:
          background-color 220ms ease,
          border-color 220ms ease,
          box-shadow 220ms ease;
        border-bottom: 2px solid transparent;
      }

      .nav-shell--scrolled {
        background: rgba(250, 249, 245, 0.94);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom-color: #0f172a;
        box-shadow: 0 4px 0 rgba(15, 23, 42, 0.06);
      }

      .scroll-progress-bar {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        transform-origin: left center;
        background: linear-gradient(90deg, #3b66f5, #7c3aed, #f59e0b);
        pointer-events: none;
      }

      .nav-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 76px;
        gap: 1rem;
      }

      .nav-brand {
        text-decoration: none;
        border-radius: var(--radius-sm);
      }

      .brand-wordmark {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--font-display);
        font-size: 1rem;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #0f172a;
        white-space: nowrap;
      }

      .brand-dot {
        width: 9px;
        height: 9px;
        border-radius: 9999px;
        background: #10b981;
        border: 1.5px solid #0f172a;
        flex-shrink: 0;
      }

      .nav-links {
        display: none;
        list-style: none;
        margin: 0;
        padding: 0.3rem;
        border-radius: 12px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        gap: 0.2rem;
      }

      @media (min-width: 1024px) {
        .nav-links {
          display: flex;
          align-items: center;
        }
      }

      .nav-link {
        display: inline-flex;
        align-items: center;
        padding: 0.38rem 0.78rem;
        font-family: var(--font-display);
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--color-text-secondary);
        text-decoration: none;
        border-radius: 8px;
        transition: background 150ms ease, color 150ms ease;

        &:hover {
          background: #eff2f8;
          color: #0f172a;
        }
      }

      .nav-link--active {
        background: #fef3c7;
        color: #0f172a;
        border: 1.5px solid #0f172a;
      }

      .nav-actions {
        display: flex;
        align-items: center;
        gap: 0.65rem;
      }

      .hud-xp-pill {
        display: none;
        align-items: center;
        gap: 0.55rem;
        padding: 0.38rem 0.7rem;
        border-radius: 10px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 2px 2px 0px #0f172a;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: #0f172a;
      }

      @media (min-width: 1200px) {
        .hud-xp-pill {
          display: inline-flex;
        }
      }

      .hud-lvl {
        padding: 0.12rem 0.4rem;
        border-radius: 5px;
        background: #dbeafe;
        color: #1e40af;
      }

      .hud-xp,
      .hud-badges {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }

      .nav-cta {
        display: none;
        align-items: center;
        gap: 0.45rem;
        padding: 0.55rem 1.05rem;
        border-radius: 10px;
        background: #3b66f5;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        color: #ffffff;
        font-family: var(--font-display);
        font-size: 0.86rem;
        font-weight: 700;
        text-decoration: none;
        transition: transform 140ms ease, box-shadow 140ms ease;

        &:hover {
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px #0f172a;
        }
      }

      @media (min-width: 640px) {
        .nav-cta {
          display: inline-flex;
        }
      }

      .mobile-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 42px;
        height: 42px;
        border-radius: 10px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        color: #0f172a;
        cursor: pointer;
      }

      @media (min-width: 1024px) {
        .mobile-toggle {
          display: none;
        }
      }

      .mobile-backdrop {
        position: fixed;
        inset: 0;
        z-index: calc(var(--z-drawer) - 1);
        background: rgba(15, 23, 42, 0.35);
      }

      .mobile-drawer {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        width: min(340px, 88vw);
        z-index: var(--z-drawer);
        display: flex;
        flex-direction: column;
        padding: 1.4rem;
        background: #faf9f5;
        border-left: 2.5px solid #0f172a;
        box-shadow: -6px 0 0 rgba(15, 23, 42, 0.14);
        animation: slideInDrawer 260ms var(--ease-out-expo) forwards;
      }

      @keyframes slideInDrawer {
        from {
          transform: translateX(100%);
        }
        to {
          transform: translateX(0);
        }
      }

      .mobile-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 1rem;
        border-bottom: 2px dashed rgba(15, 23, 42, 0.15);
      }

      .mobile-drawer-head .mobile-toggle {
        display: inline-flex;
      }

      .mobile-hud-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.65rem 0.85rem;
        border-radius: 10px;
        background: #fef3c7;
        border: 2px solid #0f172a;
      }

      .mobile-nav-list {
        list-style: none;
        margin: 1.25rem 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .mobile-nav-link {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        padding: 0.78rem 0.95rem;
        border-radius: 10px;
        text-decoration: none;
        font-family: var(--font-display);
        font-size: 1rem;
        font-weight: 600;
        color: var(--color-text-secondary);
        background: #ffffff;
        border: 2px solid transparent;

        &:hover,
        &.mobile-nav-link--active {
          color: #0f172a;
          background: #dbeafe;
          border-color: #0f172a;
          box-shadow: 3px 3px 0px #0f172a;
        }
      }

      .mobile-index {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: #3b66f5;
      }
    `,
  ],
})
export class NavbarComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  readonly motion = inject(MotionService);
  readonly game = inject(GameStateService);

  readonly menuIcon = Menu;
  readonly closeIcon = X;
  readonly arrowIcon = ArrowUpRight;
  readonly trophyIcon = Trophy;
  readonly zapIcon = Zap;

  readonly isScrolled = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly isHomeRoute = signal(true);

  readonly navItems: NavLinkItem[] = [
    { label: 'Home', sectionId: 'home' },
    { label: 'About', sectionId: 'about' },
    { label: 'Services', sectionId: 'services' },
    { label: 'Work', sectionId: 'work' },
    { label: 'Process', sectionId: 'process' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  ngOnInit(): void {
    this.updateRouteFlag(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateRouteFlag(e.urlAfterRedirects);
        this.mobileMenuOpen.set(false);
      });

    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 24);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 24);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  navigateToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeMobileMenu();

    if (this.isHomeRoute()) {
      this.motion.scrollToTarget(sectionId);
      return;
    }

    this.router.navigate(['/']).then(() => {
      window.setTimeout(() => {
        this.motion.scrollToTarget(sectionId);
      }, 90);
    });
  }

  private updateRouteFlag(url: string): void {
    const clean = url.split('#')[0].split('?')[0];
    this.isHomeRoute.set(clean === '/' || clean === '');
  }
}
