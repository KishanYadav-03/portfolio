
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight, Sparkles, Terminal } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { ProjectMockupComponent } from '../../shared/components/project-mockup/project-mockup.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-featured-work-section',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    ProjectMockupComponent,
    RevealOnScrollDirective
],
  template: `
    <section id="work" class="section-block work-section" aria-labelledby="work-heading">
      <div class="site-container">
        <div class="work-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">03 / SELECTED WORK</span>
              <span class="quest-badge">5 SYSTEM CASE STUDIES</span>
            </div>
            <h2 id="work-heading" class="heading-section mt-4">
              Ideas Engineered Into <span class="text-accent-cobalt">Reality.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Selected system case studies spanning conversational AI, real-time voice, and
            full-stack business software.
          </p>
        </div>

        <!-- Flagship Product Launch -->
        @if (flagshipProject) {
          <article class="flagship-launch mt-12" appReveal>
            <div class="flagship-copy">
              <div class="flex flex-wrap items-center gap-3">
                <span class="flagship-badge">
                  <lucide-icon [img]="sparklesIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  01 • FLAGSHIP CASE STUDY
                </span>
                <span class="font-mono-tech text-xs font-medium text-slate-500">
                  {{ flagshipProject.category }}
                </span>
              </div>

              <h3 class="heading-sub mt-4">{{ flagshipProject.title }}</h3>
              <p class="text-body mt-3">{{ flagshipProject.overview }}</p>

              <!-- Editorial Ruled Challenge / Architecture Split (Zero Nested Boxes) -->
              <div class="launch-pillars mt-6">
                <div class="pillar-item">
                  <span class="pillar-label">The Challenge</span>
                  <p>{{ flagshipProject.businessProblem }}</p>
                </div>
                <div class="pillar-item pillar-item--accent">
                  <span class="pillar-label text-blue-700">Engineered Solution</span>
                  <p>{{ flagshipProject.solution }}</p>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 mt-6">
                @for (tech of flagshipProject.techStack; track tech) {
                  <span class="tech-pill">{{ tech }}</span>
                }
              </div>

              <div class="flex flex-wrap items-center gap-4 mt-8">
                <a [routerLink]="['/work', flagshipProject.slug]" class="btn-primary">
                  <span>Explore Full Case Study</span>
                  <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#architecture"
                  class="btn-secondary"
                  (click)="scrollToArchitecture($event)"
                >
                  <lucide-icon [img]="terminalIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                  <span>Inspect System Topology</span>
                </a>
              </div>
            </div>

            <div class="flagship-visual">
              <app-project-mockup
                [variant]="flagshipProject.visualVariant"
                [projectTitle]="flagshipProject.title"
                [previewBadge]="flagshipProject.previewBadge"
                [thumbnailUrl]="flagshipProject.thumbnail"
              />

              <div class="arch-telemetry mt-4" aria-label="Flagship runtime pipeline stages">
                <span class="font-mono-tech text-[10px] font-medium uppercase tracking-widest text-slate-400">
                  Pipeline
                </span>
                <div class="arch-flow">
                  <span class="arch-node">Voice / WebSocket Ingress</span>
                  <span class="arch-arrow" aria-hidden="true">→</span>
                  <span class="arch-node">LLM Orchestration</span>
                  <span class="arch-arrow" aria-hidden="true">→</span>
                  <span class="arch-node">RAG + Telephony Tools</span>
                </div>
              </div>
            </div>
          </article>
        }

        <!-- Alternating Product Showcases 02–05 -->
        <div class="alternating-projects mt-14">
          @for (project of secondaryProjects; track project.slug; let idx = $index) {
            <article
              class="project-row"
              [class.project-row--reversed]="idx % 2 === 1"
              appReveal
              [revealDelay]="80"
            >
              <div class="project-visual-col">
                <app-project-mockup
                  [variant]="project.visualVariant"
                  [projectTitle]="project.title"
                  [previewBadge]="project.previewBadge"
                  [thumbnailUrl]="project.thumbnail"
                />
              </div>

              <div class="project-info-col">
                <div class="flex flex-wrap items-center gap-3">
                  <span class="font-mono-tech text-xs font-semibold text-blue-600">
                    0{{ idx + 2 }}
                  </span>
                  <span class="text-slate-300" aria-hidden="true">/</span>
                  <span class="font-mono-tech text-xs font-medium uppercase tracking-wider text-slate-500">
                    {{ project.category }}
                  </span>
                </div>

                <h3 class="heading-sub mt-3">{{ project.title }}</h3>
                <p class="text-body mt-3">{{ project.overview }}</p>

                <div class="solution-callout mt-5">
                  <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-700">
                    Architecture Focus
                  </span>
                  <p class="text-sm text-slate-600 mt-1 mb-0 leading-relaxed">{{ project.solution }}</p>
                </div>

                <div class="flex flex-wrap gap-2 mt-5">
                  @for (tech of project.techStack; track tech) {
                    <span class="tech-pill">{{ tech }}</span>
                  }
                </div>

                <div class="mt-7 flex flex-wrap items-center gap-5">
                  <a [routerLink]="['/work', project.slug]" class="btn-secondary">
                    <span>Read Case Study</span>
                    <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                  </a>
                  @if (project.status) {
                    <span class="font-mono-tech text-xs text-slate-500">
                      {{ project.status }}
                    </span>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .work-section {
        background: var(--color-bg);
      }

      .work-header {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .work-header {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .flagship-launch {
        position: relative;
        isolation: isolate;
        display: grid;
        grid-template-columns: 1fr;
        gap: 2.5rem;
        padding: clamp(1.75rem, 4vw, 4rem);
        border-radius: 8px;
        background:
          radial-gradient(ellipse at 86% 20%, rgba(201, 86, 56, 0.18), transparent 34%),
          linear-gradient(135deg, #17241f 0%, #101a20 100%);
        color: #fffaf0;
        overflow: hidden;
      }

      .flagship-launch::before {
        content: '01';
        position: absolute;
        z-index: -1;
        right: 2%;
        top: -0.3em;
        font-family: var(--font-display);
        font-size: clamp(12rem, 28vw, 25rem);
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.1em;
        color: rgba(255, 250, 240, 0.035);
        pointer-events: none;
      }

      @media (min-width: 1024px) {
        .flagship-launch {
          grid-template-columns: 0.9fr 1.1fr;
          align-items: center;
          gap: clamp(2.5rem, 5vw, 5rem);
        }
      }

      .flagship-launch .heading-sub,
      .flagship-launch .text-body,
      .flagship-launch .pillar-item p,
      .flagship-launch .arch-node {
        color: #fffaf0;
      }

      .flagship-launch .text-body {
        opacity: 0.76;
      }

      .flagship-launch .flagship-badge {
        background: rgba(221, 130, 91, 0.14);
        border-color: rgba(221, 130, 91, 0.34);
        color: #f0ad8e;
      }

      .flagship-launch .pillar-label,
      .flagship-launch .text-slate-500 {
        color: rgba(255, 250, 240, 0.58);
      }

      .flagship-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.3rem 0.75rem;
        border-radius: 9999px;
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.18);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #1d4ed8;
      }

      .launch-pillars {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.1rem;
      }

      @media (min-width: 640px) {
        .launch-pillars {
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
      }

      .pillar-item {
        padding-left: 0.9rem;
        border-left: 1px solid rgba(255, 250, 240, 0.24);

        p {
          margin: 0.35rem 0 0;
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--color-text-secondary);
        }
      }

      .pillar-item--accent {
        border-left-color: #d77858;
      }

      .pillar-label {
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--color-text-muted);
      }

      .arch-telemetry {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.7rem 0.95rem;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.055);
        border-top: 1px solid rgba(255, 255, 255, 0.18);
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      }

      .arch-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
      }

      .arch-node {
        font-family: var(--font-mono);
        font-size: 0.67rem;
        font-weight: 500;
        color: rgba(255, 250, 240, 0.82);
      }

      .arch-arrow {
        color: #94a3b8;
        font-size: 0.7rem;
      }

      .alternating-projects {
        display: flex;
        flex-direction: column;
        gap: 4rem;
      }

      .project-row {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2.25rem;
        align-items: center;
        padding-top: 3.25rem;
        border-top: 1px solid var(--color-border-medium);
      }

      @media (min-width: 1024px) {
        .project-row {
          grid-template-columns: 1.04fr 0.96fr;
          gap: 3.75rem;
        }

        .project-row--reversed .project-visual-col { order: 2; }
        .project-row--reversed .project-info-col { order: 1; }
      }

      .solution-callout {
        padding-left: 1rem;
        border-left: 1px solid var(--color-accent-primary);
      }

      @media (max-width: 639px) {
        .flagship-launch::before {
          right: -0.15em;
          top: 0;
          font-size: 15rem;
        }

        .flagship-launch {
          padding: 1.5rem;
        }

        .project-row {
          padding-top: 2rem;
        }
      }
    `,
  ],
})
export class FeaturedWorkSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly arrowIcon = ArrowUpRight;
  readonly sparklesIcon = Sparkles;
  readonly terminalIcon = Terminal;

  readonly flagshipProject = this.data.projects.find((p) => p.flagship);
  readonly secondaryProjects = this.data.projects.filter((p) => !p.flagship);

  scrollToArchitecture(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('architecture');
  }
}
