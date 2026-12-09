import { TestBed } from '@angular/core/testing';
import { PortfolioDataService } from './portfolio-data.service';

describe('PortfolioDataService', () => {
  let service: PortfolioDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioDataService);
  });

  it('should expose all 8 case study projects and resolve by slug', () => {
    expect(service.projects.length).toBe(8);
    const flagship = service.getProjectBySlug('ai-conversational-automation-platform');
    expect(flagship).toBeDefined();
    expect(flagship?.flagship).toBeTrue();

    const greenNetwork = service.getProjectBySlug('green-network-website');
    expect(greenNetwork?.liveDemoUrl).toBe('https://www.green-network.in/');
  });

  it('should return adjacent projects cyclically', () => {
    const adj = service.getAdjacentProjects('ai-conversational-automation-platform');
    expect(adj).toBeDefined();
    expect(adj?.prev.slug).toBe('business-management-quality-monitoring-app');
    expect(adj?.next.slug).toBe('real-time-ai-voice-agent');
  });

  it('should look up related case studies by technology name', () => {
    const asterProjects = service.getProjectsByTechnology('Asterisk');
    expect(asterProjects.length).toBeGreaterThanOrEqual(2);
  });

  it('should configure LinkedIn and remove GitHub while keeping noindex default', () => {
    expect(service.siteConfig.seo.allowIndexing).toBeFalse();
    expect(service.siteConfig.contact.linkedinUrl).toContain('linkedin.com/in/kishan-yadav-111911192');
    expect(service.siteConfig.contact.githubUrl).toBeUndefined();
  });
});
