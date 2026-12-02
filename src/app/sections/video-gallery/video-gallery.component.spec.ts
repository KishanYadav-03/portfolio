import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { VideoGallerySectionComponent } from './video-gallery.component';

describe('VideoGallerySectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoGallerySectionComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should not open modal when videoUrl is undefined', () => {
    const fixture = TestBed.createComponent(VideoGallerySectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const firstVideo = component.videos[0];
    expect(firstVideo.videoUrl).toBeUndefined();
    component.openModal(firstVideo);
    expect(component.activeVideo()).toBeNull();
  });

  it('should open and close modal when videoUrl is provided', () => {
    const fixture = TestBed.createComponent(VideoGallerySectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.openModal({
      id: 'demo',
      category: 'Demo',
      title: 'Sample Walkthrough',
      description: 'Test',
      duration: '01:00',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    });

    expect(component.activeVideo()?.id).toBe('demo');
    component.closeModal();
    expect(component.activeVideo()).toBeNull();
  });
});
