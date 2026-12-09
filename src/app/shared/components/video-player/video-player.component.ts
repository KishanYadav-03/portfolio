import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LucideAngularModule, Play, Pause, Maximize2, FileText, AlertCircle } from 'lucide-angular';

/**
 * Reusable lazy-loading video player supporting direct MP4/WebM files and approved HTTPS embeds
 * (YouTube / Vimeo). Audio never auto-plays, video streams load only after user interaction,
 * and missing video URLs render a clean fallback without errors.
 */
@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <div class="vp-shell">
      @if (!videoUrl) {
        <div class="vp-empty">
          <span class="font-mono-tech text-xs text-slate-400">
            Demonstration media slot ready — configure <code>videoUrl</code> to activate playback.
          </span>
        </div>
      } @else if (hasError()) {
        <div class="vp-empty text-rose-300" role="alert">
          <lucide-icon [img]="alertIcon" class="w-5 h-5 shrink-0" aria-hidden="true" />
          <span class="text-sm">Video media could not be loaded. Check the asset path or try again.</span>
        </div>
      } @else if (!activated()) {
        <div class="vp-poster-stage">
          @if (posterUrl) {
            <img [src]="posterUrl" [alt]="title + ' video poster'" loading="lazy" class="vp-poster-img" />
          } @else {
            <div class="vp-poster-fallback"></div>
          }
          <div class="vp-poster-scrim">
            <button
              type="button"
              class="vp-play-launch"
              (click)="activatePlayback()"
              [attr.aria-label]="'Play demonstration video: ' + title"
            >
              <span class="vp-play-circle">
                <lucide-icon [img]="playIcon" class="w-5 h-5 translate-x-[1px]" aria-hidden="true" />
              </span>
              <span class="text-sm font-display font-semibold text-white">Watch Demonstration</span>
              @if (duration) {
                <span class="font-mono-tech text-xs text-slate-300">{{ duration }}</span>
              }
            </button>
          </div>
        </div>
      } @else {
        @if (safeEmbedUrl(); as embed) {
          <div class="vp-aspect">
            <iframe
              [src]="embed"
              [title]="title"
              loading="lazy"
              allow="encrypted-media; picture-in-picture"
              allowfullscreen
              class="w-full h-full border-0"
            ></iframe>
          </div>
        } @else if (directMediaUrl()) {
          <div class="vp-direct-wrap">
            <div class="vp-aspect">
              <video
                #videoEl
                class="w-full h-full object-contain bg-slate-950"
                preload="metadata"
                playsinline
                [poster]="posterUrl"
                (play)="isPlaying.set(true)"
                (pause)="isPlaying.set(false)"
                (ended)="isPlaying.set(false)"
                (error)="hasError.set(true)"
              >
                @if (videoUrl.toLowerCase().endsWith('.webm')) {
                  <source [src]="videoUrl" type="video/webm" />
                } @else {
                  <source [src]="videoUrl" type="video/mp4" />
                }
                @if (captionsUrl) {
                  <track kind="captions" [src]="captionsUrl" srclang="en" label="English" default />
                }
              </video>
            </div>
            <div class="vp-controls">
              <button
                type="button"
                class="vp-ctrl-btn"
                (click)="togglePlay()"
                [attr.aria-label]="isPlaying() ? 'Pause video' : 'Play video'"
              >
                <lucide-icon [img]="isPlaying() ? pauseIcon : playIcon" class="w-4 h-4" aria-hidden="true" />
                <span>{{ isPlaying() ? 'Pause' : 'Play' }}</span>
              </button>
              <button
                type="button"
                class="vp-ctrl-btn"
                (click)="requestFullscreen()"
                aria-label="Enter fullscreen playback"
              >
                <lucide-icon [img]="fullscreenIcon" class="w-4 h-4" aria-hidden="true" />
                <span>Fullscreen</span>
              </button>
            </div>
          </div>
        }
      }

      @if (transcript) {
        <div class="vp-transcript-bar">
          <button
            type="button"
            class="vp-transcript-toggle"
            (click)="showTranscript.update((v) => !v)"
            [attr.aria-expanded]="showTranscript()"
          >
            <lucide-icon [img]="transcriptIcon" class="w-3.5 h-3.5" aria-hidden="true" />
            <span>{{ showTranscript() ? 'Hide Transcript' : 'Read Demonstration Transcript' }}</span>
          </button>
          @if (showTranscript()) {
            <p class="vp-transcript-body">{{ transcript }}</p>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .vp-shell {
        border-radius: 14px;
        overflow: hidden;
        background: #0d131f;
        border: 1px solid rgba(255, 255, 255, 0.12);
      }

      .vp-aspect {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        background: #070b13;
      }

      .vp-poster-stage {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
      }

      .vp-poster-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .vp-poster-fallback {
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at 30% 30%, rgba(37, 99, 235, 0.25), transparent 60%), #0b1120;
      }

      .vp-poster-scrim {
        position: absolute;
        inset: 0;
        background: rgba(7, 11, 19, 0.45);
        display: grid;
        place-items: center;
      }

      .vp-play-launch {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.65rem 1.25rem;
        border-radius: 9999px;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.22);
        cursor: pointer;
        transition: transform 160ms ease, background 160ms ease;

        &:hover {
          transform: scale(1.03);
          background: #2563eb;
        }
      }

      .vp-play-circle {
        width: 34px;
        height: 34px;
        border-radius: 9999px;
        background: #ffffff;
        color: #0f172a;
        display: grid;
        place-items: center;
      }

      .vp-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.55rem 0.9rem;
        background: #0f172a;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .vp-ctrl-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.35rem 0.75rem;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #f8fafc;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        cursor: pointer;

        &:hover {
          background: rgba(37, 99, 235, 0.4);
        }
      }

      .vp-empty {
        padding: 2rem 1.25rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.6rem;
        text-align: center;
      }

      .vp-transcript-bar {
        padding: 0.75rem 1rem;
        background: #111827;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .vp-transcript-toggle {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        background: transparent;
        border: none;
        padding: 0;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: #93c5fd;
        cursor: pointer;
      }

      .vp-transcript-body {
        margin: 0.6rem 0 0;
        font-size: 0.82rem;
        line-height: 1.55;
        color: #cbd5e1;
      }
    `,
  ],
})
export class VideoPlayerComponent implements OnChanges {
  @Input() videoUrl?: string;
  @Input() posterUrl?: string;
  @Input() captionsUrl?: string;
  @Input() duration?: string;
  @Input() transcript?: string;
  @Input({ required: true }) title!: string;

  @ViewChild('videoEl') private videoEl?: ElementRef<HTMLVideoElement>;

  private readonly sanitizer = inject(DomSanitizer);

  readonly playIcon = Play;
  readonly pauseIcon = Pause;
  readonly fullscreenIcon = Maximize2;
  readonly transcriptIcon = FileText;
  readonly alertIcon = AlertCircle;

  readonly activated = signal(false);
  readonly isPlaying = signal(false);
  readonly hasError = signal(false);
  readonly showTranscript = signal(false);
  readonly safeEmbedUrl = signal<SafeResourceUrl | null>(null);
  readonly directMediaUrl = signal<string | null>(null);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['videoUrl']) {
      this.activated.set(false);
      this.hasError.set(false);
      this.isPlaying.set(false);
      this.resolveSource();
    }
  }

  activatePlayback(): void {
    if (!this.resolveSource()) {
      this.hasError.set(true);
      return;
    }
    this.activated.set(true);
  }

  togglePlay(): void {
    const el = this.videoEl?.nativeElement;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  }

  requestFullscreen(): void {
    const el = this.videoEl?.nativeElement;
    if (el && typeof el.requestFullscreen === 'function') {
      void el.requestFullscreen();
    }
  }

  private resolveSource(): boolean {
    const url = (this.videoUrl ?? '').trim();
    if (!url) {
      this.safeEmbedUrl.set(null);
      this.directMediaUrl.set(null);
      return false;
    }

    // Same-origin or relative mp4/webm
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url) && /\.(mp4|webm)(\?.*)?$/i.test(url)) {
      this.safeEmbedUrl.set(null);
      this.directMediaUrl.set(url);
      return true;
    }

    try {
      const parsed = new URL(url, window.location.origin);
      if (parsed.protocol !== 'https:' && parsed.origin !== window.location.origin) {
        return false;
      }
      const host = parsed.hostname.toLowerCase();
      if (host === 'youtube.com' || host === 'www.youtube.com') {
        const vid = parsed.searchParams.get('v');
        if (vid) {
          this.directMediaUrl.set(null);
          this.safeEmbedUrl.set(
            this.sanitizer.bypassSecurityTrustResourceUrl(
              `https://www.youtube.com/embed/${encodeURIComponent(vid)}?rel=0`
            )
          );
          return true;
        }
      }
      if (host === 'youtu.be' && parsed.pathname.length > 1) {
        const vid = parsed.pathname.slice(1);
        this.directMediaUrl.set(null);
        this.safeEmbedUrl.set(
          this.sanitizer.bypassSecurityTrustResourceUrl(
            `https://www.youtube.com/embed/${encodeURIComponent(vid)}?rel=0`
          )
        );
        return true;
      }
      if (host === 'vimeo.com' && /^\/\d+$/.test(parsed.pathname)) {
        const vid = parsed.pathname.slice(1);
        this.directMediaUrl.set(null);
        this.safeEmbedUrl.set(
          this.sanitizer.bypassSecurityTrustResourceUrl(
            `https://player.vimeo.com/video/${encodeURIComponent(vid)}`
          )
        );
        return true;
      }
      if (/\.(mp4|webm)$/i.test(parsed.pathname)) {
        this.safeEmbedUrl.set(null);
        this.directMediaUrl.set(parsed.toString());
        return true;
      }
    } catch {
      return false;
    }

    return false;
  }
}
