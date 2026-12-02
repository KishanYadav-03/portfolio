
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule, ArrowRight, ArrowDown, Crosshair, RotateCcw } from 'lucide-angular';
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
    RevealOnScrollDirective
],
  template: `
    <section id="home" class="hero-section" aria-label="Introduction">
      <div class="hero-ambient" aria-hidden="true">
        <div class="ambient-wash"></div>
        <div class="ambient-grid"></div>
      </div>

      <div class="site-container hero-grid">
        <div class="hero-content">
          <div class="hero-eyebrow">
            <span class="eyebrow-dot" aria-hidden="true"></span>
            <span>{{ profile.heroLabel }}</span>
          </div>

          <h1 class="heading-hero hero-title">
            <span class="hero-line" style="--line-delay: 40ms">{{ profile.heroHeadlines[0] }}</span>
            <span class="hero-line text-gradient" style="--line-delay: 140ms">
              {{ profile.heroHeadlines[1] }}
            </span>
            <span class="hero-line" style="--line-delay: 240ms">{{ profile.heroHeadlines[2] }}</span>
          </h1>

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
              <span>Discuss Your Project</span>
            </a>
          </div>

          <div class="hero-meta-bar">
            <span class="status-dot" aria-hidden="true"></span>
            <span>Based in {{ profile.location }} • {{ profile.workingModel }}</span>
          </div>
        </div>

        <!-- Frameless Atmospheric 3D Neural Core + Interactive Signal Catcher -->
        <div class="hero-visual">
          <div class="visual-stage">
            <div class="stage-reticle" aria-hidden="true"></div>

            <!-- Minimal Floating Telemetry Controls -->
            <div class="stage-hud">
              <span class="hud-label">
                <lucide-icon [img]="crosshairIcon" class="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                <span>Interactive Core</span>
              </span>
              <div class="flex items-center gap-2">
                <span class="score-chip">SCORE: {{ game.heroScore() }}</span>
                <button
                  type="button"
                  class="reset-orb-btn"
                  (click)="spawnNewOrb()"
                  title="Respawn target orb"
                  aria-label="Respawn AI signal orb"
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
                [attr.aria-label]="'Catch ' + orb.label + ' orb for +20 XP'"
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

            <span class="tech-tag tag-top-left" aria-hidden="true">AI Agents</span>
            <span class="tech-tag tag-top-right" aria-hidden="true">Neural Systems</span>
            <span class="tech-tag tag-bottom-left" aria-hidden="true">Real-Time Processing</span>
            <span class="tech-tag tag-bottom-right" aria-hidden="true">Intelligent Automation</span>
          </div>
        </div>
      </div>

      <div class="site-container scroll-cue-wrap">
        <a
          href="#credibility"
          (click)="scrollTo($event, 'credibility')"
          class="scroll-cue"
          aria-label="Scroll to overview"
        >
          <span class="font-mono-tech text-[11px] tracking-[0.2em] uppercase">Scroll</span>
          <lucide-icon [img]="arrowDownIcon" class="w-3.5 h-3.5 scroll-cue-icon" aria-hidden="true" />
        </a>
      </div>

      <!-- Horizontal Editorial Credibility Strip -->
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
        padding-top: 92px;
        overflow: hidden;
        background: #faf9f6;
      }

      .hero-ambient {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 0;
      }

      .ambient-wash {
        position: absolute;
        top: -18%;
        right: -10%;
        width: min(760px, 75vw);
        height: min(760px, 75vw);
        border-radius: 9999px;
        background: radial-gradient(
          circle,
          rgba(37, 99, 235, 0.09) 0%,
          rgba(109, 40, 217, 0.05) 45%,
          transparent 72%
        );
        filter: blur(40px);
      }

      .ambient-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(15, 23, 42, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(15, 23, 42, 0.03) 1px, transparent 1px);
        background-size: 64px 64px;
        mask-image: radial-gradient(ellipse at 65% 38%, black 20%, transparent 76%);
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
          grid-template-columns: 1.06fr 0.94fr;
          gap: 3rem;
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

      .hero-title {
        margin: 1.2rem 0 1.2rem;
        display: flex;
        flex-direction: column;
        gap: 0.08em;
        font-size: clamp(3rem, 4vw, 4rem);
      }

      .hero-line {
        display: block;
        animation: fadeSlideUp 650ms var(--ease-out-expo) var(--line-delay, 0ms) both;
      }

      .hero-copy {
        max-width: 580px;
        margin: 0 0 1.85rem;
      }

      .hero-ctas {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem;
      }

      .hero-meta-bar {
        margin-top: 2rem;
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--color-text-muted);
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
        inset: -1.5rem calc(var(--container-px) * -1) -1.5rem -1.5rem;
        border-radius: 28px 0 0 28px;
        background:
          radial-gradient(ellipse at 68% 46%, rgba(201, 86, 56, 0.18), transparent 42%),
          radial-gradient(ellipse at 48% 58%, rgba(54, 105, 109, 0.25), transparent 48%),
          #101a20;
        box-shadow: inset 1px 0 rgba(255, 255, 255, 0.08);
      }

      .visual-stage {
        position: relative;
        z-index: 1;
        width: 100%;
        height: clamp(420px, 43vw, 570px);
        display: grid;
        place-items: center;
      }

      .stage-reticle {
        position: absolute;
        width: min(440px, 84%);
        aspect-ratio: 1;
        border-radius: 9999px;
        border: 1px dashed rgba(224, 169, 126, 0.28);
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
        padding: 0.45rem 0.75rem;
        border-radius: var(--radius-full);
        background: rgba(14, 25, 30, 0.76);
        backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.14);
      }

      .hud-label {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: rgba(255, 250, 239, 0.72);
      }

      .score-chip {
        padding: 0.16rem 0.55rem;
        border-radius: var(--radius-full);
        background: rgba(201, 86, 56, 0.17);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #f0ad8e;
      }

      .reset-orb-btn {
        width: 24px;
        height: 24px;
        border-radius: 9999px;
        background: #18262b;
        border: 1px solid rgba(255, 255, 255, 0.2);
        display: grid;
        place-items: center;
        cursor: pointer;
        color: rgba(255, 250, 239, 0.8);

        &:hover {
          border-color: #d77858;
          color: #f0ad8e;
        }
      }

      .signal-orb {
        position: absolute;
        transform: translate(-50%, -50%);
        z-index: 6;
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.34rem 0.7rem;
        border-radius: 9999px;
        background: rgba(20, 34, 39, 0.94);
        border: 1px solid rgba(238, 191, 159, 0.62);
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.3);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 700;
        color: #fff8ed;
        cursor: pointer;
        transition: transform 150ms ease, box-shadow 150ms ease;

        &:hover {
          transform: translate(-50%, -50%) scale(1.1);
          box-shadow: 0 10px 28px rgba(201, 86, 56, 0.28);
        }
      }

      .orb-ping {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #e58b65;
        animation: pulseGlow 1.4s ease-in-out infinite;
      }

      .hit-feedback {
        position: absolute;
        top: 46px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 7;
        padding: 0.24rem 0.72rem;
        border-radius: 9999px;
        background: #477a72;
        color: #ffffff;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        box-shadow: 0 6px 16px rgba(71, 122, 114, 0.3);
      }

      .tech-tag {
        position: absolute;
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 500;
        color: rgba(255, 250, 239, 0.68);
        pointer-events: none;
        white-space: nowrap;
        padding: 0.2rem 0;
        border-bottom: 1px solid rgba(255, 250, 239, 0.22);
      }

      .tag-top-left { top: 16%; left: 0; }
      .tag-top-right { top: 18%; right: 0; }
      .tag-bottom-left { bottom: 10%; left: 2%; }
      .tag-bottom-right { bottom: 8%; right: 2%; }

      .scroll-cue-wrap {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: flex-start;
        padding-bottom: 1.15rem;
      }

      .scroll-cue {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--color-text-muted);
        text-decoration: none;

        &:hover {
          color: var(--color-accent-primary);
        }
      }

      .scroll-cue-icon {
        animation: floatSlow 2.4s ease-in-out infinite;
      }

      .credibility-band {
        position: relative;
        z-index: 2;
        border-top: 1px solid var(--color-border-subtle);
        border-bottom: 1px solid var(--color-border-subtle);
        background: var(--color-bg-primary);
      }

      .credibility-row {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        padding-block: 1.45rem;
      }

      @media (min-width: 640px) {
        .credibility-row {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1024px) {
        .credibility-row {
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
      }

      .credibility-item {
        display: flex;
        align-items: baseline;
        gap: 0.85rem;

        @media (min-width: 1024px) {
          padding-inline: 1.5rem;
          border-right: 1px solid var(--color-border-subtle);

          &:first-child { padding-left: 0; }
          &:last-child { border-right: none; padding-right: 0; }
        }
      }

      .credibility-index {
        font-size: 0.7rem;
        font-weight: 600;
        color: var(--color-accent-cyan);
      }

      .credibility-label {
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--color-text-primary);
        line-height: 1.25;
      }

      .credibility-detail {
        margin-top: 0.2rem;
        font-size: 0.84rem;
        color: var(--color-text-secondary);
      }

      @media (max-width: 1023px) {
        .ambient-wash {
          right: 0;
        }

        .hero-visual::before {
          inset: 0 calc(var(--container-px) * -1);
          border-radius: 22px;
        }

        .visual-stage {
          height: clamp(300px, 86vw, 390px);
        }
      }

      @media (max-width: 640px) {
        .hero-grid {
          gap: 1.75rem;
          padding-block: 1rem 1.5rem;
        }

        .hero-title {
          font-size: clamp(2.25rem, 10.4vw, 3rem);
          line-height: 0.98;
          margin-block: 1rem;
        }

        .hero-copy {
          margin-bottom: 1.35rem;
          font-size: 0.96rem;
          line-height: 1.55;
        }

        .hero-ctas {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.55rem;
        }

        .hero-ctas .btn-primary,
        .hero-ctas .btn-secondary {
          width: 100%;
          min-height: 48px;
          padding: 0.65rem 0.75rem;
          font-size: 0.78rem;
        }

        .hero-meta-bar {
          margin-top: 1.35rem;
          font-size: 0.68rem;
        }

        .visual-stage {
          height: 320px;
        }

        .stage-hud {
          padding-inline: 0.6rem;
        }

        .tech-tag {
          font-size: 0.58rem;
        }

        .tag-top-left { left: 0.2rem; }
        .tag-top-right { right: 0.2rem; }
        .tag-bottom-left { left: 0.2rem; }
        .tag-bottom-right { right: 0.2rem; }
      }

      @media (max-width: 359px) {
        .hero-ctas {
          grid-template-columns: 1fr;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .hero-line,
        .orb-ping,
        .scroll-cue-icon {
          animation: none;
        }
      }
    `,
  ],
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);
  readonly game = inject(GameStateService);

  readonly profile = this.data.profile;
  readonly arrowRightIcon = ArrowRight;
  readonly arrowDownIcon = ArrowDown;
  readonly crosshairIcon = Crosshair;
  readonly resetIcon = RotateCcw;

  readonly activeOrbs = signal<SignalOrb[]>([]);
  readonly lastHitText = signal('');

  private nextOrbId = 1;
  private hitTimer: number | null = null;
  private readonly orbLabels = ['LLM', 'RAG', 'VAD', 'SIP', 'API', 'SQL'];
  private readonly orbTones: SignalOrb['tone'][] = ['amber', 'blue', 'violet', 'cyan', 'emerald'];

  ngOnInit(): void {
    this.activeOrbs.set([
      this.createOrb(26, 36),
      this.createOrb(74, 62),
    ]);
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
  }
}
