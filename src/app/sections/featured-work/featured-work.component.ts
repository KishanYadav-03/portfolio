import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight, Sparkles, Terminal, ExternalLink } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { MotionService } from '../../core/services/motion.service';
import { ProjectFilterCategory } from '../../core/models/portfolio.models';
import { ProjectMockupComponent } from '../../shared/components/project-mockup/project-mockup.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

const FILTER_OPTIONS: ProjectFilterCategory[] = [
  'All',
  'Generative AI',
  'Voice AI',
  'Full-Stack',
  'Enterprise Software',
  'Healthcare',
  'Web Development',
  'Automation',
];

@Component({
  selector: 'app-featured-work-section',
  standalone: true,
  imports: [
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
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">04 / SELECTED CASE STUDIES</span>
              <span class="quest-badge">{{ allProjects.length }} ENGINEERING PROJECTS</span>
            </div>
            <h2 id="work-heading" class="heading-section mt-4">
              Systems Designed for <span class="text-accent-cobalt">Complexity &amp; Scale.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Detailed architecture studies across conversational AI, real-time telephony, healthcare
            operations, call quality monitoring, and enterprise web software.
          </p>
        </div>

        <!-- Flagship Platform Launch (visible under 'All' or matching filters) -->
        @if (activeFilter() === 'All' && flagshipProject) {
          <article class="flagship-launch mt-12" appReveal>
            <div class="flagship-copy">
              <div class="flex flex-wrap items-center gap-3">
                <span class="flagship-badge">
                  <lucide-icon [img]="sparklesIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  01 • FLAGSHIP PLATFORM
                </span>
                <span class="font-mono-tech text-xs font-medium text-slate-500">
                  {{ flagshipProject.category }}
                </span>
              </div>

              <h3 class="heading-sub mt-4">{{ flagshipProject.title }}</h3>
              <p class="text-body mt-3">{{ flagshipProject.overview }}</p>

              <div class="launch-pillars mt-6">
                <div class="pillar-item">
                  <span class="pillar-label">Business Problem</span>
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
                  <span>Explore Case Study</span>
                  <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#architecture"
                  class="btn-secondary"
                  (click)="scrollToArchitecture($event)"
                >
                  <lucide-icon [img]="terminalIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                  <span>Interactive Topology</span>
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
            </div>
          </article>

          <!-- Alternating Secondary Featured Showcases -->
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
                      Engineering Approach
                    </span>
                    <p class="text-sm text-slate-600 mt-1 mb-0 leading-relaxed">{{ project.solution }}</p>
                  </div>

                  <div class="flex flex-wrap gap-1.5 mt-5">
                    @for (tech of project.techStack.slice(0, 7); track tech) {
                      <span class="tech-pill">{{ tech }}</span>
                    }
                  </div>

                  <div class="mt-7 flex flex-wrap items-center gap-4">
                    <a [routerLink]="['/work', project.slug]" class="btn-secondary">
                      <span>Read Case Study</span>
                      <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                    </a>
                    @if (project.liveDemoUrl) {
                      <a
                        [href]="project.liveDemoUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-blue-600 hover:underline"
                      >
                        <span>Visit Live Site</span>
                        <lucide-icon [img]="externalIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    }
                  </div>
                </div>
              </article>
            }
          </div>
        }

        <!-- Filterable Complete Project Index -->
        <div class="catalog-wrap mt-16 pt-12 border-t border-slate-200/80">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span class="section-kicker">Complete Project Catalog</span>
              <h3 class="heading-sub mt-2">
                {{ activeFilter() === 'All' ? 'Additional & Domain Case Studies' : activeFilter() + ' Projects' }}
              </h3>
            </div>

            <div class="filter-bar" role="tablist" aria-label="Filter projects by category">
              @for (cat of filterOptions; track cat) {
                <button
                  type="button"
                  role="tab"
                  class="filter-pill"
                  [class.filter-pill--active]="activeFilter() === cat"
                  [attr.aria-selected]="activeFilter() === cat"
                  (click)="activeFilter.set(cat)"
                >
                  {{ cat }}
                </button>
              }
            </div>
          </div>

          <div class="catalog-grid mt-8">
            @for (project of gridProjects(); track project.slug) {
              <article class="catalog-card">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-600">
                    {{ project.industry }}
                  </span>
                  <span class="font-mono-tech text-[10px] text-slate-400">
                    {{ project.projectType }}
                  </span>
                </div>

                <h4 class="font-display text-lg font-semibold text-slate-950 mt-2.5 mb-0">
                  {{ project.title }}
                </h4>
                <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                  {{ project.overview }}
                </p>

                <div class="flex flex-wrap gap-1.5 mt-4">
                  @for (tech of project.techStack.slice(0, 5); track tech) {
                    <span class="tech-pill">{{ tech }}</span>
                  }
                </div>

                <div class="catalog-foot mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <a [routerLink]="['/work', project.slug]" class="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-slate-900 hover:text-blue-600 no-underline">
                    <span>Case Study</span>
                    <lucide-icon [img]="arrowIcon" class="w-4 h-4" aria-hidden="true" />
                  </a>
                  @if (project.liveDemoUrl) {
                    <a
                      [href]="project.liveDemoUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold text-emerald-700 hover:underline no-underline"
                    >
                      <span>Live Website</span>
                      <lucide-icon [img]="externalIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  }
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .work-section {
        background: var(--color-bg-primary);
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
        display: grid;
        grid-template-columns: 1fr;
        gap: 2.5rem;
        padding: clamp(1.75rem, 3.5vw, 3rem);
        border-radius: var(--radius-xl);
        background: linear-gradient(155deg, #ffffff 0%, #f8fafc 100%);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-lg);
      }

      @media (min-width: 1024px) {
        .flagship-launch {
          grid-template-columns: 1fr 1.08fr;
          align-items: center;
          gap: 3.5rem;
        }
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
        border-left: 2px solid rgba(15, 23, 42, 0.12);

        p {
          margin: 0.35rem 0 0;
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--color-text-secondary);
        }
      }

      .pillar-item--accent {
        border-left-color: rgba(37, 99, 235, 0.45);
      }

      .pillar-label {
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--color-text-muted);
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
        border-top: 1px solid var(--color-border);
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
        border-left: 2px solid var(--color-accent-primary);
      }

      .filter-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }

      .filter-pill {
        padding: 0.38rem 0.82rem;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.1);
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 500;
        color: #475569;
        cursor: pointer;
        transition: all 150ms ease;

        &:hover {
          border-color: rgba(37, 99, 235, 0.35);
          color: #0f172a;
        }

        &.filter-pill--active {
          background: #0f172a;
          border-color: #0f172a;
          color: #ffffff;
        }
      }

      .catalog-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.35rem;
      }

      @media (min-width: 768px) {
        .catalog-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1180px) {
        .catalog-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .catalog-card {
        display: flex;
        flex-direction: column;
        padding: 1.45rem;
        border-radius: var(--radius-lg);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        transition: transform 200ms var(--ease-out-expo), box-shadow 200ms ease, border-color 200ms ease;

        &:hover {
          transform: translateY(-2px);
          border-color: rgba(37, 99, 235, 0.24);
          box-shadow: var(--shadow-md);
        }
      }

      .catalog-foot {
        margin-top: auto;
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
  readonly externalIcon = ExternalLink;

  readonly allProjects = this.data.projects;
  readonly flagshipProject = this.allProjects.find((p) => p.flagship);
  readonly secondaryProjects = this.allProjects.filter((p) => p.featuredTier === 'secondary');
  readonly filterOptions = FILTER_OPTIONS;
  readonly activeFilter = signal<ProjectFilterCategory>('All');

  readonly gridProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All') {
      return this.allProjects.filter((p) => p.featuredTier === 'catalog');
    }
    return this.allProjects.filter((p) => p.filterCategories.includes(filter));
  });

  scrollToArchitecture(event: Event): void {
    event.preventDefault();
    this.motion.scrollToTarget('architecture');
  }
}
