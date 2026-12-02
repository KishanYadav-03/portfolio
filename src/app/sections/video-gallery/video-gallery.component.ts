import { CommonModule } from '@angular/common';
import {
  Component,
  HostListener,
  inject,
  signal,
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
  imports: [CommonModule, RouterLink, LucideAngularModule, RevealOnScrollDirective],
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

                @if (item.videoUrl) {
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
                  @if (item.videoUrl) {
                    <button
                      type="button"
                      class="btn-secondary text-xs py-2 px-3.5"
                      (click)="openModal(item)"
                    >
                      <lucide-icon [img]="playIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Watch Walkthrough</span>
                    </button>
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
          class="video-modal-backdrop"
          (click)="closeModal()"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="video.title"
        >
          <div class="video-modal-panel" (click)="$event.stopPropagation()">
            <div class="modal-head">
              <div>
                <span class="font-mono-tech text-xs text-cyan-700">{{ video.category }}</span>
                <h3 class="font-display text-lg font-semibold text-slate-900 m-0">
                  {{ video.title }}
                </h3>
              </div>
              <button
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
              } @else {
                <iframe
                  [src]="getSafeEmbedUrl(video.videoUrl!)"
                  [title]="video.title"
                  class="w-full h-full rounded-lg border-0"
                  allow="encrypted-media; picture-in-picture"
                  allowfullscreen
                ></iframe>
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
  private readonly data = inject(PortfolioDataService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly videos = this.data.videos;
  readonly playIcon = Play;
  readonly closeIcon = X;
  readonly filmIcon = Film;
  readonly clockIcon = Clock;
  readonly arrowIcon = ArrowUpRight;

  readonly activeVideo = signal<VideoItem | null>(null);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.activeVideo()) {
      this.closeModal();
    }
  }

  openModal(video: VideoItem): void {
    if (!video.videoUrl) {
      return;
    }
    this.activeVideo.set(video);
  }

  closeModal(): void {
    this.activeVideo.set(null);
  }

  isDirectMedia(url: string): boolean {
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  }

  getSafeEmbedUrl(url: string): SafeResourceUrl {
    let embedUrl = url;
    const ytMatch = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch?.[1]) {
      embedUrl = `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=0&rel=0`;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }
}
