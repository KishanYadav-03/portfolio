import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import {
  LucideAngularModule,
  ArrowRight,
  ArrowDown,
  Crosshair,
  RotateCcw,
  FileText,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { GameStateService } from '../../core/services/game-state.service';
import { NeuralCoreCanvasComponent } from '../../shared/components/neural-core-canvas/neural-core-canvas.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

interface SignalOrb {
  id: number;
  xPct: number;
  yPct: number;
  label: string;
  tone: 'blue' | 'violet' | 'cyan' | 'emerald' | 'amber';
}

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [
    LucideAngularModule,
    NeuralCoreCanvasComponent,
    MagneticDirective,
    RevealOnScrollDirective,
  ],
  template: `
    <section id="home" class="hero-section" aria-label="Introduction">
      <div class="hero-ambient" aria-hidden="true">
        <div class="ambient-wash"></div>
        <div class="ambient-grid"></div>
      </div>

      <div class="site-container hero-grid">
        <div class="hero-content">
          <div class="flex flex-wrap items-center gap-3">
            <div class="hero-eyebrow">
              <span class="eyebrow-dot" aria-hidden="true"></span>
              <span>{{ profile.heroLabel }}</span>
            </div>
            @if (siteConfig.showAvailabilityIndicator) {
              <span class="availability-pill">
                <span class="status-dot" aria-hidden="true"></span>
                <span>{{ profile.availabilityLabel }}</span>
              </span>
            }
          </div>

          <h1 class="heading-hero hero-title">
            {{ profile.heroMainHeadline }}
          </h1>

          <!-- Zero-CLS rotating creative positioning line -->
          <div class="hero-rotating-wrap" aria-live="off">
            <span class="font-mono-tech text-xs font-semibold text-blue-600 uppercase tracking-[0.14em]">
              {{ profile.name }} • {{ profile.experienceLabel }}
            </span>
            <span class="rotating-sep" aria-hidden="true">/</span>
            <span class="rotating-phrase font-display font-semibold text-slate-800">
              {{ profile.heroHeadlines[phraseIndex()] }}
            </span>
          </div>

          <p class="text-lead hero-copy">
            {{ profile.heroSupportingText }}
          </p>

          <div class="hero-ctas">
            <a
              href="#work"
              (click)="scrollTo($event, 'work')"
              appMagnetic
              class="btn-primary"
            >
              <span>Explore My Work</span>
              <lucide-icon [img]="arrowRightIcon" class="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              (click)="scrollTo($event, 'contact')"
              appMagnetic
              class="btn-secondary"
            >
              <span>Let's Connect</span>
            </a>

            @if (siteConfig.resumeUrl) {
              <a
                [href]="siteConfig.resumeUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                <lucide-icon [img]="resumeIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>View Résumé</span>
              </a>
            }
          </div>

          <div class="hero-meta-bar">
            @if (profile.photoUrl && !portraitFailed()) {
              <img
                [src]="profile.photoUrl"
                [alt]="profile.photoAlt ?? profile.name"
                class="hero-mini-portrait"
                loading="eager"
                (error)="portraitFailed.set(true)"
              />
            }
            <span>Based in {{ profile.location }} • {{ profile.workingModel }}</span>
          </div>
        </div>

        <!-- Obsidian 3D Neural Core Showcase + Optional Interactive Signal Catcher -->
        <div class="hero-visual">
          <div class="visual-stage">
            <div class="stage-reticle" aria-hidden="true"></div>

            <div class="stage-hud">
              <span class="hud-label">
                <lucide-icon [img]="crosshairIcon" class="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>Neural Architecture Core</span>
              </span>
              <div class="flex items-center gap-2">
                <span class="score-chip">SIGNALS: {{ game.heroScore() }}</span>
                <button
                  type="button"
                  class="reset-orb-btn"
                  (click)="spawnNewOrb()"
                  title="Respawn interactive node"
                  aria-label="Respawn AI signal node"
                >
                  <lucide-icon [img]="resetIcon" class="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            <app-neural-core-canvas />

            @for (orb of activeOrbs(); track orb.id) {
              <button
                type="button"
                class="signal-orb"
                [attr.data-tone]="orb.tone"
                [style.left.%]="orb.xPct"
                [style.top.%]="orb.yPct"
                (click)="catchOrb(orb.id)"
                [attr.aria-label]="'Inspect ' + orb.label + ' signal node'"
              >
                <span class="orb-ping" aria-hidden="true"></span>
                <span>+{{ orb.label }}</span>
              </button>
            }

            @if (lastHitText()) {
              <div class="hit-feedback" aria-live="polite">
                {{ lastHitText() }}
              </div>
            }

            <span class="tech-tag tag-top-left" aria-hidden="true">Software &amp; Architecture</span>
            <span class="tech-tag tag-top-right" aria-hidden="true">Large Language Models</span>
            <span class="tech-tag tag-bottom-left" aria-hidden="true">Real-Time Voice AI</span>
            <span class="tech-tag tag-bottom-right" aria-hidden="true">Automation &amp; Data</span>
          </div>
        </div>
      </div>

      <div class="site-container scroll-cue-wrap">
        <a
          href="#credibility"
          (click)="scrollTo($event, 'credibility')"
          class="scroll-cue"
          aria-label="Scroll to credibility overview"
        >
          <span class="font-mono-tech text-[11px] tracking-[0.2em] uppercase">Scroll</span>
          <lucide-icon [img]="arrowDownIcon" class="w-3.5 h-3.5 scroll-cue-icon" aria-hidden="true" />
        </a>
      </div>

      <!-- Truthful Professional Credibility Strip -->
      <div id="credibility" class="credibility-band" appReveal>
        <div class="site-container">
          <div class="credibility-row">
            @for (item of profile.credibilityStrip; track item.label; let idx = $index) {
              <div class="credibility-item">
                <span class="credibility-index font-mono-tech">0{{ idx + 1 }}</span>
                <div>
                  <div class="credibility-label font-display">{{ item.label }}</div>
                  <div class="credibility-detail">{{ item.detail }}</div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero-section {
        position: relative;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-top: 90px;
        overflow: hidden;
        background: var(--color-bg-primary);
      }

      .hero-ambient {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 0;
      }

      .ambient-wash {
        position: absolute;
        top: -16%;
        right: -8%;
        width: min(740px, 74vw);
        height: min(740px, 74vw);
        border-radius: 9999px;
        background: radial-gradient(
          circle,
          rgba(37, 99, 235, 0.08) 0%,
          rgba(8, 145, 178, 0.05) 48%,
          transparent 72%
        );
        filter: blur(42px);
      }

      .ambient-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(15, 23, 42, 0.032) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(15, 23, 42, 0.032) 1px, transparent 1px);
        background-size: 64px 64px;
        mask-image: radial-gradient(ellipse at 65% 38%, black 20%, transparent 78%);
      }

      .hero-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr;
        align-items: center;
        gap: 2.5rem;
        padding-block: clamp(1.25rem, 3vw, 2.75rem);
      }

      @media (min-width: 1024px) {
        .hero-grid {
          grid-template-columns: 1.08fr 0.92fr;
          gap: 3.25rem;
        }
      }

      .hero-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 600;
        letter-spacing: 0.14em;
        color: var(--color-text-secondary);
      }

      .eyebrow-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: var(--color-accent-primary);
      }

      .availability-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.24rem 0.65rem;
        border-radius: 9999px;
        background: rgba(5, 150, 105, 0.08);
        border: 1px solid rgba(5, 150, 105, 0.22);
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 600;
        color: #065f46;
      }

      .hero-title {
        margin: 1.15rem 0 0.85rem;
      }

      .hero-rotating-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        min-height: 28px;
        margin-bottom: 1.2rem;
      }

      .rotating-sep {
        color: rgba(15, 23, 42, 0.22);
      }

      .rotating-phrase {
        font-size: 0.94rem;
      }

      .hero-copy {
        max-width: 600px;
        margin: 0 0 1.85rem;
      }

      .hero-ctas {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem;
      }

      .hero-meta-bar {
        margin-top: 1.85rem;
        display: inline-flex;
        align-items: center;
        gap: 0.65rem;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--color-text-muted);
      }

      .hero-mini-portrait {
        width: 34px;
        height: 34px;
        border-radius: 9999px;
        object-fit: cover;
        border: 1.5px solid rgba(37, 99, 235, 0.3);
      }

      .status-dot {
        width: 7px;
        height: 7px;
        flex-shrink: 0;
        border-radius: 9999px;
        background: var(--color-accent-emerald);
        box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.16);
      }

      .hero-visual {
        position: relative;
        isolation: isolate;
      }

      .hero-visual::before {
        content: '';
        position: absolute;
        z-index: 0;
        inset: -1.25rem;
        border-radius: 26px;
        background:
          radial-gradient(ellipse at 68% 42%, rgba(37, 99, 235, 0.22), transparent 45%),
          radial-gradient(ellipse at 36% 64%, rgba(34, 211, 238, 0.16), transparent 50%),
          var(--color-surface-obsidian);
        box-shadow: var(--shadow-lg);
      }

      .visual-stage {
        position: relative;
        z-index: 1;
        width: 100%;
        height: clamp(380px, 41vw, 530px);
        display: grid;
        place-items: center;
      }

      .stage-reticle {
        position: absolute;
        width: min(410px, 82%);
        aspect-ratio: 1;
        border-radius: 9999px;
        border: 1px dashed rgba(96, 165, 250, 0.26);
        pointer-events: none;
      }

      .stage-hud {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        z-index: 5;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.48rem 0.8rem;
        border-radius: var(--radius-full);
        background: rgba(15, 23, 42, 0.78);
        backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.14);
      }

      .hud-label {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: rgba(248, 250, 252, 0.8);
      }

      .score-chip {
        padding: 0.16rem 0.55rem;
        border-radius: var(--radius-full);
        background: rgba(37, 99, 235, 0.28);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #bfdbfe;
      }

      .reset-orb-btn {
        width: 24px;
        height: 24px;
        border-radius: 9999px;
        background: #1e293b;
        border: 1px solid rgba(255, 255, 255, 0.2);
        display: grid;
        place-items: center;
        cursor: pointer;
        color: rgba(248, 250, 252, 0.82);

        &:hover {
          border-color: #60a5fa;
          color: #ffffff;
        }
      }

      .signal-orb {
        position: absolute;
        transform: translate(-50%, -50%);
        z-index: 6;
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.32rem 0.72rem;
        border-radius: 9999px;
        background: rgba(15, 23, 42, 0.94);
        border: 1px solid rgba(96, 165, 250, 0.55);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #f8fafc;
        cursor: pointer;
        transition: transform 150ms ease, box-shadow 150ms ease;

        &:hover {
          transform: translate(-50%, -50%) scale(1.08);
          box-shadow: 0 10px 26px rgba(37, 99, 235, 0.35);
        }
      }

      .orb-ping {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #22d3ee;
        animation: pulseGlow 1.4s ease-in-out infinite;
      }

      .hit-feedback {
        position: absolute;
        top: 46px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 7;
        padding: 0.24rem 0.75rem;
        border-radius: 9999px;
        background: #059669;
        color: #ffffff;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        box-shadow: 0 6px 16px rgba(5, 150, 105, 0.32);
      }

      .tech-tag {
        position: absolute;
        font-family: var(--font-mono);
        font-size: 0.65rem;
        font-weight: 500;
        color: rgba(226, 232, 240, 0.72);
        pointer-events: none;
        white-space: nowrap;
        padding: 0.2rem 0;
        border-bottom: 1px solid rgba(226, 232, 240, 0.22);
      }

      .tag-top-left { top: 15%; left: 0; }
      .tag-top-right { top: 17%; right: 0; }
      .tag-bottom-left { bottom: 10%; left: 2%; }
      .tag-bottom-right { bottom: 8%; right: 2%; }

      .scroll-cue-wrap {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: flex-start;
        padding-bottom: 1.1rem;
      }

      .scroll-cue {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--color-text-muted);
        text-decoration: none;
        transition: color 180ms ease;

        &:hover {
          color: var(--color-accent-primary);
        }
      }

      .scroll-cue-icon {
        animation: floatSlow 2.6s ease-in-out infinite;
      }

      .credibility-band {
        position: relative;
        z-index: 2;
        background: rgba(255, 255, 255, 0.85);
        border-top: 1px solid var(--color-border-subtle);
        border-bottom: 1px solid var(--color-border-subtle);
      }

      .credibility-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 1.25rem 2rem;
        padding-block: 1.35rem;
      }

      .credibility-item {
        display: flex;
        align-items: center;
        gap: 0.85rem;
      }

      .credibility-index {
        font-size: 0.68rem;
        font-weight: 600;
        color: var(--color-accent-primary);
        padding: 0.25rem 0.45rem;
        border-radius: 6px;
        background: rgba(37, 99, 235, 0.08);
      }

      .credibility-label {
        font-size: 0.94rem;
        font-weight: 600;
        color: var(--color-text-primary);
      }

      .credibility-detail {
        font-size: 0.78rem;
        color: var(--color-text-secondary);
      }

      @media (max-width: 1023px) {
        .hero-visual::before {
          inset: -0.9rem;
          border-radius: 22px;
        }

        .visual-stage {
          height: clamp(300px, 84vw, 390px);
        }
      }

      @media (max-width: 640px) {
        .hero-grid {
          gap: 1.75rem;
          padding-block: 1rem 1.5rem;
        }

        .hero-ctas .btn-primary,
        .hero-ctas .btn-secondary {
          min-height: 46px;
        }

        .tech-tag {
          font-size: 0.58rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .orb-ping,
        .scroll-cue-icon {
          animation: none;
        }
      }
    `,
  ],
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);
  readonly game = inject(GameStateService);

  readonly profile = this.data.profile;
  readonly siteConfig = this.data.siteConfig;

  readonly arrowRightIcon = ArrowRight;
  readonly arrowDownIcon = ArrowDown;
  readonly crosshairIcon = Crosshair;
  readonly resetIcon = RotateCcw;
  readonly resumeIcon = FileText;

  readonly phraseIndex = signal(0);
  readonly activeOrbs = signal<SignalOrb[]>([]);
  readonly lastHitText = signal('');
  readonly portraitFailed = signal(false);

  private nextOrbId = 1;
  private hitTimer: number | null = null;
  private rotateTimer: number | null = null;
  private readonly orbLabels = ['LLM', 'RAG', 'VAD', 'SIP', 'API', 'SQL'];
  private readonly orbTones: SignalOrb['tone'][] = ['amber', 'blue', 'violet', 'cyan', 'emerald'];

  ngOnInit(): void {
    this.activeOrbs.set([
      this.createOrb(24, 38),
      this.createOrb(75, 62),
    ]);

    if (isPlatformBrowser(this.platformId) && !this.motion.prefersReducedMotion()) {
      this.rotateTimer = window.setInterval(() => {
        this.phraseIndex.update((i) => (i + 1) % this.profile.heroHeadlines.length);
      }, 2800);
    }
  }

  catchOrb(orbId: number): void {
    this.game.recordHeroOrbCatch();
    this.lastHitText.set('+20 XP • Signal Linked');
    if (this.hitTimer !== null) {
      window.clearTimeout(this.hitTimer);
    }
    this.hitTimer = window.setTimeout(() => this.lastHitText.set(''), 1200);

    this.activeOrbs.update((list) => {
      const remaining = list.filter((o) => o.id !== orbId);
      return [...remaining, this.createOrb()];
    });
  }

  spawnNewOrb(): void {
    this.activeOrbs.set([this.createOrb(), this.createOrb()]);
  }

  private createOrb(fixedX?: number, fixedY?: number): SignalOrb {
    const id = this.nextOrbId++;
    const xPct = fixedX ?? Math.round(22 + Math.random() * 56);
    const yPct = fixedY ?? Math.round(28 + Math.random() * 48);
    return {
      id,
      xPct,
      yPct,
      label: this.orbLabels[id % this.orbLabels.length],
      tone: this.orbTones[id % this.orbTones.length],
    };
  }

  scrollTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.motion.scrollToTarget(sectionId);
  }

  ngOnDestroy(): void {
    if (this.hitTimer !== null) {
      window.clearTimeout(this.hitTimer);
    }
    if (this.rotateTimer !== null) {
      window.clearInterval(this.rotateTimer);
    }
  }
}
