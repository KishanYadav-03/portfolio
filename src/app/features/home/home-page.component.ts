import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { MotionService } from '../../core/services/motion.service';
import { SeoService } from '../../core/services/seo.service';
import { GameStateService } from '../../core/services/game-state.service';
import { ServiceItem } from '../../core/models/portfolio.models';
import { HeroSectionComponent } from '../../sections/hero/hero.component';
import { FeaturedDemoSectionComponent } from '../../sections/featured-demo/featured-demo.component';
import { AboutSectionComponent } from '../../sections/about/about.component';
import { ServicesSectionComponent } from '../../sections/services/services.component';
import { FeaturedWorkSectionComponent } from '../../sections/featured-work/featured-work.component';
import { ArchitectureSectionComponent } from '../../sections/architecture/architecture.component';
import { TechnologyStackSectionComponent } from '../../sections/technology-stack/technology-stack.component';
import { ExperienceSectionComponent } from '../../sections/experience/experience.component';
import { IndustriesSectionComponent } from '../../sections/industries/industries.component';
import { ProcessSectionComponent } from '../../sections/process/process.component';
import { EngagementSectionComponent } from '../../sections/engagement/engagement.component';
import { ContactSectionComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    FeaturedDemoSectionComponent,
    AboutSectionComponent,
    ServicesSectionComponent,
    FeaturedWorkSectionComponent,
    ArchitectureSectionComponent,
    TechnologyStackSectionComponent,
    ExperienceSectionComponent,
    IndustriesSectionComponent,
    ProcessSectionComponent,
    EngagementSectionComponent,
    ContactSectionComponent,
  ],
  template: `
    <main id="main-content" tabindex="-1">
      <app-hero-section />
      <app-featured-demo-section />
      <app-about-section />
      <app-services-section (requestService)="onServiceRequested($event)" />
      <app-featured-work-section />
      <app-architecture-section />
      <app-technology-stack-section />
      <app-experience-section />
      <app-industries-section />
      <app-process-section />
      <app-engagement-section />
      <app-contact-section [preselectedProjectType]="selectedProjectType()" />
    </main>
  `,
})
export class HomePageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly motion = inject(MotionService);
  private readonly seo = inject(SeoService);
  private readonly game = inject(GameStateService);

  readonly selectedProjectType = signal<string | undefined>(undefined);
  private sectionObserver: IntersectionObserver | null = null;

  ngOnInit(): void {
    this.seo.updatePageMeta();
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionIds = ['home', 'about', 'services', 'work', 'experience', 'contact'];
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            this.motion.setActiveSection(entry.target.id);
            this.game.markSectionExplored(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        this.sectionObserver?.observe(el);
      }
    });
  }

  onServiceRequested(service: ServiceItem): void {
    const map: Record<string, string> = {
      'ai-voice-agents': 'Voice AI',
      'rag-enterprise-knowledge': 'RAG Chatbot',
      'full-stack-development': 'Full-Stack Application',
      'saas-product-engineering': 'SaaS Development',
      'backend-engineering-automation': 'Backend & API Development',
    };
    this.selectedProjectType.set(map[service.id] ?? 'Other');
    this.motion.scrollToTarget('contact');
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    this.sectionObserver = null;
  }
}
