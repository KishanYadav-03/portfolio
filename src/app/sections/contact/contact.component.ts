
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LucideAngularModule,
  Mail,
  Phone,
  Copy,
  Check,
  ExternalLink,
  Calendar,
  Info,
  Send,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule,
    RevealOnScrollDirective,
    MagneticDirective
],
  template: `
    <section id="contact" class="section-block contact-section" aria-labelledby="contact-heading">
      <div class="contact-glow" aria-hidden="true"></div>

      <div class="site-container contact-grid">
        <!-- Left Editorial Column -->
        <div class="contact-intro" appReveal>
          <div class="flex flex-wrap items-center gap-3">
            <span class="section-kicker">09 / LET'S COLLABORATE</span>
            <span class="quest-badge">REMOTE GLOBAL DELIVERY</span>
          </div>
          <h2 id="contact-heading" class="heading-hero mt-4">
            <span class="block">Have an Idea?</span>
            <span class="block text-gradient">Let's Build It.</span>
          </h2>
          <p class="text-lead mt-5 max-w-xl">
            Whether you're building a new AI product, automating business operations or looking
            for a reliable development partner, I'd be happy to discuss how I can help.
          </p>

          <div class="info-notice mt-7">
            <lucide-icon [img]="infoIcon" class="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p class="m-0 text-sm text-slate-600 leading-relaxed">
              @if (contact.email && contact.whatsappUrl) {
                Generate a prefilled email draft or message directly on WhatsApp for a quick discussion.
              } @else if (contact.email) {
                Generate a prefilled email draft in your default mail client. Review and send it there.
              } @else if (contact.whatsappUrl) {
                Message directly on WhatsApp, or copy your completed enquiry summary below.
              } @else {
                Email and WhatsApp are not configured. Copy your completed enquiry summary below to send it yourself.
              }
            </p>
          </div>

          @if (hasAnyChannel()) {
            <div class="channels-block mt-8">
              <span class="font-mono-tech text-xs uppercase tracking-widest text-slate-500">
                Direct Channels
              </span>
              <div class="channels-list mt-3">
                @if (contact.phone) {
                  <a [href]="'tel:' + cleanPhone(contact.phone)" class="channel-link">
                    <lucide-icon [img]="phoneIcon" class="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>{{ contact.phone }}</span>
                  </a>
                }
                @if (contact.email) {
                  <a [href]="'mailto:' + contact.email" class="channel-link">
                    <lucide-icon [img]="mailIcon" class="w-4 h-4 text-cyan-700" aria-hidden="true" />
                    <span>{{ contact.email }}</span>
                  </a>
                }
                @if (contact.linkedinUrl) {
                  <a
                    [href]="contact.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="channel-link"
                  >
                    <lucide-icon [img]="externalIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                }
                @if (contact.githubUrl) {
                  <a
                    [href]="contact.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="channel-link"
                  >
                    <lucide-icon [img]="externalIcon" class="w-4 h-4 text-violet-600" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                }
                @if (contact.whatsappUrl) {
                  <a
                    [href]="buildWhatsappUrl()"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="channel-link"
                  >
                    <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" aria-hidden="true">
                      <path
                        fill="#25D366"
                        d="M12.03 2a9.94 9.94 0 0 0-8.48 15.16L2 22l4.98-1.5A9.95 9.95 0 1 0 12.03 2Z"
                      />
                      <path
                        fill="#FFFFFF"
                        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
                      />
                    </svg>
                    <span>WhatsApp{{ contact.phone ? ' • ' + contact.phone : '' }}</span>
                  </a>
                }
                @if (contact.meetingUrl) {
                  <a
                    [href]="contact.meetingUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="channel-link"
                  >
                    <lucide-icon [img]="calendarIcon" class="w-4 h-4 text-cyan-700" aria-hidden="true" />
                    <span>Schedule a Meeting</span>
                  </a>
                }
              </div>
            </div>
          } @else {
            <div class="config-hint mt-7">
              <span class="font-mono-tech text-xs text-slate-500">
                Direct social &amp; email links can be configured in
                <code>src/app/data/site-config.data.ts</code>.
              </span>
            </div>
          }
        </div>

        <!-- Right Enquiry Form -->
        <div class="contact-form-card" appReveal [revealDelay]="100">
          <form [formGroup]="enquiryForm" (ngSubmit)="onSubmit()" novalidate class="enquiry-form">
            <div class="form-row-two">
              <div class="field-group">
                <label for="fullName" class="field-label">Full name *</label>
                <input
                  id="fullName"
                  type="text"
                  formControlName="fullName"
                  placeholder="Alex Mercer"
                  autocomplete="name"
                  class="field-input"
                  required
                  [attr.aria-invalid]="isInvalid('fullName')"
                  [attr.aria-describedby]="isInvalid('fullName') ? 'fullName-error' : null"
                />
                @if (isInvalid('fullName')) {
                  <span id="fullName-error" class="field-error" role="alert">Please enter your full name.</span>
                }
              </div>

              <div class="field-group">
                <label for="workEmail" class="field-label">Work email *</label>
                <input
                  id="workEmail"
                  type="email"
                  formControlName="workEmail"
                  placeholder="alex@company.com"
                  autocomplete="email"
                  class="field-input"
                  required
                  [attr.aria-invalid]="isInvalid('workEmail')"
                  [attr.aria-describedby]="isInvalid('workEmail') ? 'workEmail-error' : null"
                />
                @if (isInvalid('workEmail')) {
                  <span id="workEmail-error" class="field-error" role="alert">Please enter a valid work email.</span>
                }
              </div>
            </div>

            <div class="form-row-two">
              <div class="field-group">
                <label for="company" class="field-label">Company name</label>
                <input
                  id="company"
                  type="text"
                  formControlName="company"
                  placeholder="Optional"
                  autocomplete="organization"
                  class="field-input"
                />
              </div>

              <div class="field-group">
                <label for="projectType" class="field-label">Project type *</label>
                <select id="projectType" formControlName="projectType" class="field-input">
                  @for (type of projectTypes; track type) {
                    <option [value]="type">{{ type }}</option>
                  }
                </select>
              </div>
            </div>

            <div class="form-row-two">
              <div class="field-group">
                <label for="budget" class="field-label">Estimated budget</label>
                <select id="budget" formControlName="budget" class="field-input">
                  @for (b of budgetOptions; track b) {
                    <option [value]="b">{{ b }}</option>
                  }
                </select>
              </div>

              <div class="field-group">
                <label for="timeline" class="field-label">Expected timeline</label>
                <select id="timeline" formControlName="timeline" class="field-input">
                  @for (t of timelineOptions; track t) {
                    <option [value]="t">{{ t }}</option>
                  }
                </select>
              </div>
            </div>

            <div class="field-group">
              <label for="description" class="field-label">Project description *</label>
              <textarea
                id="description"
                rows="4"
                formControlName="description"
                placeholder="Share your goals, key integrations, or workflow challenges..."
                class="field-input field-textarea"
                required
                [attr.aria-invalid]="isInvalid('description')"
                [attr.aria-describedby]="isInvalid('description') ? 'description-error' : null"
              ></textarea>
              @if (isInvalid('description')) {
                <span id="description-error" class="field-error" role="alert">
                  Please provide at least 15 characters describing your project.
                </span>
              }
            </div>

            @if (!contact.email) {
              <p id="email-config-note" class="email-config-note" role="note">
                Email delivery is not configured. Copy the completed summary below and send it
                from your email app.
              </p>
            }

            <div class="form-actions">
              <button
                type="submit"
                appMagnetic
                class="btn-primary"
                [disabled]="!contact.email"
                [attr.aria-describedby]="!contact.email ? 'email-config-note' : null"
              >
                <lucide-icon [img]="sendIcon" class="w-4 h-4" aria-hidden="true" />
                <span>{{ contact.email ? 'Open Prefilled Email' : 'Email Recipient Not Configured' }}</span>
              </button>

              <button
                type="button"
                class="btn-secondary"
                (click)="copySummary()"
              >
                @if (copied()) {
                  <lucide-icon [img]="checkIcon" class="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Summary Copied</span>
                } @else {
                  <lucide-icon [img]="copyIcon" class="w-4 h-4" aria-hidden="true" />
                  <span>Copy Enquiry Summary</span>
                }
              </button>
            </div>

            @if (statusMessage()) {
              <div class="status-banner" role="status" aria-live="polite">
                {{ statusMessage() }}
              </div>
            }
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .contact-section {
        position: relative;
        overflow: hidden;
      }

      .contact-glow {
        position: absolute;
        bottom: -160px;
        left: 50%;
        transform: translateX(-50%);
        width: min(780px, 100%);
        height: 420px;
        border-radius: 9999px;
        background: radial-gradient(circle, rgba(201, 86, 56, 0.12), rgba(71, 122, 114, 0.07), transparent 70%);
        filter: blur(80px);
        pointer-events: none;
      }

      .contact-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: start;
      }

      @media (min-width: 1024px) {
        .contact-grid {
          grid-template-columns: 0.92fr 1.08fr;
          gap: 3.5rem;
        }
      }

      .info-notice {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 1rem 1.15rem;
        border-radius: 4px;
        background: rgba(201, 86, 56, 0.055);
        border-left: 2px solid rgba(201, 86, 56, 0.42);
      }

      .channels-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;
      }

      .channel-link {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.58rem 1rem;
        border-radius: 9999px;
        background: var(--color-surface-elevated);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--color-text-primary);
        text-decoration: none;
        transition: border-color 180ms ease, transform 180ms var(--ease-out-expo), box-shadow 180ms ease;

        &:hover {
          transform: translateY(-1px);
          border-color: rgba(201, 86, 56, 0.4);
          box-shadow: var(--shadow-md);
        }
      }

      .contact-form-card {
        padding: clamp(1.5rem, 3.2vw, 2.5rem);
        border-radius: 5px;
        background: var(--color-surface-elevated);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-lg);
      }

      .enquiry-form {
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
      }

      .form-row-two {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      @media (min-width: 640px) {
        .form-row-two {
          grid-template-columns: 1fr 1fr;
        }
      }

      .field-group {
        display: flex;
        flex-direction: column;
        gap: 0.42rem;
      }

      .field-label {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--color-text-secondary);
      }

      .field-input {
        width: 100%;
        padding: 0.74rem 0.92rem;
        border-radius: 10px;
        background: #f3f0e8;
        border: 1px solid rgba(23, 35, 31, 0.15);
        font-size: 0.92rem;
        color: var(--color-text-primary);
        transition: border-color 160ms ease, box-shadow 160ms ease, background 160ms ease;

        &::placeholder {
          color: var(--color-text-muted);
        }

        &:focus {
          outline: none;
          background: #ffffff;
          border-color: var(--color-accent-primary);
          box-shadow: 0 0 0 3px rgba(201, 86, 56, 0.14);
        }

        option {
          background: #ffffff;
          color: #0f172a;
        }
      }

      .field-textarea {
        resize: vertical;
        min-height: 112px;
      }

      .field-error {
        font-size: 0.76rem;
        color: #be123c;
      }

      .form-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem;
        margin-top: 0.35rem;
      }

      .status-banner {
        padding: 0.8rem 1rem;
        border-radius: var(--radius-sm);
        background: rgba(201, 86, 56, 0.08);
        border: 1px solid rgba(201, 86, 56, 0.25);
        font-size: 0.84rem;
        color: #9f3f2a;
      }

      .email-config-note {
        margin: 0;
        padding: 0.8rem 1rem;
        border-left: 2px solid var(--color-accent-secondary);
        background: rgba(130, 170, 160, 0.12);
        color: var(--color-text-secondary);
        font-size: 0.84rem;
        line-height: 1.5;
      }
    `,
  ],
})
export class ContactSectionComponent implements OnChanges, OnDestroy {
  @Input() preselectedProjectType?: string;

  private readonly fb = inject(FormBuilder);
  private readonly data = inject(PortfolioDataService);
  private readonly game = inject(GameStateService);

  readonly contact = this.data.siteConfig.contact;

  readonly mailIcon = Mail;
  readonly phoneIcon = Phone;
  readonly copyIcon = Copy;
  readonly checkIcon = Check;
  readonly externalIcon = ExternalLink;
  readonly calendarIcon = Calendar;
  readonly infoIcon = Info;
  readonly sendIcon = Send;

  readonly projectTypes = [
    'AI Voice Agent',
    'AI Chatbot / RAG',
    'Full-Stack Development',
    'Business Automation',
    'Backend / API Development',
    'White-label Partnership',
    'Other',
  ];

  readonly budgetOptions = [
    'Under $1,000',
    '$1,000–$3,000',
    '$3,000–$5,000',
    '$5,000–$10,000',
    '$10,000+',
    'Not decided',
  ];

  readonly timelineOptions = [
    'As soon as possible',
    'Within one month',
    'Within three months',
    'Flexible',
  ];

  readonly enquiryForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    workEmail: ['', [Validators.required, Validators.email]],
    company: [''],
    projectType: [this.projectTypes[0], [Validators.required]],
    budget: ['Not decided'],
    timeline: ['Flexible'],
    description: ['', [Validators.required, Validators.minLength(15)]],
  });

  readonly submitted = signal(false);
  readonly copied = signal(false);
  readonly statusMessage = signal('');
  private copyTimer: number | null = null;
  private destroyed = false;

  ngOnChanges(changes: SimpleChanges): void {
    const pre = changes['preselectedProjectType']?.currentValue as string | undefined;
    if (pre && this.projectTypes.includes(pre)) {
      this.enquiryForm.patchValue({ projectType: pre });
    }
  }

  hasAnyChannel(): boolean {
    const c = this.contact;
    return Boolean(c.phone || c.email || c.linkedinUrl || c.githubUrl || c.whatsappUrl || c.meetingUrl);
  }

  cleanPhone(phone: string): string {
    return phone.replace(/\s+/g, '');
  }

  buildWhatsappUrl(): string {
    const base = (this.contact.whatsappUrl ?? '').split('?')[0];
    if (!base) {
      return '';
    }
    const v = this.enquiryForm.getRawValue();
    const hasCustomInput = Boolean(v.fullName.trim() || v.description.trim());
    const message = hasCustomInput
      ? [
          `Hi Kishan, I visited your portfolio and would like to discuss a project.`,
          '',
          `Name: ${v.fullName || 'Not provided'}`,
          `Company: ${v.company || 'Not specified'}`,
          `Project Type: ${v.projectType}`,
          `Estimated Budget: ${v.budget}`,
          `Timeline: ${v.timeline}`,
          v.description ? `Details: ${v.description}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          'Hi Kishan, I visited your portfolio and would like to discuss a project.',
          '',
          'Name: ',
          'Project Type (AI Voice Agent / RAG / Full-Stack / Automation): ',
          'Timeline: ',
          'Brief Overview: ',
        ].join('\n');

    return `${base}?text=${encodeURIComponent(message)}`;
  }

  isInvalid(controlName: keyof typeof this.enquiryForm.controls): boolean {
    const ctrl = this.enquiryForm.controls[controlName];
    return ctrl.invalid && (ctrl.touched || this.submitted());
  }

  buildMailtoUrl(): string | null {
    if (!this.contact.email) {
      return null;
    }

    const v = this.enquiryForm.getRawValue();
    const subject = encodeURIComponent(
      `Project Enquiry: ${v.projectType} — ${v.fullName}`
    );
    const body = encodeURIComponent(this.formatSummaryText());
    return `mailto:${this.contact.email}?subject=${subject}&body=${body}`;
  }

  formatSummaryText(): string {
    const v = this.enquiryForm.getRawValue();
    return [
      `Name: ${v.fullName}`,
      `Work Email: ${v.workEmail}`,
      `Company: ${v.company || 'Not specified'}`,
      `Project Type: ${v.projectType}`,
      `Estimated Budget: ${v.budget}`,
      `Expected Timeline: ${v.timeline}`,
      '',
      'Project Description:',
      v.description,
    ].join('\n');
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.enquiryForm.markAllAsTouched();

    if (this.enquiryForm.invalid) {
      this.statusMessage.set('Please complete all required fields before generating your email.');
      return;
    }

    const mailtoUrl = this.buildMailtoUrl();
    if (!mailtoUrl) {
      this.statusMessage.set(
        'Email delivery is not configured. Copy the completed summary and send it from your email app.'
      );
      return;
    }

    this.game.unlockBadge('quest_ready');
    this.statusMessage.set(
      'Opening your email application with a prefilled draft. Review and send it from your mail client.'
    );
    if (typeof window !== 'undefined') {
      window.location.href = mailtoUrl;
    }
  }

  async copySummary(): Promise<void> {
    this.submitted.set(true);
    this.enquiryForm.markAllAsTouched();

    if (this.enquiryForm.invalid) {
      this.statusMessage.set('Complete the required fields first to copy a complete enquiry summary.');
      return;
    }

    const text = this.formatSummaryText();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        if (this.destroyed) {
          return;
        }
        this.copied.set(true);
        this.statusMessage.set('Enquiry summary copied to clipboard.');
        if (this.copyTimer !== null) {
          window.clearTimeout(this.copyTimer);
        }
        this.copyTimer = window.setTimeout(() => {
          this.copied.set(false);
          this.copyTimer = null;
        }, 2600);
      } else {
        this.statusMessage.set(
          'Clipboard access is unavailable. Copy the enquiry details manually from the form.'
        );
      }
    } catch {
      if (!this.destroyed) {
        this.statusMessage.set(
          'Clipboard access was unavailable. Copy the enquiry details manually from the form.'
        );
      }
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
    }
  }
}
