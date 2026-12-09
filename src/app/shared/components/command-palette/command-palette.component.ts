import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DOCUMENT,
  ElementRef,
  EventEmitter,
  HostListener,
  Injector,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  PLATFORM_ID,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  LucideAngularModule,
  Search,
  Compass,
  FolderGit2,
  X,
  ArrowRight,
  ExternalLink,
} from 'lucide-angular';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';
import { MotionService } from '../../../core/services/motion.service';

interface CommandAction {
  id: string;
  group: 'Sections' | 'Case Studies' | 'Connect';
  label: string;
  meta: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    @if (open) {
      <div
        class="cmd-backdrop"
        (click)="closePalette()"
        aria-hidden="true"
      ></div>
      <div
        id="command-palette-dialog"
        class="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation command palette"
        data-lenis-prevent
      >
        <div class="cmd-search-bar">
          <lucide-icon [img]="searchIcon" class="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            #searchInput
            type="text"
            [value]="query()"
            (input)="onQueryInput($event)"
            placeholder="Jump to a section, project case study, or LinkedIn..."
            class="cmd-input"
            aria-label="Filter navigation commands"
          />
          <button
            type="button"
            class="cmd-close"
            (click)="closePalette()"
            aria-label="Close command palette"
          >
            <lucide-icon [img]="closeIcon" class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div class="cmd-results" role="listbox" aria-label="Available navigation actions" data-lenis-prevent>
          @if (filteredActions().length === 0) {
            <div class="cmd-empty">
              No matching sections or projects found for "{{ query() }}".
            </div>
          } @else {
            @for (item of filteredActions(); track item.id; let idx = $index) {
              <button
                #optionButton
                type="button"
                role="option"
                class="cmd-item"
                [class.cmd-item--active]="selectedIndex() === idx"
                [attr.aria-selected]="selectedIndex() === idx"
                (mouseenter)="selectedIndex.set(idx)"
                (click)="executeAction(item)"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <span class="cmd-icon">
                    <lucide-icon
                      [img]="item.group === 'Case Studies' ? folderIcon : item.group === 'Connect' ? externalIcon : compassIcon"
                      class="w-3.5 h-3.5"
                      aria-hidden="true"
                    />
                  </span>
                  <div class="text-left min-w-0">
                    <div class="text-sm font-medium text-slate-900 truncate">{{ item.label }}</div>
                    <div class="text-[11px] font-mono-tech text-slate-500 truncate">{{ item.group }} • {{ item.meta }}</div>
                  </div>
                </div>
                <lucide-icon [img]="arrowIcon" class="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              </button>
            }
          }
        </div>

        <div class="cmd-footer">
          <span class="font-mono-tech text-[11px] text-slate-500">
            ↑↓ Navigate • Enter Select • Esc Close
          </span>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .cmd-backdrop {
        position: fixed;
        inset: 0;
        z-index: 85;
        background: rgba(15, 23, 42, 0.36);
        backdrop-filter: blur(4px);
      }

      .cmd-dialog {
        position: fixed;
        top: min(16vh, 130px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 90;
        width: min(600px, calc(100vw - 2rem));
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.12);
        box-shadow: 0 28px 70px rgba(15, 23, 42, 0.2);
        overflow: hidden;
      }

      .cmd-search-bar {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.9rem 1.1rem;
        border-bottom: 1px solid rgba(15, 23, 42, 0.08);
      }

      .cmd-input {
        flex: 1;
        border: none;
        outline: none;
        background: transparent;
        font-size: 0.94rem;
        color: #0f172a;

        &::placeholder {
          color: #94a3b8;
        }
      }

      .cmd-close {
        width: 30px;
        height: 30px;
        border-radius: 8px;
        border: 1px solid rgba(15, 23, 42, 0.1);
        background: #f8fafc;
        color: #475569;
        display: grid;
        place-items: center;
        cursor: pointer;

        &:hover {
          color: #0f172a;
          background: #f1f5f9;
        }
      }

      .cmd-results {
        max-height: 340px;
        overflow-y: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        padding: 0.45rem;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }

      .cmd-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        width: 100%;
        padding: 0.65rem 0.8rem;
        border-radius: 10px;
        border: none;
        background: transparent;
        cursor: pointer;
        transition: background 120ms ease;

        &.cmd-item--active {
          background: rgba(37, 99, 235, 0.08);
        }
      }

      .cmd-icon {
        width: 28px;
        height: 28px;
        border-radius: 7px;
        background: rgba(37, 99, 235, 0.09);
        color: #2563eb;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .cmd-empty {
        padding: 2rem 1rem;
        text-align: center;
        font-size: 0.88rem;
        color: #64748b;
      }

      .cmd-footer {
        padding: 0.55rem 1.1rem;
        border-top: 1px solid rgba(15, 23, 42, 0.07);
        background: #f8fafc;
      }
    `,
  ],
})
export class CommandPaletteComponent implements OnChanges, OnDestroy {
  @Input() open = false;
  @Output() closed = new EventEmitter<void>();

  @ViewChild('searchInput') private searchInput?: ElementRef<HTMLInputElement>;
  @ViewChildren('optionButton') private optionButtons?: QueryList<ElementRef<HTMLButtonElement>>;
  private scrollLocked = false;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly searchIcon = Search;
  readonly compassIcon = Compass;
  readonly folderIcon = FolderGit2;
  readonly closeIcon = X;
  readonly arrowIcon = ArrowRight;
  readonly externalIcon = ExternalLink;

  readonly query = signal('');
  readonly selectedIndex = signal(0);

  private readonly baseActions: CommandAction[] = [
    ...[
      { id: 'home', label: 'Home' },
      { id: 'demo', label: 'Featured Platform Demo' },
      { id: 'about', label: 'About' },
      { id: 'services', label: 'Capabilities & Solutions' },
      { id: 'work', label: 'Projects' },
      { id: 'architecture', label: 'Inside the Engineering Lab' },
      { id: 'toolkit', label: 'Technical Expertise' },
      { id: 'experience', label: 'Experience' },
      { id: 'industries', label: 'Industries' },
      { id: 'process', label: 'Engineering Process' },
      { id: 'engagement', label: 'Collaboration' },
      { id: 'contact', label: 'Contact' },
    ].map((sec) => ({
      id: `sec-${sec.id}`,
      group: 'Sections' as const,
      label: sec.label,
      meta: `#${sec.id}`,
      run: () => this.goToSection(sec.id),
    })),
    ...this.data.projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Case Studies' as const,
      label: p.title,
      meta: p.category,
      run: () => {
        this.closePalette();
        void this.router.navigate(['/work', p.slug]);
      },
    })),
    ...(this.data.siteConfig.contact.linkedinUrl
      ? [
          {
            id: 'ext-linkedin',
            group: 'Connect' as const,
            label: 'LinkedIn Profile',
            meta: 'Open external profile',
            run: () => {
              this.closePalette();
              window.open(this.data.siteConfig.contact.linkedinUrl, '_blank', 'noopener,noreferrer');
            },
          },
        ]
      : []),
    ...(this.data.siteConfig.contact.whatsappUrl
      ? [
          {
            id: 'ext-whatsapp',
            group: 'Connect' as const,
            label: `WhatsApp (${this.data.siteConfig.contact.phone ?? 'Direct'})`,
            meta: 'Start direct message',
            run: () => {
              this.closePalette();
              window.open(this.data.siteConfig.contact.whatsappUrl, '_blank', 'noopener,noreferrer');
            },
          },
        ]
      : []),
  ];

  readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) {
      return this.baseActions;
    }
    return this.baseActions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.meta.toLowerCase().includes(q)
    );
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['open'] || !isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.open) {
      if (!this.scrollLocked) {
        this.motion.pauseSmoothScroll();
        this.scrollLocked = true;
      }
      this.query.set('');
      this.selectedIndex.set(0);
      afterNextRender(
        () => this.searchInput?.nativeElement.focus(),
        { injector: this.injector }
      );
    } else {
      this.unlockScroll();
    }
  }

  ngOnDestroy(): void {
    this.unlockScroll();
  }

  private unlockScroll(): void {
    if (this.scrollLocked) {
      this.motion.resumeSmoothScroll();
      this.scrollLocked = false;
    }
  }

  onQueryInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.query.set(val);
    this.selectedIndex.set(0);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.open || !isPlatformBrowser(this.platformId)) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closePalette();
      return;
    }

    const items = this.filteredActions();
    if (items.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.selectedIndex.update((i) => (i + 1) % items.length);
      this.scrollActiveOptionIntoView();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.selectedIndex.update((i) => (i - 1 + items.length) % items.length);
      this.scrollActiveOptionIntoView();
    } else if (event.key === 'Enter' && this.document.activeElement === this.searchInput?.nativeElement) {
      event.preventDefault();
      this.executeAction(items[this.selectedIndex()]);
    }
  }

  private scrollActiveOptionIntoView(): void {
    const btn = this.optionButtons?.get(this.selectedIndex())?.nativeElement;
    btn?.scrollIntoView({ block: 'nearest' });
  }

  executeAction(item: CommandAction): void {
    item.run();
  }

  closePalette(): void {
    this.unlockScroll();
    this.closed.emit();
  }

  private goToSection(sectionId: string): void {
    this.closePalette();
    const cleanUrl = this.router.url.split('#')[0].split('?')[0];
    if (cleanUrl === '/' || cleanUrl === '') {
      if (isPlatformBrowser(this.platformId)) {
        window.requestAnimationFrame(() => this.motion.scrollToTarget(sectionId));
      } else {
        this.motion.scrollToTarget(sectionId);
      }
      return;
    }
    this.router.navigate(['/']).then(() => {
      this.motion.scrollToTargetWhenReady(sectionId);
    });
  }
}
