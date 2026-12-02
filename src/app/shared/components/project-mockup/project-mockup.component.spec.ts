import { TestBed } from '@angular/core/testing';
import { ProjectMockupComponent } from './project-mockup.component';

describe('ProjectMockupComponent', () => {
  it('falls back to the illustrative preview when a configured thumbnail fails', async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectMockupComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProjectMockupComponent);
    fixture.componentRef.setInput('variant', 'conversational-platform');
    fixture.componentRef.setInput('projectTitle', 'Sample Project');
    fixture.componentRef.setInput('thumbnailUrl', '/missing-thumbnail.webp');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('img')?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    expect(fixture.nativeElement.querySelector('.studio-window')).toBeTruthy();
  });
});
