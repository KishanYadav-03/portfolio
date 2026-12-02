import { TestBed } from '@angular/core/testing';
import { ContactSectionComponent } from './contact.component';

describe('ContactSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSectionComponent],
    }).compileComponents();
  });

  it('should not publish an unconfigured personal contact number', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[href^="https://wa.me/"]')).toBeNull();
    expect(compiled.querySelector('a[href="https://github.com/KishanYadav-03"]')).toBeTruthy();
    expect(compiled.textContent).toContain('Email and WhatsApp are not configured.');
  });

  it('should validate enquiry fields and block email drafts without a configured recipient', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.enquiryForm.invalid).toBeTrue();

    component.enquiryForm.setValue({
      fullName: 'Jane Doe',
      workEmail: 'jane@example.com',
      company: 'Acme Labs',
      projectType: 'AI Voice Agent',
      budget: '$3,000–$5,000',
      timeline: 'Within one month',
      description: 'Looking to build a multilingual inbound AI voice agent for clinic bookings.',
    });

    expect(component.enquiryForm.valid).toBeTrue();
    expect(component.buildMailtoUrl()).toBeNull();
    component.onSubmit();
    expect(component.statusMessage()).toContain('Email delivery is not configured');

    fixture.detectChanges();
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector<HTMLButtonElement>('button[type="submit"]')
        ?.disabled
    ).toBeTrue();
  });
});
