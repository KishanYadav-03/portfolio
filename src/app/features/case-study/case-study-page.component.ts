import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  LucideAngularModule,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  AlertTriangle,
  Sparkles,
  Layers,
  X,
  ZoomIn,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SeoService } from '../../core/services/seo.service';
import { MotionService } from '../../core/services/motion.service';
import { GameStateService } from '../../core/services/game-state.service';
import { Project, ServiceItem } from '../../core/models/portfolio.models';
import { ProjectMockupComponent } from '../../shared/components/project-mockup/project-mockup.component';
import { VideoPlayerComponent } from '../../shared/components/video-player/video-player.component';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    ProjectMockupComponent,
    VideoPlayerComponent,
  ],
  template: `
    @if (project(); as proj) {
      <main id="main-content" class="case-study-shell" tabindex="-1">
        <div
          class="reading-progress"
          aria-hidden="true"
          [style.transform]="'scaleX(' + readingProgress() + ')'"
        ></div>

        <div class="site-container">
          <!-- Back Breadcrumb -->
          <div class="breadcrumb-row">
            <a routerLink="/" class="back-link">
              <lucide-icon [img]="arrowLeftIcon" class="w-4 h-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </a>
            <div class="flex flex-wrap items-center gap-2">
              @if (proj.confidentiality) {
                <span class="font-mono-tech text-[11px] text-slate-500">{{ proj.confidentiality }}</span>
              }
              <span class="status-pill">{{ proj.status }}</span>
            </div>
          </div>

          <!-- Header -->
          <header class="cs-header">
            <span class="section-kicker">{{ proj.category }} • {{ proj.industry }}</span>
            <h1 class="heading-hero mt-4">{{ proj.title }}</h1>
            <p class="text-lead max-w-3xl mt-5">{{ proj.overview }}</p>

            <!-- Action Links (Only shown when configured!) -->
            @if (proj.liveDemoUrl || proj.githubUrl) {
              <div class="flex flex-wrap gap-3 mt-7">
                @if (proj.liveDemoUrl) {
                  <a
                    [href]="proj.liveDemoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary"
                  >
                    <span>Visit Live Website</span>
                    <lucide-icon [img]="externalIcon" class="w-4 h-4" aria-hidden="true" />
                  </a>
                }
              </div>
            }
          </header>

          <!-- Visual Preview & Optional Configured Video / Gallery -->
          <section class="cs-preview-stage mt-10" aria-label="Interface preview">
            <app-project-mockup
              [variant]="proj.visualVariant"
              [projectTitle]="proj.title"
              [previewBadge]="proj.previewBadge"
              [thumbnailUrl]="proj.thumbnail"
            />

            @if (proj.videoUrl) {
              <div class="mt-6">
                <app-video-player
                  [videoUrl]="proj.videoUrl"
                  [posterUrl]="proj.videoPoster ?? proj.thumbnail"
                  [title]="proj.title + ' Demonstration'"
                />
              </div>
            }

            @if (proj.screenshots?.length) {
              <div class="screenshots-grid mt-6">
                @for (shot of proj.screenshots; track shot.src; let idx = $index) {
                  <figure class="shot-card">
                    @if (!isImageUnavailable(shot.src)) {
                      <button
                        type="button"
                        class="shot-zoom-btn"
                        (click)="openLightbox(idx)"
                        [attr.aria-label]="'Enlarge screenshot: ' + shot.caption"
                      >
                        <img
                          [src]="shot.src"
                          [alt]="shot.alt ?? shot.caption"
                          loading="lazy"
                          class="w-full rounded-lg"
                          (error)="markImageUnavailable(shot.src)"
                        />
                        <span class="zoom-badge" aria-hidden="true">
                          <lucide-icon [img]="zoomIcon" class="w-3.5 h-3.5" />
                        </span>
                      </button>
                    } @else {
                      <p class="text-sm text-slate-600 m-0" role="status">
                        Screenshot asset not uploaded; architectural summary below applies.
                      </p>
                    }
                    <figcaption class="text-xs text-slate-600 mt-2.5">{{ shot.caption }}</figcaption>
                  </figure>
                }
              </div>
            }
          </section>

          @if (proj.verifiedPerformanceMetrics?.length) {
            <section class="metrics-band mt-10" aria-label="Verified outcomes">
              @for (metric of proj.verifiedPerformanceMetrics; track metric.label) {
                <div class="metric-item">
                  <div class="font-display text-2xl font-bold text-slate-900">{{ metric.value }}</div>
                  <div class="text-xs font-mono-tech text-blue-700 mt-1">{{ metric.label }}</div>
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
              <span class="cs-card-label text-blue-700">02 / Engineering Solution</span>
              <p class="text-body mt-3 mb-0">{{ proj.solution }}</p>
            </div>
          </section>

          <section class="cs-card mt-6">
            <span class="cs-card-label text-indigo-700">03 / Personal Contribution &amp; Scope</span>
            <p class="text-body mt-3 mb-0">{{ proj.personalContribution }}</p>
          </section>

          <!-- Architecture Flow & Stage Breakdown -->
          <section class="mt-14" aria-labelledby="arch-heading">
            <span class="section-kicker">System Architecture</span>
            <h2 id="arch-heading" class="heading-sub mt-3">Pipeline &amp; Component Flow</h2>

            <div class="arch-flow-strip mt-4">
              @for (step of proj.architectureFlow; track $index; let last = $last) {
                <span class="flow-pill">{{ step }}</span>
                @if (!last) {
                  <span class="text-slate-400 text-xs" aria-hidden="true">→</span>
                }
              }
            </div>

            <div class="arch-grid mt-6">
              @for (stage of proj.architectureSummary; track stage.label; let idx = $index) {
                <div class="arch-card">
                  <span class="font-mono-tech text-xs text-blue-700 font-semibold">STAGE 0{{ idx + 1 }}</span>
                  <h3 class="font-display text-lg font-semibold text-slate-900 mt-2">
                    {{ stage.label }}
                  </h3>
                  <p class="text-sm text-slate-600 mt-2 mb-0 leading-relaxed">{{ stage.detail }}</p>
                </div>
              }
            </div>
          </section>

          <!-- Capabilities & Stack -->
          <section class="cs-two-col mt-14">
            <div class="cs-card">
              <div class="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
                <lucide-icon [img]="sparklesIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>Key Capabilities</span>
              </div>
              <ul class="cap-grid mt-4" role="list">
                @for (cap of proj.capabilities; track cap) {
                  <li class="flex items-start gap-2 text-sm text-slate-600">
                    <lucide-icon [img]="checkIcon" class="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{{ cap }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="cs-card">
              <div class="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
                <lucide-icon [img]="layersIcon" class="w-4 h-4 text-indigo-600" aria-hidden="true" />
                <span>Technology Stack</span>
              </div>
              <div class="flex flex-wrap gap-2 mt-4">
                @for (tech of proj.techStack; track tech) {
                  <span class="tech-pill">{{ tech }}</span>
                }
              </div>
            </div>
          </section>

          <!-- Challenges & Engineering Decisions -->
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
                <span>Engineering Decisions &amp; Trade-Offs</span>
              </div>
              <ul class="bullet-list mt-4" role="list">
                @for (dec of proj.engineeringDecisions; track dec) {
                  <li>{{ dec }}</li>
                }
              </ul>
            </div>
          </section>

          <!-- Business Benefits -->
          <section class="cs-card mt-6">
            <span class="cs-card-label text-emerald-700">Practical Business Outcomes</span>
            <ul class="bullet-list mt-3" role="list">
              @for (benefit of proj.businessBenefits; track benefit) {
                <li>{{ benefit }}</li>
              }
            </ul>
          </section>

          <!-- Related Projects -->
          @if (relatedProjects().length) {
            <section class="mt-14" aria-labelledby="rel-projects">
              <h2 id="rel-projects" class="heading-sub">Related Systems &amp; Case Studies</h2>
              <div class="related-services-grid mt-5">
                @for (rel of relatedProjects(); track rel.slug) {
                  <a [routerLink]="['/work', rel.slug]" class="cs-card block no-underline hover:border-blue-300 transition-colors">
                    <span class="font-mono-tech text-[11px] uppercase tracking-wider text-blue-600">
                      {{ rel.category }}
                    </span>
                    <h3 class="font-display text-base font-semibold text-slate-900 mt-1.5">
                      {{ rel.title }}
                    </h3>
                    <p class="text-sm text-slate-600 mt-2 mb-0">{{ rel.overview }}</p>
                  </a>
                }
              </div>
            </section>
          }

          <!-- Project Enquiry CTA -->
          <section class="cs-cta-banner mt-14">
            <div>
              <span class="font-mono-tech text-xs uppercase tracking-widest text-blue-700">
                Engineering Collaboration
              </span>
              <h2 class="heading-sub mt-2">Building an architecture similar to {{ proj.title }}?</h2>
              <p class="text-body mt-2 mb-0 max-w-2xl">
                Let's discuss your requirements, technical architecture options, and implementation roadmap.
              </p>
            </div>
            <button type="button" class="btn-primary shrink-0" (click)="goToContact()">
              <span>Let's Connect</span>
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

      <!-- Accessible Image Lightbox Modal -->
      @if (lightboxIndex() !== null && proj.screenshots?.[lightboxIndex()!]; as shot) {
        <div class="lb-backdrop" (click)="closeLightbox()" aria-hidden="true"></div>
        <div
          class="lb-dialog"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="'Expanded image preview: ' + shot.caption"
        >
          <button
            type="button"
            class="lb-close"
            (click)="closeLightbox()"
            aria-label="Close image lightbox"
          >
            <lucide-icon [img]="closeIcon" class="w-5 h-5" aria-hidden="true" />
          </button>
          <img [src]="shot.src" [alt]="shot.alt ?? shot.caption" class="lb-img" />
          <p class="lb-caption">{{ shot.caption }}</p>
        </div>
      }
    } @else {
      <main id="main-content" class="case-study-shell" tabindex="-1">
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
      .reading-progress {
        position: fixed;
        top: 76px;
        left: 0;
        right: 0;
        height: 2px;
        z-index: 45;
        transform-origin: left center;
        background: var(--gradient-accent);
        pointer-events: none;
      }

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
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.22);
        font-family: var(--font-mono);
        font-size: 0.7rem;
        color: #1d4ed8;
      }

      .arch-flow-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
      }

      .flow-pill {
        padding: 0.32rem 0.72rem;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid var(--color-border);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: #0f172a;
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

      .shot-zoom-btn {
        position: relative;
        display: block;
        width: 100%;
        padding: 0;
        border: none;
        background: transparent;
        cursor: zoom-in;
      }

      .zoom-badge {
        position: absolute;
        bottom: 0.5rem;
        right: 0.5rem;
        width: 28px;
        height: 28px;
        border-radius: 9999px;
        background: rgba(15, 23, 42, 0.8);
        color: #ffffff;
        display: grid;
        place-items: center;
      }

      .lb-backdrop {
        position: fixed;
        inset: 0;
        z-index: 95;
        background: rgba(15, 23, 42, 0.8);
        backdrop-filter: blur(6px);
      }

      .lb-dialog {
        position: fixed;
        inset: 2rem;
        z-index: 96;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.85rem;
        pointer-events: auto;
      }

      .lb-img {
        max-width: min(1100px, 92vw);
        max-height: 78vh;
        border-radius: 14px;
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
      }

      .lb-caption {
        color: #f8fafc;
        font-size: 0.88rem;
        margin: 0;
      }

      .lb-close {
        position: fixed;
        top: 1.25rem;
        right: 1.25rem;
        width: 40px;
        height: 40px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #ffffff;
        display: grid;
        place-items: center;
        cursor: pointer;
      }
    `,
  ],
})
export class CaseStudyPageComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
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
  readonly alertIcon = AlertTriangle;
  readonly sparklesIcon = Sparkles;
  readonly layersIcon = Layers;
  readonly closeIcon = X;
  readonly zoomIcon = ZoomIn;

  readonly project = signal<Project | undefined>(undefined);
  readonly adjacent = signal<{ prev: Project; next: Project } | undefined>(undefined);
  readonly relatedProjects = signal<Project[]>([]);
  readonly relatedServices = signal<ServiceItem[]>([]);
  readonly readingProgress = signal(0);
  readonly lightboxIndex = signal<number | null>(null);
  private readonly unavailableImages = signal<Set<string>>(new Set());

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get('slug') ?? '';
      const found = this.data.getProjectBySlug(slug);
      this.project.set(found);
      this.adjacent.set(this.data.getAdjacentProjects(slug));
      this.relatedProjects.set(
        found ? this.data.getProjectsBySlugs(found.relatedProjectSlugs) : []
      );
      this.relatedServices.set(
        found ? this.data.getServicesByIds(found.relatedServiceIds) : []
      );
      this.lightboxIndex.set(null);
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

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const total = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    this.readingProgress.set(Math.min(1, Math.max(0, window.scrollY / total)));
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.lightboxIndex() !== null) {
      this.closeLightbox();
    }
  }

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  closeLightbox(): void {
    this.lightboxIndex.set(null);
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
