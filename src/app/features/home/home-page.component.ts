import { CommonModule, isPlatformBrowser } from '@angular/common';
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
import { AboutSectionComponent } from '../../sections/about/about.component';
import { ServicesSectionComponent } from '../../sections/services/services.component';
import { FeaturedWorkSectionComponent } from '../../sections/featured-work/featured-work.component';
import { ArchitectureSectionComponent } from '../../sections/architecture/architecture.component';
import { TechnologyStackSectionComponent } from '../../sections/technology-stack/technology-stack.component';
import { IndustriesSectionComponent } from '../../sections/industries/industries.component';
import { ProcessSectionComponent } from '../../sections/process/process.component';
import { EngagementSectionComponent } from '../../sections/engagement/engagement.component';
// Temporarily commented out until video walkthrough URLs are configured
// import { VideoGallerySectionComponent } from '../../sections/video-gallery/video-gallery.component';
import { ContactSectionComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    HeroSectionComponent,
    AboutSectionComponent,
    ServicesSectionComponent,
    FeaturedWorkSectionComponent,
    ArchitectureSectionComponent,
    TechnologyStackSectionComponent,
    IndustriesSectionComponent,
    ProcessSectionComponent,
    EngagementSectionComponent,
    // VideoGallerySectionComponent,
    ContactSectionComponent,
  ],
  template: `
    <main id="main-content">
      <app-hero-section />
      <app-about-section />
      <app-services-section (requestService)="onServiceRequested($event)" />
      <app-featured-work-section />
      <app-architecture-section />
      <app-technology-stack-section />
      <app-industries-section />
      <app-process-section />
      <app-engagement-section />
      <!-- Temporarily commented out until video walkthrough URLs are ready -->
      <!-- <app-video-gallery-section /> -->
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

    const sectionIds = ['home', 'about', 'services', 'work', 'process', 'contact'];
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
      'ai-voice-agents': 'AI Voice Agent',
      'rag-chatbots-agents': 'AI Chatbot / RAG',
      'full-stack-development': 'Full-Stack Development',
      'ai-business-automation': 'Business Automation',
      'backend-api-engineering': 'Backend / API Development',
      'speech-ai-call-analytics': 'Business Automation',
    };
    this.selectedProjectType.set(map[service.id] ?? 'Other');
    this.motion.scrollToTarget('contact');
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    this.sectionObserver = null;
  }
}
