import { TestBed } from '@angular/core/testing';
import { PortfolioDataService } from './portfolio-data.service';

describe('PortfolioDataService', () => {
  let service: PortfolioDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioDataService);
  });

  it('should expose all 5 case study projects and resolve by slug', () => {
    expect(service.projects.length).toBe(5);
    const flagship = service.getProjectBySlug('ai-conversational-automation-platform');
    expect(flagship).toBeDefined();
    expect(flagship?.flagship).toBeTrue();
  });

  it('should return adjacent projects cyclically', () => {
    const adj = service.getAdjacentProjects('ai-conversational-automation-platform');
    expect(adj).toBeDefined();
    expect(adj?.prev.slug).toBe('business-management-web-application');
    expect(adj?.next.slug).toBe('healthcare-ai-appointment-assistant');
  });

  it('should default SEO indexing to noindex for controlled sharing', () => {
    expect(service.siteConfig.seo.allowIndexing).toBeFalse();
  });
});
