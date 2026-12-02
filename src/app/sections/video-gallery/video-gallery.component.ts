
import {
  Component,
  ElementRef,
  HostListener,
  Injector,
  ViewChild,
  afterNextRender,
  inject,
  signal,
  DOCUMENT
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Play,
  X,
  Film,
  Clock,
  ArrowUpRight,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { VideoItem } from '../../core/models/portfolio.models';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-video-gallery-section',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="videos" class="section-block video-section" aria-labelledby="videos-heading">
      <div class="site-container">
        <div class="video-head" appReveal>
          <div>
            <span class="section-kicker">System Walkthroughs</span>
            <h2 id="videos-heading" class="heading-section mt-4">
              See the Systems <span class="text-gradient">in Action.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Recorded walkthroughs and architecture demonstrations. Video players load on demand
            only when opened.
          </p>
        </div>

        <div class="video-grid mt-10">
          @for (item of videos; track item.id; let idx = $index) {
            <article class="video-card" appReveal [revealDelay]="idx * 55">
              <div class="video-thumb">
                @if (item.thumbnail) {
                  <img
                    [src]="item.thumbnail"
                    [alt]="item.title"
                    class="w-full h-full object-cover"
                    loading="lazy"
                  />
                } @else {
                  <div class="thumb-placeholder" aria-hidden="true">
                    <div class="thumb-grid"></div>
                    <lucide-icon [img]="filmIcon" class="w-7 h-7 text-blue-600/75" />
                    <span class="font-mono-tech text-[10px] uppercase tracking-widest text-slate-500 mt-2">
                      {{ item.category }}
                    </span>
                  </div>
                }

                <span class="duration-pill">
                  <lucide-icon [img]="clockIcon" class="w-3 h-3" aria-hidden="true" />
                  {{ item.duration }}
                </span>

                @if (isSupportedVideoUrl(item.videoUrl)) {
                  <button
                    type="button"
                    class="play-trigger"
                    (click)="openModal(item)"
                    [attr.aria-label]="'Play walkthrough video: ' + item.title"
                  >
                    <lucide-icon [img]="playIcon" class="w-5 h-5" aria-hidden="true" />
                  </button>
                }
              </div>

              <div class="video-body">
                <span class="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-700">
                  {{ item.category }}
                </span>
                <h3 class="font-display text-lg font-semibold text-slate-900 mt-2">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                  {{ item.description }}
                </p>

                <div class="video-foot mt-4">
                  @if (isSupportedVideoUrl(item.videoUrl)) {
                    <button
                      type="button"
                      class="btn-secondary text-xs py-2 px-3.5"
                      (click)="openModal(item)"
                    >
                      <lucide-icon [img]="playIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Watch Walkthrough</span>
                    </button>
                  } @else if (item.videoUrl) {
                    <span class="unavailable-badge">Unsupported video link</span>
                  } @else {
                    <span class="unavailable-badge">
                      Video link pending configuration
                    </span>
                  }

                  @if (item.relatedProjectSlug) {
                    <a
                      [routerLink]="['/work', item.relatedProjectSlug]"
                      class="case-link"
                    >
                      <span>Case Study</span>
                      <lucide-icon [img]="arrowIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Accessible Lazy-Loaded Video Modal -->
      @if (activeVideo(); as video) {
        <div
          #videoDialog
          id="video-dialog"
          class="video-modal-backdrop"
          (click)="closeModal()"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-dialog-title"
        >
          <div class="video-modal-panel" (click)="$event.stopPropagation()">
            <div class="modal-head">
              <div>
                <span class="font-mono-tech text-xs text-cyan-700">{{ video.category }}</span>
                <h3 id="video-dialog-title" class="font-display text-lg font-semibold text-slate-900 m-0">
                  {{ video.title }}
                </h3>
              </div>
              <button
                #modalCloseButton
                type="button"
                class="modal-close"
                (click)="closeModal()"
                aria-label="Close video dialog"
              >
                <lucide-icon [img]="closeIcon" class="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div class="modal-player">
              @if (isDirectMedia(video.videoUrl!)) {
                <video
                  controls
                  preload="metadata"
                  class="w-full h-full rounded-lg bg-slate-950"
                >
                  <source [src]="video.videoUrl" />
                </video>
              } @else if (getSafeEmbedUrl(video.videoUrl!); as embedUrl) {
                <iframe
                  [src]="embedUrl"
                  [title]="video.title"
                  class="w-full h-full rounded-lg border-0"
                  allow="encrypted-media; picture-in-picture"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              } @else {
                <p class="text-sm text-slate-600">This video link is not supported.</p>
              }
            </div>
          </div>
        </div>
      }
    </section>
  `,
  styles: [
    `
      .video-section {
        background: #eff2f8;
        border-top: 2px solid #0f172a;
        border-bottom: 2px solid #0f172a;
      }

      .video-head {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .video-head {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .video-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        align-items: stretch;
      }

      @media (min-width: 768px) {
        .video-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1200px) {
        .video-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .video-card {
        display: flex;
        flex-direction: column;
        height: 100%;
        border-radius: 16px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 5px 5px 0px #0f172a;
        overflow: hidden;
      }

      .video-thumb {
        position: relative;
        aspect-ratio: 16 / 9;
        background: #faf9f5;
        border-bottom: 2px solid #0f172a;
        overflow: hidden;
      }

      .thumb-placeholder {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      .thumb-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(59, 102, 245, 0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(59, 102, 245, 0.06) 1px, transparent 1px);
        background-size: 28px 28px;
      }

      .duration-pill {
        position: absolute;
        bottom: 0.65rem;
        right: 0.65rem;
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        padding: 0.22rem 0.55rem;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid rgba(15, 23, 42, 0.1);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: var(--color-text-primary);
      }

      .play-trigger {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 52px;
        height: 52px;
        border-radius: 9999px;
        background: #3b66f5;
        border: 1px solid rgba(255, 255, 255, 0.45);
        color: #ffffff;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 12px 26px rgba(59, 102, 245, 0.35);
      }

      .video-body {
        display: flex;
        flex-direction: column;
        flex: 1;
        padding: 1.25rem;
      }

      .video-foot {
        margin-top: auto;
        padding-top: 1rem;
        border-top: 1px solid var(--color-border-subtle);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
      }

      .unavailable-badge {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        color: var(--color-text-muted);
      }

      .case-link {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--color-accent-primary);
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }
      }

      .video-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: var(--z-modal);
        background: rgba(15, 23, 42, 0.56);
        backdrop-filter: blur(8px);
        display: grid;
        place-items: center;
        padding: 1.25rem;
      }

      .video-modal-panel {
        width: min(880px, 100%);
        border-radius: 20px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        padding: 1.25rem;
        box-shadow: 8px 8px 0px #0f172a;
      }

      .modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .modal-close {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: #f1f5f9;
        border: 1px solid rgba(15, 23, 42, 0.1);
        color: var(--color-text-primary);
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      .modal-player {
        width: 100%;
        aspect-ratio: 16 / 9;
      }
    `,
  ],
})
export class VideoGallerySectionComponent {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly data = inject(PortfolioDataService);
  private readonly sanitizer = inject(DomSanitizer);
  @ViewChild('videoDialog') private videoDialog?: ElementRef<HTMLElement>;
  @ViewChild('modalCloseButton') private modalCloseButton?: ElementRef<HTMLButtonElement>;
  private previousFocus: HTMLElement | null = null;

  readonly videos = this.data.videos;
  readonly playIcon = Play;
  readonly closeIcon = X;
  readonly filmIcon = Film;
  readonly clockIcon = Clock;
  readonly arrowIcon = ArrowUpRight;

  readonly activeVideo = signal<VideoItem | null>(null);

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.activeVideo()) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeModal();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const dialog = this.videoDialog?.nativeElement;
    if (!dialog) {
      return;
    }

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), iframe, video[controls], a[href], [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeElement = this.document.activeElement;
    if (!dialog.contains(activeElement)) {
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

  openModal(video: VideoItem): void {
    if (!this.isSupportedVideoUrl(video.videoUrl)) {
      return;
    }
    this.previousFocus =
      this.document.activeElement instanceof HTMLElement
        ? this.document.activeElement
        : null;
    this.activeVideo.set(video);
    afterNextRender(
      () => {
        if (this.activeVideo()) {
          this.modalCloseButton?.nativeElement.focus();
        }
      },
      { injector: this.injector }
    );
  }

  closeModal(): void {
    if (!this.activeVideo()) {
      return;
    }
    this.activeVideo.set(null);
    this.previousFocus?.focus();
    this.previousFocus = null;
  }

  isDirectMedia(url: string): boolean {
    const parsed = this.parseUrl(url);
    return Boolean(
      parsed &&
        this.isAllowedProtocol(parsed) &&
        /\.(mp4|webm|ogg)$/i.test(parsed.pathname)
    );
  }

  isSupportedVideoUrl(url?: string): boolean {
    return Boolean(url && (this.isDirectMedia(url) || this.getEmbedUrl(url)));
  }

  getSafeEmbedUrl(url: string): SafeResourceUrl | null {
    const embedUrl = this.getEmbedUrl(url);
    return embedUrl ? this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl) : null;
  }

  private getEmbedUrl(url: string): string | null {
    const parsed = this.parseUrl(url);
    if (!parsed || parsed.protocol !== 'https:') {
      return null;
    }

    const host = parsed.hostname.toLowerCase();
    const youtubeHosts = new Set([
      'youtube.com',
      'www.youtube.com',
      'm.youtube.com',
      'youtu.be',
      'youtube-nocookie.com',
      'www.youtube-nocookie.com',
    ]);
    if (youtubeHosts.has(host)) {
      const id =
        host === 'youtu.be'
          ? parsed.pathname.slice(1)
          : parsed.pathname === '/watch'
            ? parsed.searchParams.get('v')
            : parsed.pathname.startsWith('/embed/')
              ? parsed.pathname.slice('/embed/'.length)
              : null;
      return id && /^[A-Za-z0-9_-]{6,}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=0&rel=0`
        : null;
    }

    if (host === 'vimeo.com' || host === 'www.vimeo.com') {
      const id = parsed.pathname.slice(1);
      return /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }

    if (host === 'player.vimeo.com') {
      const match = parsed.pathname.match(/^\/video\/(\d+)$/);
      return match ? `https://player.vimeo.com/video/${match[1]}` : null;
    }

    return null;
  }

  private parseUrl(url: string): URL | null {
    try {
      return new URL(url, this.document.baseURI);
    } catch {
      return null;
    }
  }

  private isAllowedProtocol(url: URL): boolean {
    return (
      url.protocol === 'https:' ||
      (url.protocol === 'http:' && url.origin === new URL(this.document.baseURI).origin)
    );
  }

}
