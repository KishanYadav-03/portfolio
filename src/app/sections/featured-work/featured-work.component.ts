import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight, Play, Sparkles, Terminal } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { ProjectMockupComponent } from '../../shared/components/project-mockup/project-mockup.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-featured-work-section',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LucideAngularModule,
    ProjectMockupComponent,
    RevealOnScrollDirective,
  ],
  template: `
    <section id="work" class="section-block work-section" aria-labelledby="work-heading">
      <div class="site-container">
        <div class="work-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="quest-badge">CAMPAIGN MISSIONS</span>
              <span class="section-kicker">03 / SELECTED WORK</span>
            </div>
            <h2 id="work-heading" class="heading-section mt-4">
              Ideas Into <span class="text-gradient">Reality.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            A selection of intelligent systems, software applications and technical solutions
            demonstrating my engineering capabilities.
          </p>
        </div>

        <!-- Flagship Mission -->
        @if (flagshipProject) {
          <article class="flagship-showcase mt-10" appReveal>
            <div class="flagship-copy">
              <div class="flex flex-wrap items-center gap-3">
                <span class="flagship-badge">
                  <lucide-icon [img]="sparklesIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  MISSION 01 • FLAGSHIP BOSS
                </span>
                <span class="font-mono-tech text-xs font-semibold text-blue-700">
                  {{ flagshipProject.category }}
                </span>
              </div>

              <h3 class="heading-sub mt-4">{{ flagshipProject.title }}</h3>
              <p class="text-body mt-3">{{ flagshipProject.overview }}</p>

              <div class="problem-solution mt-5">
                <div class="ps-block">
                  <span class="ps-label">Challenge</span>
                  <p>{{ flagshipProject.businessProblem }}</p>
                </div>
                <div class="ps-block ps-block--sol">
                  <span class="ps-label text-blue-700">Strategy</span>
                  <p>{{ flagshipProject.solution }}</p>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 mt-5">
                @for (tech of flagshipProject.techStack; track tech) {
                  <span class="tech-pill">{{ tech }}</span>
                }
              </div>

              <div class="flex flex-wrap items-center gap-3.5 mt-7">
                <a [routerLink]="['/work', flagshipProject.slug]" class="btn-primary">
                  <span>View Case Study</span>
                  <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                </a>

                @if (flagshipProject.videoUrl) {
                  <a
                    [href]="flagshipProject.videoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-secondary"
                  >
                    <lucide-icon [img]="playIcon" class="w-4 h-4" aria-hidden="true" />
                    <span>Watch Demo</span>
                  </a>
                } @else {
                  <a
                    href="#architecture"
                    (click)="scrollToArchitecture($event)"
                    class="btn-secondary"
                  >
                    <lucide-icon [img]="terminalIcon" class="w-4 h-4 text-blue-700" aria-hidden="true" />
                    <span>Inspect Circuit Lab</span>
                  </a>
                }
              </div>
            </div>

            <div class="flagship-visual">
              <app-project-mockup
                [variant]="flagshipProject.visualVariant"
                [projectTitle]="flagshipProject.title"
                [previewBadge]="flagshipProject.previewBadge"
                [thumbnailUrl]="flagshipProject.thumbnail"
              />
              <div class="arch-strip mt-3">
                @for (step of flagshipProject.architectureSummary; track step.label; let last = $last) {
                  <span class="arch-chip">{{ step.label }}</span>
                  @if (!last) {
                    <span class="text-slate-600 font-mono-tech text-xs font-bold">→</span>
                  }
                }
              </div>
            </div>
          </article>
        }

        <!-- Alternating Missions 02–05 -->
        <div class="alternating-projects mt-12">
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
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="quest-badge">MISSION 0{{ idx + 2 }}</span>
                  <span class="font-mono-tech text-xs font-semibold text-blue-700">
                    {{ project.category }}
                  </span>
                </div>

                <h3 class="heading-sub mt-3">{{ project.title }}</h3>
                <p class="text-body mt-3">{{ project.overview }}</p>

                <div class="mt-4 p-3.5 rounded-xl bg-white border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a]">
                  <span class="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    Mission Strategy
                  </span>
                  <p class="text-sm text-slate-700 mt-1 mb-0">{{ project.solution }}</p>
                </div>

                <div class="flex flex-wrap gap-2 mt-5">
                  @for (tech of project.techStack; track tech) {
                    <span class="tech-pill">{{ tech }}</span>
                  }
                </div>

                <div class="mt-6 flex flex-wrap items-center gap-4">
                  <a [routerLink]="['/work', project.slug]" class="btn-secondary">
                    <span>Enter Mission Dossier</span>
                    <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                  </a>
                  @if (project.status) {
                    <span class="font-mono-tech text-xs text-slate-600">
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

      .flagship-showcase {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2.25rem;
        padding: clamp(1.5rem, 3vw, 2.5rem);
        border-radius: 22px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        box-shadow: 8px 8px 0px #0f172a;
      }

      @media (min-width: 1024px) {
        .flagship-showcase {
          grid-template-columns: 1fr 1.05fr;
          align-items: center;
          gap: 3rem;
        }
      }

      .flagship-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.32rem 0.75rem;
        border-radius: 6px;
        background: #fef3c7;
        border: 1.5px solid #0f172a;
        box-shadow: 2px 2px 0px #0f172a;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: #0f172a;
      }

      .problem-solution {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.85rem;
      }

      @media (min-width: 640px) {
        .problem-solution {
          grid-template-columns: 1fr 1fr;
        }
      }

      .ps-block {
        padding: 0.85rem 1rem;
        border-radius: 10px;
        background: #faf9f5;
        border: 1.5px solid #0f172a;

        p {
          margin: 0.3rem 0 0;
          font-size: 0.84rem;
          line-height: 1.55;
          color: var(--color-text-secondary);
        }
      }

      .ps-block--sol {
        background: #eff6ff;
      }

      .ps-label {
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--color-text-muted);
      }

      .arch-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
      }

      .arch-chip {
        padding: 0.26rem 0.6rem;
        border-radius: 6px;
        background: #eff2f8;
        border: 1.5px solid #0f172a;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 600;
        color: #0f172a;
      }

      .alternating-projects {
        display: flex;
        flex-direction: column;
        gap: 3rem;
      }

      .project-row {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
        align-items: center;
        padding-top: 2.5rem;
        border-top: 2px dashed rgba(15, 23, 42, 0.16);
      }

      @media (min-width: 1024px) {
        .project-row {
          grid-template-columns: 1.02fr 0.98fr;
          gap: 3.25rem;
        }

        .project-row--reversed .project-visual-col { order: 2; }
        .project-row--reversed .project-info-col { order: 1; }
      }
    `,
  ],
})
export class FeaturedWorkSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);

  readonly arrowIcon = ArrowUpRight;
  readonly playIcon = Play;
  readonly sparklesIcon = Sparkles;
  readonly terminalIcon = Terminal;

  readonly flagshipProject = this.data.projects.find((p) => p.flagship);
  readonly secondaryProjects = this.data.projects.filter((p) => !p.flagship);

  scrollToArchitecture(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('architecture');
  }
}
