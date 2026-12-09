import { Injectable } from '@angular/core';
import { PROFILE_DATA } from '../../data/profile.data';
import { SERVICES_DATA } from '../../data/services.data';
import { PROJECTS_DATA } from '../../data/projects.data';
import { TECHNOLOGIES_DATA } from '../../data/technologies.data';
import { EXPERIENCE_STAGES } from '../../data/experience.data';
import {
  ENGAGEMENT_MODELS,
  INDUSTRIES_DATA,
  PROCESS_STAGES,
  TESTIMONIALS_DATA,
} from '../../data/industries.data';
import { VIDEOS_DATA } from '../../data/videos.data';
import { SITE_CONFIG } from '../../data/site-config.data';
import { Project, ServiceItem } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  readonly profile = PROFILE_DATA;
  readonly services = SERVICES_DATA;
  readonly projects = PROJECTS_DATA;
  readonly technologies = TECHNOLOGIES_DATA;
  readonly experienceStages = EXPERIENCE_STAGES;
  readonly industries = INDUSTRIES_DATA;
  readonly processStages = PROCESS_STAGES;
  readonly engagementModels = ENGAGEMENT_MODELS;
  readonly testimonials = TESTIMONIALS_DATA;
  readonly videos = VIDEOS_DATA;
  readonly siteConfig = SITE_CONFIG;

  getProjectBySlug(slug: string): Project | undefined {
    return this.projects.find((project) => project.slug === slug);
  }

  getAdjacentProjects(slug: string): { prev: Project; next: Project } | undefined {
    const index = this.projects.findIndex((project) => project.slug === slug);
    if (index === -1) {
      return undefined;
    }
    const prevIndex = (index - 1 + this.projects.length) % this.projects.length;
    const nextIndex = (index + 1) % this.projects.length;
    return {
      prev: this.projects[prevIndex],
      next: this.projects[nextIndex],
    };
  }

  getServicesByIds(ids: string[]): ServiceItem[] {
    return this.services.filter((service) => ids.includes(service.id));
  }

  getProjectsBySlugs(slugs: string[]): Project[] {
    return this.projects.filter((project) => slugs.includes(project.slug));
  }

  getProjectsByTechnology(techName: string): Project[] {
    const target = techName.toLowerCase();
    return this.projects.filter((project) =>
      project.techStack.some((t) => {
        const norm = t.toLowerCase();
        return norm === target || norm.includes(target) || target.includes(norm);
      })
    );
  }
}
