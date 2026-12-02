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

    expect(component.videos).toEqual([]);
    component.openModal({
      id: 'unconfigured',
      category: 'Demo',
      title: 'Unconfigured walkthrough',
      description: 'Not published',
      duration: '00:00',
      videoUrl: undefined,
    });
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

  it('should reject arbitrary embed and script URLs', () => {
    const fixture = TestBed.createComponent(VideoGallerySectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const invalidVideo = {
      id: 'invalid',
      category: 'Demo',
      title: 'Unsupported source',
      description: 'Test',
      duration: '01:00',
      videoUrl: 'https://example.com/embed/anything',
    };

    component.openModal(invalidVideo);
    expect(component.activeVideo()).toBeNull();
    expect(component.isSupportedVideoUrl('javascript:alert(1)')).toBeFalse();
    expect(component.getSafeEmbedUrl(invalidVideo.videoUrl)).toBeNull();
  });
});
