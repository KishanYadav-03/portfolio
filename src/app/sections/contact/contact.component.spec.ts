import { TestBed } from '@angular/core/testing';
import { ContactSectionComponent } from './contact.component';

describe('ContactSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSectionComponent],
    }).compileComponents();
  });

  it('should render WhatsApp direct channel with prefilled sample template', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const waLink = compiled.querySelector('a[href^="https://wa.me/916392050022"]');
    expect(waLink?.textContent).toContain('WhatsApp');
    expect(waLink?.textContent).toContain('+91 6392050022');
    expect(waLink?.getAttribute('href')).toContain('text=');
  });

  it('should require fullName, valid workEmail, and min-length description', () => {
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
    const mailto = component.buildMailtoUrl();
    expect(mailto).toContain('mailto:');
    expect(mailto).toContain(encodeURIComponent('AI Voice Agent'));
    expect(mailto).toContain(encodeURIComponent('Jane Doe'));
  });
});
