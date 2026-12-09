import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  MessageSquare,
  PhoneCall,
  ArrowUpRight,
  CheckCircle2,
  AudioWaveform,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { VideoPlayerComponent } from '../../shared/components/video-player/video-player.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-featured-demo-section',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, VideoPlayerComponent, RevealOnScrollDirective],
  template: `
    <section id="demo" class="section-block demo-section" aria-labelledby="demo-heading">
      <div class="site-container">
        <div class="demo-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">01 / FEATURED PLATFORM SHOWCASE</span>
              <span class="quest-badge">AI CONVERSATIONAL AUTOMATION</span>
            </div>
            <h2 id="demo-heading" class="heading-section mt-4">
              From Conversation to <span class="text-accent-cobalt">Intelligent Action.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            An AI-powered conversational platform combining knowledge retrieval, real-time voice
            interaction, intelligent workflows and business automation.
          </p>
        </div>

        <div class="demo-stage mt-12" appReveal [revealDelay]="80">
          <div class="demo-left">
            <div class="demo-mode-bar" role="tablist" aria-label="Platform interaction mode">
              <button
                type="button"
                role="tab"
                class="demo-mode-btn"
                [class.demo-mode-btn--active]="activeMode() === 'chatbot'"
                [attr.aria-selected]="activeMode() === 'chatbot'"
                (click)="activeMode.set('chatbot')"
              >
                <lucide-icon [img]="chatIcon" class="w-4 h-4" aria-hidden="true" />
                <span>RAG Chatbot Mode</span>
              </button>
              <button
                type="button"
                role="tab"
                class="demo-mode-btn"
                [class.demo-mode-btn--active]="activeMode() === 'voice'"
                [attr.aria-selected]="activeMode() === 'voice'"
                (click)="activeMode.set('voice')"
              >
                <lucide-icon [img]="voiceIcon" class="w-4 h-4" aria-hidden="true" />
                <span>Voice Agent Mode</span>
              </button>
            </div>

            @if (flagship?.videoUrl) {
              <div class="mt-5">
                <app-video-player
                  [videoUrl]="flagship?.videoUrl"
                  [posterUrl]="flagship?.videoPoster ?? flagship?.thumbnail"
                  [title]="flagship?.title ?? 'AI Conversational Automation Platform Demo'"
                />
              </div>
            } @else {
              <!-- Interactive Simulated Application Window (labeled clearly as preview) -->
              <div class="studio-window mt-5">
                <div class="win-chrome">
                  <div class="win-dots" aria-hidden="true">
                    <span></span><span></span><span></span>
                  </div>
                  <span class="font-mono-tech text-[11px] text-slate-400">
                    platform.workspace • {{ activeMode() === 'voice' ? 'Asterisk + AudioSocket' : 'RAG Knowledge Console' }}
                  </span>
                  <span class="sim-badge">Interactive Preview • Simulated</span>
                </div>

                <div class="win-body">
                  @if (activeMode() === 'chatbot') {
                    <div class="sim-chat">
                      <div class="sim-msg sim-user">
                        <span class="sim-role">USER</span>
                        <p>What is our enterprise SLA response window, and can you raise a priority callback?</p>
                      </div>
                      <div class="sim-msg sim-agent">
                        <div class="flex items-center justify-between gap-2">
                          <span class="sim-role text-cyan-300">ORCHESTRATOR • RAG + TOOL CALL</span>
                          <span class="font-mono-tech text-[10px] text-emerald-300">Policy Doc #04</span>
                        </div>
                        <p>
                          Per your uploaded Service Policy (Sec. 3.2), enterprise incidents carry a 30-minute
                          priority response window. I have drafted ticket <code>#SUP-418</code> for escalation — confirm to dispatch?
                        </p>
                      </div>
                      <div class="sim-steps">
                        <span>1. Vector Lookup (FAISS)</span>
                        <span>→</span>
                        <span>2. Grounded Context</span>
                        <span>→</span>
                        <span>3. Ticket Schema Tool</span>
                      </div>
                    </div>
                  } @else {
                    <div class="sim-voice">
                      <div class="flex items-center justify-between gap-2">
                        <span class="inline-flex items-center gap-2 font-mono-tech text-xs text-cyan-300">
                          <lucide-icon [img]="waveIcon" class="w-4 h-4" aria-hidden="true" />
                          <span>SIMULATED VOICE CALL • EN / HI MULTILINGUAL</span>
                        </span>
                        <span class="font-mono-tech text-[11px] text-emerald-300">Full-Duplex</span>
                      </div>
                      <div class="voice-bars" aria-hidden="true">
                        @for (h of [14, 28, 22, 36, 18, 34, 24, 30, 16, 26, 32, 18]; track $index) {
                          <span class="v-bar" [style.--h]="h + 'px'" [style.--d]="$index * 90 + 'ms'"></span>
                        }
                      </div>
                      <div class="sim-msg sim-user">
                        <span class="sim-role">CALLER (SIP)</span>
                        <p>"Hello, can I reschedule tomorrow's consultation to 11:30 AM or speak with reception?"</p>
                      </div>
                      <div class="sim-msg sim-agent">
                        <span class="sim-role text-cyan-300">VOICE AGENT • DEEPGRAM → GROQ → SARVAM TTS</span>
                        <p>"I can confirm 11:30 AM is open tomorrow. Say confirm to book, or I can transfer your call directly to our coordinator."</p>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>

          <div class="demo-right">
            <h3 class="heading-sub">{{ flagship?.title ?? 'AI Conversational Automation Platform' }}</h3>
            <p class="text-body mt-3">
              {{ flagship?.overview }}
            </p>

            <div class="demo-arch mt-5">
              <div class="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-700">
                Pipeline Flow
              </div>
              <div class="flex flex-wrap items-center gap-1.5 mt-2">
                @for (step of flagship?.architectureFlow ?? []; track $index; let last = $last) {
                  <span class="arch-chip">{{ step }}</span>
                  @if (!last) {
                    <span class="text-slate-400 text-xs" aria-hidden="true">→</span>
                  }
                }
              </div>
            </div>

            <ul class="cap-grid mt-6" role="list">
              @for (cap of (flagship?.capabilities ?? []).slice(0, 6); track cap) {
                <li class="flex items-center gap-2 text-sm text-slate-700">
                  <lucide-icon [img]="checkIcon" class="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                  <span>{{ cap }}</span>
                </li>
              }
            </ul>

            <div class="flex flex-wrap gap-1.5 mt-6">
              @for (tech of (flagship?.techStack ?? []).slice(0, 8); track tech) {
                <span class="tech-pill">{{ tech }}</span>
              }
            </div>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                [routerLink]="['/work', flagship?.slug ?? 'ai-conversational-automation-platform']"
                class="btn-primary"
              >
                <span>Read Platform Case Study</span>
                <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#architecture"
                (click)="scrollToArchitecture($event)"
                class="btn-secondary"
              >
                <span>Try Interactive Lab</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .demo-section {
        background: var(--color-bg-secondary);
        border-bottom: 1px solid var(--color-border-subtle);
      }

      .demo-header {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .demo-header {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .demo-stage {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2.25rem;
        padding: clamp(1.4rem, 3vw, 2.5rem);
        border-radius: var(--radius-xl);
        background: #ffffff;
        border: 1px solid var(--color-border-subtle);
        box-shadow: var(--shadow-lg);
      }

      @media (min-width: 1024px) {
        .demo-stage {
          grid-template-columns: 1.12fr 0.88fr;
          align-items: center;
          gap: 3rem;
        }
      }

      .demo-mode-bar {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 0.35rem;
        padding: 0.3rem;
        border-radius: 9999px;
        background: #f1f5f9;
        border: 1px solid rgba(15, 23, 42, 0.08);
      }

      .demo-mode-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.45rem 0.95rem;
        border-radius: 9999px;
        border: none;
        background: transparent;
        font-family: var(--font-display);
        font-size: 0.82rem;
        font-weight: 500;
        color: #475569;
        cursor: pointer;

        &.demo-mode-btn--active {
          background: #0f172a;
          color: #ffffff;
        }
      }

      .studio-window {
        border-radius: 16px;
        background: #0d131f;
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 22px 46px -14px rgba(15, 23, 42, 0.3);
        overflow: hidden;
      }

      .win-chrome {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.7rem 1rem;
        background: #131c2e;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }

      .win-dots {
        display: flex;
        gap: 5px;
        span {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.24);
        }
      }

      .sim-badge {
        font-family: var(--font-mono);
        font-size: 0.62rem;
        color: #93c5fd;
        padding: 0.16rem 0.52rem;
        border-radius: 9999px;
        background: rgba(37, 99, 235, 0.2);
        border: 1px solid rgba(96, 165, 250, 0.28);
      }

      .win-body {
        padding: 1.25rem;
      }

      .sim-chat,
      .sim-voice {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }

      .sim-msg {
        padding: 0.85rem 1rem;
        border-radius: 12px;
        p {
          margin: 0.35rem 0 0;
          font-size: 0.84rem;
          line-height: 1.55;
        }
      }

      .sim-user {
        background: rgba(255, 255, 255, 0.06);
        color: #e2e8f0;
      }

      .sim-agent {
        background: rgba(37, 99, 235, 0.16);
        border: 1px solid rgba(96, 165, 250, 0.28);
        color: #f8fafc;
      }

      .sim-role {
        font-family: var(--font-mono);
        font-size: 0.64rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }

      .sim-steps {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: #93c5fd;
        padding-top: 0.25rem;
      }

      .voice-bars {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        height: 44px;
        padding: 0.45rem 0.9rem;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }

      .v-bar {
        flex: 0 0 4px;
        width: 4px;
        height: var(--h, 24px);
        border-radius: 9999px;
        background: linear-gradient(180deg, #60a5fa, #22d3ee);
        animation: waveBar 1.2s ease-in-out var(--d, 0ms) infinite;
      }

      .demo-arch {
        padding: 0.9rem 1rem;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.07);
      }

      .arch-chip {
        padding: 0.24rem 0.56rem;
        border-radius: 6px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.09);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 500;
        color: #0f172a;
      }

      .cap-grid {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.5rem;
      }

      @media (min-width: 640px) {
        .cap-grid {
          grid-template-columns: 1fr 1fr;
        }
      }
    `,
  ],
})
export class FeaturedDemoSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly flagship = this.data.projects.find((p) => p.flagship);
  readonly activeMode = signal<'chatbot' | 'voice'>('chatbot');

  readonly chatIcon = MessageSquare;
  readonly voiceIcon = PhoneCall;
  readonly arrowIcon = ArrowUpRight;
  readonly checkIcon = CheckCircle2;
  readonly waveIcon = AudioWaveform;

  scrollToArchitecture(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('architecture');
  }
}
