import { TestBed } from '@angular/core/testing';
import { ContactSectionComponent } from './contact.component';

describe('ContactSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSectionComponent],
    }).compileComponents();
  });

  it('should show LinkedIn and WhatsApp channels and hide GitHub', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('a[href="https://www.linkedin.com/in/kishan-yadav-111911192/"]')
    ).toBeTruthy();
    const waLink = compiled.querySelector('a[href^="https://wa.me/916392050022"]');
    expect(waLink).toBeTruthy();
    expect(waLink?.textContent).toContain('+91 6392050022');
    expect(compiled.querySelector('a[href*="github.com"]')).toBeNull();
  });

  it('should reject honeypot bot submissions and rapid bot submissions', async () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const expectedSum = String(component.challengeA() + component.challengeB());
    component.enquiryForm.setValue({
      fullName: 'Bot Script',
      workEmail: 'bot@example.com',
      company: '',
      projectType: 'Voice AI',
      preferredMethod: 'Email Draft / Composer',
      description: 'Automated test spam payload with enough length to pass min length check.',
      humanAnswer: expectedSum,
      websiteUrl: 'https://spam.example.invalid',
    });

    await component.onSubmit();
    expect(component.statusError()).toBeTrue();
    expect(component.statusMessage()).toContain('spam protection');

    component.enquiryForm.patchValue({ websiteUrl: '' });
    await component.onSubmit();
    expect(component.statusError()).toBeTrue();
    expect(component.statusMessage()).toContain('too rapid');
  });

  it('should enforce math verification, handle 503 fallback, and deliver on 200 OK', async () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.bypassDwellTimerForTest();

    component.enquiryForm.setValue({
      fullName: 'Jane Doe\r\nBcc:evil@example.com',
      workEmail: 'jane@example.com',
      company: 'Acme Labs',
      projectType: 'Voice AI',
      preferredMethod: 'Email Draft / Composer',
      description: 'Looking to build a multilingual inbound AI voice agent for clinic bookings.',
      humanAnswer: '999',
      websiteUrl: '',
    });

    await component.onSubmit();
    expect(component.statusError()).toBeTrue();
    expect(component.statusMessage()).toContain('Incorrect anti-spam sum');

    const mailto = component.buildMailtoUrl() ?? '';
    const subjectPart = mailto.split('&body=')[0] ?? '';
    expect(mailto).toContain('mailto:');
    expect(subjectPart).not.toContain('%0D');
    expect(subjectPart).not.toContain('%0A');

    // Mock 503 unconfigured mail provider fallback
    const fetchSpy = spyOn(window, 'fetch').and.returnValue(
      Promise.resolve(
        new Response(JSON.stringify({ ok: false, code: 'MAIL_NOT_CONFIGURED' }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        })
      )
    );

    const expectedSum = String(component.challengeA() + component.challengeB());
    component.enquiryForm.patchValue({ humanAnswer: expectedSum });
    await component.onSubmit();

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/contact',
      jasmine.objectContaining({ method: 'POST' })
    );
    expect(component.statusError()).toBeFalse();
    expect(component.verifiedDispatchReady()).toBeTrue();

    // Mock 200 OK delivered state
    fetchSpy.and.returnValue(
      Promise.resolve(
        new Response(JSON.stringify({ ok: true, provider: 'resend' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      )
    );
    await component.onSubmit();
    expect(component.statusMessage()).toContain('sent directly');
  });
});
