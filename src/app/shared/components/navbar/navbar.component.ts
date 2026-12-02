import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  HostListener,
  Injector,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
    RouterLink,
    LucideAngularModule,
    MagneticDirective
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
          <div
            class="hud-xp-pill"
            [title]="'Level ' + game.level() + ' • ' + game.xp() + ' XP • ' + game.unlockedCount() + '/' + game.totalBadgesCount + ' Badges'"
            aria-label="Portfolio exploration level and XP"
          >
            <span class="hud-lvl">LVL {{ game.level() }}</span>
            <span class="hud-xp">
              <lucide-icon [img]="zapIcon" class="w-3 h-3 text-amber-600" aria-hidden="true" />
              {{ game.xp() }}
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
            #mobileMenuTrigger
            type="button"
            class="mobile-toggle"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            [attr.aria-controls]="mobileMenuOpen() ? 'mobile-nav-drawer' : null"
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
          <span class="font-mono-tech text-xs font-semibold text-slate-900">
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
          background-color 240ms ease,
          border-color 240ms ease,
          box-shadow 240ms ease;
        border-bottom: 1px solid transparent;
      }

      .nav-shell--scrolled {
        background: rgba(250, 249, 246, 0.86);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border-bottom-color: rgba(15, 23, 42, 0.08);
        box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
      }

      .scroll-progress-bar {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        transform-origin: left center;
        background: var(--gradient-accent);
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
        gap: 0.55rem;
        font-family: var(--font-display);
        font-size: 1rem;
        font-weight: 700;
        letter-spacing: -0.025em;
        color: #0f172a;
        white-space: nowrap;
      }

      .brand-dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #059669;
        box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.16);
        flex-shrink: 0;
      }

      .nav-links {
        display: none;
        list-style: none;
        margin: 0;
        padding: 0.28rem;
        border-radius: var(--radius-full);
        background: rgba(255, 255, 255, 0.85);
        border: 1px solid rgba(15, 23, 42, 0.09);
        box-shadow: var(--shadow-sm);
        gap: 0.15rem;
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
        padding: 0.42rem 0.88rem;
        font-family: var(--font-body);
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--color-text-secondary);
        text-decoration: none;
        border-radius: var(--radius-full);
        transition: background 160ms ease, color 160ms ease;

        &:hover {
          background: rgba(15, 23, 42, 0.04);
          color: #0f172a;
        }
      }

      .nav-link--active {
        background: #0f172a;
        color: #ffffff;

        &:hover {
          background: #0f172a;
          color: #ffffff;
        }
      }

      .nav-actions {
        display: flex;
        align-items: center;
        gap: 0.65rem;
      }

      .hud-xp-pill {
        display: none;
        align-items: center;
        gap: 0.5rem;
        padding: 0.36rem 0.72rem;
        border-radius: var(--radius-full);
        background: rgba(255, 255, 255, 0.85);
        border: 1px solid rgba(15, 23, 42, 0.09);
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 600;
        color: #334155;
      }

      @media (min-width: 1200px) {
        .hud-xp-pill {
          display: inline-flex;
        }
      }

      .hud-lvl {
        padding: 0.12rem 0.45rem;
        border-radius: var(--radius-full);
        background: rgba(37, 99, 235, 0.1);
        color: #1d4ed8;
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
        padding: 0.56rem 1.15rem;
        border-radius: var(--radius-full);
        background: #0f172a;
        color: #ffffff;
        font-family: var(--font-display);
        font-size: 0.85rem;
        font-weight: 600;
        text-decoration: none;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.15);
        transition: transform 160ms ease, background 160ms ease, box-shadow 160ms ease;

        &:hover {
          background: #2563eb;
          box-shadow: 0 8px 22px rgba(37, 99, 235, 0.28);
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
        border-radius: var(--radius-full);
        background: #ffffff;
        border: 1px solid var(--color-border-subtle);
        box-shadow: var(--shadow-sm);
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
        backdrop-filter: blur(4px);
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
        background: #faf9f6;
        border-left: 1px solid var(--color-border-subtle);
        box-shadow: var(--shadow-lg);
        animation: slideInDrawer 260ms var(--ease-out-expo) forwards;
      }

      @keyframes slideInDrawer {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
      }

      .mobile-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--color-border-subtle);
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
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.2);
      }

      .mobile-nav-list {
        list-style: none;
        margin: 1.25rem 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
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
        border: 1px solid var(--color-border-subtle);

        &:hover,
        &.mobile-nav-link--active {
          color: #ffffff;
          background: #0f172a;
          border-color: #0f172a;

          .mobile-index {
            color: #93c5fd;
          }
        }
      }

      .mobile-index {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: #2563eb;
      }
    `,
  ],
})
export class NavbarComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);
  @ViewChild('mobileMenuTrigger') private mobileMenuTrigger?: ElementRef<HTMLButtonElement>;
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
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((e) => {
        this.updateRouteFlag(e.urlAfterRedirects);
        this.closeMobileMenu();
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

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!isPlatformBrowser(this.platformId) || !this.mobileMenuOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeMobileMenu();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const drawer = this.document.getElementById('mobile-nav-drawer');
    if (!drawer) {
      return;
    }

    const focusable = Array.from(
      drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    );
    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeElement = this.document.activeElement;
    if (!drawer.contains(activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  toggleMobileMenu(): void {
    if (this.mobileMenuOpen()) {
      this.closeMobileMenu();
      return;
    }

    this.mobileMenuOpen.set(true);
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(
        () => {
          if (this.mobileMenuOpen()) {
            this.document
              .getElementById('mobile-nav-drawer')
              ?.querySelector<HTMLElement>('.mobile-nav-link')
              ?.focus();
          }
        },
        { injector: this.injector }
      );
    }
  }

  closeMobileMenu(): void {
    if (!this.mobileMenuOpen()) {
      return;
    }
    this.mobileMenuOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      this.mobileMenuTrigger?.nativeElement.focus();
    }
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
