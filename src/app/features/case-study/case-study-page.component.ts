
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  LucideAngularModule,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Code2,
  AlertTriangle,
  Sparkles,
  Layers,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SeoService } from '../../core/services/seo.service';
import { MotionService } from '../../core/services/motion.service';
import { GameStateService } from '../../core/services/game-state.service';
import { Project, ServiceItem } from '../../core/models/portfolio.models';
import { ProjectMockupComponent } from '../../shared/components/project-mockup/project-mockup.component';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    ProjectMockupComponent
],
  template: `
    @if (project(); as proj) {
      <main id="main-content" class="case-study-shell" tabindex="-1">
        <div class="site-container">
          <!-- Back Breadcrumb -->
          <div class="breadcrumb-row">
            <a routerLink="/" class="back-link">
              <lucide-icon [img]="arrowLeftIcon" class="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>
            @if (proj.status) {
              <span class="status-pill">{{ proj.status }}</span>
            }
          </div>

          <!-- Header -->
          <header class="cs-header">
            <span class="section-kicker">{{ proj.category }}</span>
            <h1 class="heading-hero mt-4">{{ proj.title }}</h1>
            <p class="text-lead max-w-3xl mt-5">{{ proj.overview }}</p>

            @if (proj.liveDemoUrl || proj.githubUrl || proj.videoUrl) {
              <div class="flex flex-wrap gap-3 mt-7">
                @if (proj.liveDemoUrl) {
                  <a
                    [href]="proj.liveDemoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary"
                  >
                    <span>Live Application</span>
                    <lucide-icon [img]="externalIcon" class="w-4 h-4" aria-hidden="true" />
                  </a>
                }
                @if (proj.githubUrl) {
                  <a
                    [href]="proj.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-secondary"
                  >
                    <lucide-icon [img]="codeIcon" class="w-4 h-4" aria-hidden="true" />
                    <span>Source Repository</span>
                  </a>
                }
                @if (proj.videoUrl) {
                  <a
                    [href]="proj.videoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-secondary"
                  >
                    <span>Video Demonstration</span>
                    <lucide-icon [img]="externalIcon" class="w-4 h-4" aria-hidden="true" />
                  </a>
                }
              </div>
            }
          </header>

          <!-- Illustrative Preview or Configured Screenshots -->
          <section class="cs-preview-stage mt-10" aria-label="Interface preview">
            <app-project-mockup
              [variant]="proj.visualVariant"
              [projectTitle]="proj.title"
              [previewBadge]="proj.previewBadge"
              [thumbnailUrl]="proj.thumbnail"
            />
            @if (proj.screenshots?.length) {
              <div class="screenshots-grid mt-6">
                @for (shot of proj.screenshots; track shot.src) {
                  <figure class="shot-card">
                    @if (!isImageUnavailable(shot.src)) {
                      <img
                        [src]="shot.src"
                        [alt]="shot.caption"
                        loading="lazy"
                        class="w-full rounded-lg"
                        (error)="markImageUnavailable(shot.src)"
                      />
                    } @else {
                      <p class="text-sm text-slate-600" role="status">
                        Screenshot unavailable; see its caption below.
                      </p>
                    }
                    <figcaption class="text-xs text-slate-600 mt-2">{{ shot.caption }}</figcaption>
                  </figure>
                }
              </div>
            }
          </section>

          @if (proj.verifiedPerformanceMetrics?.length) {
            <section class="metrics-band mt-10" aria-label="Verified performance metrics">
              @for (metric of proj.verifiedPerformanceMetrics; track metric.label) {
                <div class="metric-item">
                  <div class="font-display text-2xl font-bold text-slate-900">{{ metric.value }}</div>
                  <div class="text-xs font-mono-tech text-cyan-700 mt-1">{{ metric.label }}</div>
                </div>
              }
            </section>
          }

          <!-- Problem / Solution / Contribution -->
          <section class="cs-two-col mt-12">
            <div class="cs-card">
              <span class="cs-card-label">01 / Business Problem</span>
              <p class="text-body mt-3 mb-0">{{ proj.businessProblem }}</p>
            </div>
            <div class="cs-card cs-card--accent">
              <span class="cs-card-label text-cyan-700">02 / Implemented &amp; Proposed Solution</span>
              <p class="text-body mt-3 mb-0">{{ proj.solution }}</p>
            </div>
          </section>

          @if (proj.personalContribution) {
            <section class="cs-card mt-6">
              <span class="cs-card-label text-violet-700">03 / Engineering Contribution</span>
              <p class="text-body mt-3 mb-0">{{ proj.personalContribution }}</p>
            </section>
          }

          <!-- Architecture Breakdown -->
          <section class="mt-14" aria-labelledby="arch-heading">
            <span class="section-kicker">System Architecture</span>
            <h2 id="arch-heading" class="heading-sub mt-3">High-Level Pipeline &amp; Data Flow</h2>

            @if (proj.architectureDiagram && !isImageUnavailable(proj.architectureDiagram)) {
              <div class="mt-5 rounded-2xl overflow-hidden border border-slate-200 p-3 bg-white">
                <img
                  [src]="proj.architectureDiagram"
                  [alt]="proj.title + ' architecture diagram'"
                  class="w-full rounded-xl"
                  loading="lazy"
                  (error)="markImageUnavailable(proj.architectureDiagram)"
                />
              </div>
            } @else if (proj.architectureDiagram) {
              <p class="text-sm text-slate-600 mt-5" role="status">
                Diagram unavailable; the architecture summary below remains available.
              </p>
            }

            <div class="arch-grid mt-6">
              @for (stage of proj.architectureSummary; track stage.label; let idx = $index) {
                <div class="arch-card">
                  <span class="font-mono-tech text-xs text-cyan-700">STAGE 0{{ idx + 1 }}</span>
                  <h3 class="font-display text-lg font-semibold text-slate-900 mt-2">
                    {{ stage.label }}
                  </h3>
                  <p class="text-sm text-slate-600 mt-2 mb-0 leading-relaxed">{{ stage.detail }}</p>
                </div>
              }
            </div>
          </section>

          <!-- Capabilities & Tech Stack -->
          <section class="cs-two-col mt-14">
            <div class="cs-card">
              <div class="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
                <lucide-icon [img]="sparklesIcon" class="w-4 h-4 text-cyan-700" aria-hidden="true" />
                <span>Key Capabilities</span>
              </div>
              <ul class="cap-grid mt-4" role="list">
                @for (cap of proj.capabilities; track cap) {
                  <li class="flex items-start gap-2 text-sm text-slate-600">
                    <lucide-icon [img]="checkIcon" class="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{{ cap }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="cs-card">
              <div class="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
                <lucide-icon [img]="layersIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>Technology Stack</span>
              </div>
              <div class="flex flex-wrap gap-2 mt-4">
                @for (tech of proj.techStack; track tech) {
                  <span class="tech-pill">{{ tech }}</span>
                }
              </div>
            </div>
          </section>

          <!-- Challenges & Potential Business Benefits -->
          <section class="cs-two-col mt-6">
            <div class="cs-card">
              <div class="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
                <lucide-icon [img]="alertIcon" class="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>Technical Challenges</span>
              </div>
              <ul class="bullet-list mt-4" role="list">
                @for (item of proj.technicalChallenges; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>

            <div class="cs-card">
              <div class="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
                <lucide-icon [img]="checkIcon" class="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Potential Business Benefits</span>
              </div>
              <ul class="bullet-list mt-4" role="list">
                @for (benefit of proj.businessBenefits; track benefit) {
                  <li>{{ benefit }}</li>
                }
              </ul>
            </div>
          </section>

          <!-- Related Services -->
          @if (relatedServices().length) {
            <section class="mt-14" aria-labelledby="rel-services">
              <h2 id="rel-services" class="heading-sub">Related Capabilities</h2>
              <div class="related-services-grid mt-5">
                @for (service of relatedServices(); track service.id) {
                  <div class="cs-card">
                    <span class="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-700">
                      {{ service.tag }}
                    </span>
                    <h3 class="font-display text-base font-semibold text-slate-900 mt-1.5">
                      {{ service.title }}
                    </h3>
                    <p class="text-sm text-slate-600 mt-2 mb-0">{{ service.description }}</p>
                  </div>
                }
              </div>
            </section>
          }

          <!-- Project Enquiry CTA -->
          <section class="cs-cta-banner mt-14">
            <div>
              <span class="font-mono-tech text-xs uppercase tracking-widest text-cyan-700">
                Build Something Similar
              </span>
              <h2 class="heading-sub mt-2">Need a tailored system like {{ proj.title }}?</h2>
              <p class="text-body mt-2 mb-0 max-w-2xl">
                Let's discuss your requirements, architecture options, and implementation roadmap.
              </p>
            </div>
            <button type="button" class="btn-primary shrink-0" (click)="goToContact()">
              <span>Discuss Your Project</span>
              <lucide-icon [img]="arrowUpRightIcon" class="w-4 h-4" aria-hidden="true" />
            </button>
          </section>

          <!-- Prev / Next Case Study Navigation -->
          @if (adjacent(); as nav) {
            <nav class="adjacent-nav mt-14" aria-label="Other case studies">
              <a [routerLink]="['/work', nav.prev.slug]" class="adj-card">
                <span class="font-mono-tech text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <lucide-icon [img]="arrowLeftIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                  Previous Case Study
                </span>
                <span class="font-display font-semibold text-slate-900 mt-1.5 block">
                  {{ nav.prev.title }}
                </span>
              </a>

              <a [routerLink]="['/work', nav.next.slug]" class="adj-card adj-card--right">
                <span class="font-mono-tech text-xs text-slate-500 inline-flex items-center gap-1.5">
                  Next Case Study
                  <lucide-icon [img]="arrowRightIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span class="font-display font-semibold text-slate-900 mt-1.5 block">
                  {{ nav.next.title }}
                </span>
              </a>
            </nav>
          }
        </div>
      </main>
    } @else {
      <main id="main-content" class="case-study-shell">
        <div class="site-container text-center py-20">
          <span class="section-kicker">404 / Not Found</span>
          <h1 class="heading-section mt-4">Case study not found.</h1>
          <p class="text-body mt-3">The requested project route does not exist.</p>
          <a routerLink="/" class="btn-primary mt-6">
            <lucide-icon [img]="arrowLeftIcon" class="w-4 h-4" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </a>
        </div>
      </main>
    }
  `,
  styles: [
    `
      .case-study-shell {
        padding-top: 112px;
        padding-bottom: 5rem;
        min-height: 100vh;
      }

      .breadcrumb-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 2rem;
      }

      .back-link {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--font-mono);
        font-size: 0.78rem;
        color: var(--color-text-secondary);
        text-decoration: none;

        &:hover {
          color: var(--color-accent-primary);
        }
      }

      .status-pill {
        padding: 0.34rem 0.8rem;
        border-radius: var(--radius-full);
        background: rgba(59, 102, 245, 0.1);
        border: 1px solid rgba(59, 102, 245, 0.28);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: #1e40af;
      }

      .cs-two-col {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }

      @media (min-width: 768px) {
        .cs-two-col {
          grid-template-columns: 1fr 1fr;
        }
      }

      .cs-card {
        padding: 1.65rem;
        border-radius: var(--radius-lg);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      .cs-card--accent {
        background: linear-gradient(155deg, #f8faff 0%, #eff6ff 100%);
        border-color: rgba(37, 99, 235, 0.18);
      }

      .cs-card-label {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--color-text-muted);
      }

      .metrics-band {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 1rem;
      }

      .metric-item {
        padding: 1.15rem;
        border-radius: var(--radius-md);
        background: #ffffff;
        border: 1px solid var(--color-border-subtle);
        box-shadow: var(--shadow-sm);
      }

      .arch-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      @media (min-width: 640px) {
        .arch-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1024px) {
        .arch-grid {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      .arch-card {
        padding: 1.25rem;
        border-radius: var(--radius-md);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      .cap-grid {
        list-style: none;
        padding: 0;
        margin: 1rem 0 0;
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.6rem;
      }

      @media (min-width: 640px) {
        .cap-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      .bullet-list {
        margin: 1rem 0 0;
        padding-left: 1.15rem;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        color: var(--color-text-secondary);
        font-size: 0.92rem;
        line-height: 1.6;
      }

      .related-services-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      @media (min-width: 768px) {
        .related-services-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .cs-cta-banner {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        padding: 2rem;
        border-radius: var(--radius-xl);
        background: linear-gradient(155deg, #ffffff 0%, #eff6ff 100%);
        border: 1px solid rgba(37, 99, 235, 0.2);
        box-shadow: var(--shadow-md);
      }

      @media (min-width: 768px) {
        .cs-cta-banner {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .adjacent-nav {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      @media (min-width: 640px) {
        .adjacent-nav {
          grid-template-columns: 1fr 1fr;
        }
      }

      .adj-card {
        padding: 1.35rem;
        border-radius: var(--radius-md);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        text-decoration: none;
        transition: transform 180ms var(--ease-out-expo), border-color 180ms ease, box-shadow 180ms ease;

        &:hover {
          border-color: rgba(37, 99, 235, 0.3);
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }
      }

      .adj-card--right {
        @media (min-width: 640px) {
          text-align: right;
          .font-mono-tech {
            justify-content: flex-end;
          }
        }
      }

      .screenshots-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;

        @media (min-width: 768px) {
          grid-template-columns: 1fr 1fr;
        }
      }

      .shot-card {
        margin: 0;
        padding: 0.75rem;
        border-radius: var(--radius-md);
        background: #ffffff;
        border: 1px solid var(--color-border-subtle);
      }
    `,
  ],
})
export class CaseStudyPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly data = inject(PortfolioDataService);
  private readonly seo = inject(SeoService);
  private readonly motion = inject(MotionService);
  private readonly game = inject(GameStateService);

  readonly arrowLeftIcon = ArrowLeft;
  readonly arrowRightIcon = ArrowRight;
  readonly arrowUpRightIcon = ArrowUpRight;
  readonly checkIcon = CheckCircle2;
  readonly externalIcon = ExternalLink;
  readonly codeIcon = Code2;
  readonly alertIcon = AlertTriangle;
  readonly sparklesIcon = Sparkles;
  readonly layersIcon = Layers;

  readonly project = signal<Project | undefined>(undefined);
  readonly adjacent = signal<{ prev: Project; next: Project } | undefined>(undefined);
  readonly relatedServices = signal<ServiceItem[]>([]);
  private readonly unavailableImages = signal<Set<string>>(new Set());

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get('slug') ?? '';
      const found = this.data.getProjectBySlug(slug);
      this.project.set(found);
      this.adjacent.set(this.data.getAdjacentProjects(slug));
      this.relatedServices.set(
        found ? this.data.getServicesByIds(found.relatedServiceIds) : []
      );

      this.motion.scrollToTarget(0);

      if (found) {
        this.game.unlockBadge('mission_explorer');
        this.seo.updatePageMeta({
          title: `${found.title} | ${this.data.profile.name}`,
          description: found.overview,
          path: `/work/${found.slug}`,
        });
      } else {
        this.seo.updatePageMeta({
          title: `Case Study Not Found | ${this.data.profile.name}`,
          description: this.data.siteConfig.seo.description,
        });
      }
    });
  }

  goToContact(): void {
    this.router.navigate(['/']).then(() => {
      window.setTimeout(() => {
        this.motion.scrollToTarget('contact');
      }, 90);
    });
  }

  isImageUnavailable(src: string): boolean {
    return this.unavailableImages().has(src);
  }

  markImageUnavailable(src: string): void {
    this.unavailableImages.update((sources) => new Set(sources).add(src));
  }
}
