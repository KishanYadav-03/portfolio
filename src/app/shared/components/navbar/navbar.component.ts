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
import { LucideAngularModule, Menu, X, ArrowUpRight, Command } from 'lucide-angular';
import { MotionService } from '../../../core/services/motion.service';
import { GameStateService } from '../../../core/services/game-state.service';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { CommandPaletteComponent } from '../command-palette/command-palette.component';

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
    MagneticDirective,
    CommandPaletteComponent,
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
          <button
            type="button"
            class="cmd-trigger"
            (click)="openCommandPalette()"
            aria-label="Open quick navigation palette (Ctrl+K or Cmd+K)"
            title="Quick navigation (Ctrl+K / Cmd+K)"
          >
            <lucide-icon [img]="commandIcon" class="w-3.5 h-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href="#contact"
            (click)="navigateToSection($event, 'contact')"
            appMagnetic
            class="nav-cta"
          >
            <span>Let's Connect</span>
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

    <app-command-palette
      [open]="commandPaletteOpen()"
      (closed)="commandPaletteOpen.set(false)"
    />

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
        data-lenis-prevent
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
          <span>Let's Connect</span>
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
        background: rgba(250, 249, 246, 0.88);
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
        background: rgba(255, 255, 255, 0.86);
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
        padding: 0.42rem 0.9rem;
        border-radius: var(--radius-full);
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--color-text-secondary);
        text-decoration: none;
        transition: color 180ms ease, background 180ms ease;

        &:hover {
          color: #0f172a;
        }

        &.nav-link--active {
          color: #ffffff;
          background: #0f172a;
        }
      }

      .nav-actions {
        display: flex;
        align-items: center;
        gap: 0.55rem;
      }

      .cmd-trigger {
        display: none;
        align-items: center;
        gap: 0.25rem;
        padding: 0.42rem 0.65rem;
        border-radius: var(--radius-full);
        background: rgba(255, 255, 255, 0.86);
        border: 1px solid rgba(15, 23, 42, 0.1);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #475569;
        cursor: pointer;
        transition: border-color 160ms ease, color 160ms ease;

        @media (min-width: 1024px) {
          display: inline-flex;
        }

        &:hover {
          color: #2563eb;
          border-color: rgba(37, 99, 235, 0.35);
        }
      }

      .nav-cta {
        display: none;
        align-items: center;
        gap: 0.4rem;
        padding: 0.54rem 1.05rem;
        border-radius: var(--radius-full);
        background: #0f172a;
        color: #ffffff;
        font-family: var(--font-display);
        font-size: 0.83rem;
        font-weight: 600;
        text-decoration: none;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.14);
        transition: transform 160ms var(--ease-out-expo), background 160ms ease;

        @media (min-width: 640px) {
          display: inline-flex;
        }

        &:hover {
          background: var(--color-accent-primary);
          transform: translateY(-1px);
        }
      }

      .mobile-toggle {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: var(--radius-full);
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(15, 23, 42, 0.12);
        color: #0f172a;
        cursor: pointer;

        @media (min-width: 1024px) {
          display: none;
        }
      }

      .mobile-backdrop {
        position: fixed;
        inset: 0;
        z-index: var(--z-drawer);
        background: rgba(15, 23, 42, 0.36);
        backdrop-filter: blur(4px);
      }

      .mobile-drawer {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        width: min(340px, 88vw);
        z-index: calc(var(--z-drawer) + 1);
        padding: 1.5rem;
        background: #faf9f6;
        border-left: 1px solid var(--color-border);
        box-shadow: -20px 0 50px rgba(15, 23, 42, 0.12);
        display: flex;
        flex-direction: column;
      }

      .mobile-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--color-border);
      }

      .mobile-nav-list {
        list-style: none;
        padding: 1.5rem 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }

      .mobile-nav-link {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        padding: 0.72rem 0.9rem;
        border-radius: 12px;
        font-family: var(--font-display);
        font-size: 1.02rem;
        font-weight: 500;
        color: #334155;
        text-decoration: none;

        &.mobile-nav-link--active {
          background: rgba(37, 99, 235, 0.09);
          color: #1d4ed8;
          font-weight: 600;
        }
      }

      .mobile-index {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        color: #94a3b8;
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
  readonly commandIcon = Command;

  readonly isScrolled = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly commandPaletteOpen = signal(false);
  readonly isHomeRoute = signal(true);

  readonly navItems: NavLinkItem[] = [
    { label: 'Home', sectionId: 'home' },
    { label: 'About', sectionId: 'about' },
    { label: 'Expertise', sectionId: 'services' },
    { label: 'Projects', sectionId: 'work' },
    { label: 'Experience', sectionId: 'experience' },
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
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Optional Cmd/Ctrl+K quick navigation palette (only when no other modal input conflicts)
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.commandPaletteOpen.update((v) => !v);
      return;
    }

    if (!this.mobileMenuOpen()) {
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

  openCommandPalette(): void {
    this.commandPaletteOpen.set(true);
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
