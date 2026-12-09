import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  SimpleChanges,
  inject,
  signal,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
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
  ShieldCheck,
  RefreshCw,
} from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

function excessiveLinksValidator(control: AbstractControl): ValidationErrors | null {
  const val = String(control.value ?? '');
  const urlMatches = val.match(/https?:\/\/|www\./gi);
  if (urlMatches && urlMatches.length >= 3) {
    return { spamLinks: true };
  }
  return null;
}

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule,
    RevealOnScrollDirective,
    MagneticDirective,
  ],
  template: `
    <section id="contact" class="section-block contact-section" aria-labelledby="contact-heading">
      <div class="contact-glow" aria-hidden="true"></div>

      <div class="site-container contact-grid">
        <!-- Left Editorial Column -->
        <div class="contact-intro" appReveal>
          <div class="flex flex-wrap items-center gap-3">
            <span class="section-kicker">11 / LET'S CONNECT</span>
            <span class="quest-badge">SPAM-PROTECTED ENQUIRY</span>
          </div>
          <h2 id="contact-heading" class="heading-hero mt-4">
            Let's Build Something <span class="text-gradient">Intelligent.</span>
          </h2>
          <p class="text-lead mt-5 max-w-xl">
            Have an idea, a technical challenge or a product you want to build? Let's discuss how
            software engineering and artificial intelligence can turn it into reality.
          </p>

          <div class="info-notice mt-7">
            <lucide-icon [img]="infoIcon" class="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p class="m-0 text-sm text-slate-600 leading-relaxed">
              Protected by honeypot filtering, submission timing verification, link inspection, and
              human arithmetic checks so real project enquiries reach quickly while automated spam is blocked.
            </p>
          </div>

          @if (hasAnyChannel()) {
            <div class="channels-block mt-8">
              <span class="font-mono-tech text-xs uppercase tracking-widest text-slate-500">
                Direct Channels
              </span>
              <div class="channels-list mt-3">
                @if (resolvedEmail()) {
                  <button
                    type="button"
                    class="channel-link cursor-pointer"
                    (click)="openDirectEmail()"
                    aria-label="Compose direct email in default mail client"
                  >
                    <lucide-icon [img]="mailIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
                    <span>Email Directly</span>
                  </button>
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
                @if (contact.phone && !contact.whatsappUrl) {
                  <a [href]="'tel:' + cleanPhone(contact.phone)" class="channel-link">
                    <lucide-icon [img]="phoneIcon" class="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>{{ contact.phone }}</span>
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
          }
        </div>

        <!-- Right Spam-Protected Enquiry Form -->
        <div class="contact-form-card" appReveal [revealDelay]="100">
          <form [formGroup]="enquiryForm" (ngSubmit)="onSubmit()" novalidate class="enquiry-form">
            <!-- Invisible Honeypot Trap (hidden from humans & assistive tech; catches automated bots) -->
            <div class="hp-trap" aria-hidden="true">
              <label for="companyWebsite">Leave this field empty</label>
              <input
                id="companyWebsite"
                type="text"
                formControlName="websiteUrl"
                tabindex="-1"
                autocomplete="off"
              />
            </div>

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
                  <span id="fullName-error" class="field-error" role="alert">
                    Please enter your full name.
                  </span>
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
                  <span id="workEmail-error" class="field-error" role="alert">
                    Please enter a valid work email.
                  </span>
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

            <div class="field-group">
              <label for="preferredChannel" class="field-label">Preferred contact method</label>
              <select id="preferredChannel" formControlName="preferredMethod" class="field-input">
                @for (method of contactMethods; track method) {
                  <option [value]="method">{{ method }}</option>
                }
              </select>
            </div>

            <div class="field-group">
              <label for="description" class="field-label">Project description *</label>
              <textarea
                id="description"
                rows="4"
                formControlName="description"
                placeholder="Share your goals, key integrations, or technical workflow challenges..."
                class="field-input field-textarea"
                required
                [attr.aria-invalid]="isInvalid('description')"
                [attr.aria-describedby]="isInvalid('description') ? 'description-error' : null"
              ></textarea>
              @if (isInvalid('description')) {
                <span id="description-error" class="field-error" role="alert">
                  @if (enquiryForm.controls.description.hasError('spamLinks')) {
                    Please limit external URLs in your message to avoid spam filtering.
                  } @else {
                    Please provide at least 15 characters describing your project.
                  }
                </span>
              }
            </div>

            <!-- Interactive Human Verification Box -->
            <div class="human-guard">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                  <lucide-icon [img]="shieldIcon" class="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Anti-Spam Check: What is {{ challengeA() }} + {{ challengeB() }}? *</span>
                </span>
                <button
                  type="button"
                  class="refresh-cap-btn"
                  (click)="regenerateChallenge()"
                  aria-label="Generate a new verification math question"
                  title="New verification question"
                >
                  <lucide-icon [img]="refreshIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <input
                id="humanCheck"
                type="text"
                inputmode="numeric"
                formControlName="humanAnswer"
                placeholder="Enter sum (e.g. 9)"
                class="field-input mt-2"
                [attr.aria-invalid]="(submitted() || enquiryForm.controls.humanAnswer.touched) && !isHumanCheckPassed()"
                aria-label="Answer to anti-spam verification question"
              />
              @if ((submitted() || enquiryForm.controls.humanAnswer.touched) && !isHumanCheckPassed()) {
                <span class="field-error" role="alert">
                  Please enter the correct sum ({{ challengeA() }} + {{ challengeB() }}) to verify you are human.
                </span>
              }
            </div>

            <div class="form-actions">
              <button
                type="submit"
                appMagnetic
                class="btn-primary"
                [disabled]="submitting() || cooldownSeconds() > 0"
              >
                <lucide-icon [img]="sendIcon" class="w-4 h-4" aria-hidden="true" />
                <span>
                  @if (submitting()) {
                    Sending Verified Enquiry...
                  } @else if (cooldownSeconds() > 0) {
                    Wait {{ cooldownSeconds() }}s
                  } @else if (contact.formEndpointUrl) {
                    Send Message Securely
                  } @else {
                    Send Verified Email
                  }
                </span>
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
                  <span>Copy Summary</span>
                }
              </button>
            </div>

            @if (verifiedDispatchReady()) {
              <div class="dispatch-panel" role="region" aria-label="Verified dispatch options">
                <div class="font-display text-sm font-semibold text-slate-900">
                  Verification passed — choose your mail or direct option:
                </div>
                <div class="flex flex-wrap gap-2 mt-2.5">
                  <a
                    [href]="buildMailtoUrl() ?? '#'"
                    class="dispatch-chip"
                  >
                    Open Default Mail App
                  </a>
                  @if (buildGmailComposeUrl(); as gmailUrl) {
                    <a
                      [href]="gmailUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="dispatch-chip"
                    >
                      Compose in Gmail Web ↗
                    </a>
                  }
                  @if (contact.whatsappUrl) {
                    <a
                      [href]="buildWhatsappUrl()"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="dispatch-chip dispatch-chip--wa"
                    >
                      Send via WhatsApp ↗
                    </a>
                  }
                </div>
              </div>
            }

            @if (statusMessage()) {
              <div
                class="status-banner"
                [class.status-banner--error]="statusError()"
                role="status"
                aria-live="polite"
              >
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
        background: var(--color-bg-secondary);
        border-top: 1px solid var(--color-border-subtle);
      }

      .contact-glow {
        position: absolute;
        bottom: -160px;
        left: 50%;
        transform: translateX(-50%);
        width: 780px;
        height: 420px;
        border-radius: 9999px;
        background: radial-gradient(circle, rgba(37, 99, 235, 0.09), rgba(79, 70, 229, 0.05), transparent 70%);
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
        border-radius: 12px;
        background: rgba(37, 99, 235, 0.05);
        border: 1px solid rgba(37, 99, 235, 0.14);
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
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--color-text-primary);
        text-decoration: none;
        transition: border-color 180ms ease, transform 180ms var(--ease-out-expo), box-shadow 180ms ease;

        &:hover {
          transform: translateY(-1px);
          border-color: rgba(37, 99, 235, 0.32);
          box-shadow: var(--shadow-md);
        }
      }

      .contact-form-card {
        padding: clamp(1.5rem, 3.2vw, 2.4rem);
        border-radius: var(--radius-xl);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-lg);
      }

      .enquiry-form {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 1.1rem;
      }

      .hp-trap {
        position: absolute;
        left: -9999px;
        width: 1px;
        height: 1px;
        opacity: 0;
        overflow: hidden;
        pointer-events: none;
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
        gap: 0.4rem;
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
        padding: 0.72rem 0.9rem;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.14);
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
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
        }

        option {
          background: #ffffff;
          color: #0f172a;
        }
      }

      .field-textarea {
        resize: vertical;
        min-height: 106px;
      }

      .field-error {
        font-size: 0.75rem;
        color: #be123c;
      }

      .human-guard {
        padding: 0.9rem 1rem;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.09);
      }

      .refresh-cap-btn {
        width: 28px;
        height: 28px;
        border-radius: 7px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.12);
        color: #475569;
        display: grid;
        place-items: center;
        cursor: pointer;

        &:hover {
          color: #2563eb;
        }
      }

      .form-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem;
        margin-top: 0.35rem;
      }

      .dispatch-panel {
        padding: 0.95rem 1.05rem;
        border-radius: 12px;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.22);
      }

      .dispatch-chip {
        display: inline-flex;
        align-items: center;
        padding: 0.4rem 0.8rem;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid rgba(37, 99, 235, 0.28);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 600;
        color: #1d4ed8;
        text-decoration: none;

        &:hover {
          background: #2563eb;
          color: #ffffff;
        }

        &.dispatch-chip--wa {
          border-color: rgba(5, 150, 105, 0.35);
          color: #065f46;

          &:hover {
            background: #059669;
            color: #ffffff;
          }
        }
      }

      .status-banner {
        padding: 0.8rem 1rem;
        border-radius: 10px;
        background: rgba(5, 150, 105, 0.09);
        border: 1px solid rgba(5, 150, 105, 0.28);
        font-size: 0.84rem;
        color: #065f46;

        &.status-banner--error {
          background: rgba(190, 18, 60, 0.08);
          border-color: rgba(190, 18, 60, 0.28);
          color: #9f1239;
        }
      }
    `,
  ],
})
export class ContactSectionComponent implements OnChanges, OnDestroy {
  @Input() preselectedProjectType?: string;

  private readonly platformId = inject(PLATFORM_ID);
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
  readonly shieldIcon = ShieldCheck;
  readonly refreshIcon = RefreshCw;

  readonly projectTypes = [
    'AI & Agentic AI',
    'Voice AI',
    'RAG Chatbot',
    'SaaS Development',
    'Full-Stack Application',
    'Backend & API Development',
    'Business Automation',
    'Other',
  ];

  readonly contactMethods = [
    'Email Draft / Composer',
    'WhatsApp (+91 6392050022)',
    'LinkedIn',
    'No preference',
  ];

  readonly enquiryForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    workEmail: ['', [Validators.required, Validators.email]],
    company: [''],
    projectType: [this.projectTypes[0], [Validators.required]],
    preferredMethod: [this.contactMethods[0]],
    description: [
      '',
      [Validators.required, Validators.minLength(15), Validators.maxLength(3000), excessiveLinksValidator],
    ],
    humanAnswer: ['', [Validators.required]],
    websiteUrl: [''], // Honeypot field
  });

  readonly challengeA = signal(Math.floor(Math.random() * 7) + 2);
  readonly challengeB = signal(Math.floor(Math.random() * 6) + 2);
  readonly submitted = signal(false);
  readonly submitting = signal(false);
  readonly copied = signal(false);
  readonly statusMessage = signal('');
  readonly statusError = signal(false);
  readonly verifiedDispatchReady = signal(false);
  readonly cooldownSeconds = signal(0);

  private mountedAt = Date.now();
  private readonly minDwellMs = 2000;
  private copyTimer: number | null = null;
  private cooldownTimer: number | null = null;
  private destroyed = false;

  ngOnChanges(changes: SimpleChanges): void {
    const pre = changes['preselectedProjectType']?.currentValue as string | undefined;
    if (pre && this.projectTypes.includes(pre)) {
      this.enquiryForm.patchValue({ projectType: pre });
    }
  }

  /** Resolves obfuscated `emailParts` or flat `email` dynamically in memory to avoid static HTML exposure. */
  resolvedEmail(): string | null {
    if (this.contact.emailParts && this.contact.emailParts.length === 2) {
      return `${this.contact.emailParts[0]}@${this.contact.emailParts[1]}`;
    }
    return this.contact.email?.trim() || null;
  }

  hasAnyChannel(): boolean {
    const c = this.contact;
    return Boolean(this.resolvedEmail() || c.phone || c.linkedinUrl || c.whatsappUrl || c.meetingUrl);
  }

  cleanPhone(phone: string): string {
    return phone.replace(/\s+/g, '');
  }

  regenerateChallenge(): void {
    this.challengeA.set(Math.floor(Math.random() * 7) + 2);
    this.challengeB.set(Math.floor(Math.random() * 6) + 2);
    this.enquiryForm.patchValue({ humanAnswer: '' });
  }

  isHumanCheckPassed(): boolean {
    const expected = this.challengeA() + this.challengeB();
    const raw = String(this.enquiryForm.controls.humanAnswer.value ?? '').trim();
    return Number.parseInt(raw, 10) === expected;
  }

  /** Exposed for automated verification of dwell-time guard without artificial delays. */
  bypassDwellTimerForTest(): void {
    this.mountedAt = Date.now() - (this.minDwellMs + 500);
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
          `Hi Kishan, I visited your portfolio and would like to connect regarding a project.`,
          '',
          `Name: ${this.sanitizeHeaderText(v.fullName) || 'Not provided'}`,
          `Company: ${this.sanitizeHeaderText(v.company) || 'Not specified'}`,
          `Project Type: ${v.projectType}`,
          `Preferred Channel: ${v.preferredMethod}`,
          v.description ? `Details: ${v.description.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          'Hi Kishan, I visited your portfolio and would like to discuss a project.',
          '',
          'Name: ',
          'Project Type (Voice AI / RAG / Full-Stack / SaaS / Automation): ',
          'Brief Overview: ',
        ].join('\n');

    return `${base}?text=${encodeURIComponent(message)}`;
  }

  isInvalid(controlName: keyof typeof this.enquiryForm.controls): boolean {
    const ctrl = this.enquiryForm.controls[controlName];
    return ctrl.invalid && (ctrl.touched || this.submitted());
  }

  buildMailtoUrl(): string | null {
    const v = this.enquiryForm.getRawValue();
    const cleanType = this.sanitizeHeaderText(v.projectType);
    const cleanName = this.sanitizeHeaderText(v.fullName);
    const subject = encodeURIComponent(`Project Enquiry: ${cleanType} — ${cleanName}`);
    const body = encodeURIComponent(this.formatSummaryText());
    const recipient = this.resolvedEmail() ?? '';
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  }

  buildGmailComposeUrl(): string | null {
    const v = this.enquiryForm.getRawValue();
    const cleanType = this.sanitizeHeaderText(v.projectType);
    const cleanName = this.sanitizeHeaderText(v.fullName);
    const to = encodeURIComponent(this.resolvedEmail() ?? '');
    const su = encodeURIComponent(`Project Enquiry: ${cleanType} — ${cleanName}`);
    const body = encodeURIComponent(this.formatSummaryText());
    return `https://mail.google.com/mail/?view=cm&to=${to}&su=${su}&body=${body}`;
  }

  openDirectEmail(): void {
    const recipient = this.resolvedEmail();
    if (!recipient || !isPlatformBrowser(this.platformId)) {
      return;
    }
    window.location.href = `mailto:${recipient}`;
  }

  formatSummaryText(): string {
    const v = this.enquiryForm.getRawValue();
    return [
      `Name: ${this.sanitizeHeaderText(v.fullName)}`,
      `Work Email: ${this.sanitizeHeaderText(v.workEmail)}`,
      `Company: ${this.sanitizeHeaderText(v.company) || 'Not specified'}`,
      `Project Type: ${this.sanitizeHeaderText(v.projectType)}`,
      `Preferred Channel: ${this.sanitizeHeaderText(v.preferredMethod)}`,
      '',
      'Project Description:',
      v.description.trim(),
    ].join('\n');
  }

  async onSubmit(): Promise<void> {
    this.submitted.set(true);
    this.statusError.set(false);
    this.enquiryForm.markAllAsTouched();

    // Layer 1: Honeypot check
    if (this.enquiryForm.controls.websiteUrl.value.trim().length > 0) {
      this.statusError.set(true);
      this.statusMessage.set('Automated submission blocked by spam protection.');
      return;
    }

    // Layer 2: Rate-limit cooldown check
    if (this.cooldownSeconds() > 0) {
      this.statusError.set(true);
      this.statusMessage.set(`Please wait ${this.cooldownSeconds()}s before sending another enquiry.`);
      return;
    }

    // Layer 3: Form field & spam-link check
    if (this.enquiryForm.invalid) {
      this.statusError.set(true);
      this.statusMessage.set('Please complete all required fields cleanly.');
      return;
    }

    // Layer 4: Human interaction dwell-time check
    if (Date.now() - this.mountedAt < this.minDwellMs) {
      this.statusError.set(true);
      this.statusMessage.set('Submission was too rapid. Please review your details and submit again.');
      return;
    }

    // Layer 5: Arithmetic human verification check
    if (!this.isHumanCheckPassed()) {
      this.statusError.set(true);
      this.statusMessage.set('Incorrect anti-spam sum. Please answer the verification question.');
      return;
    }

    this.game.unlockBadge('quest_ready');

    // Mode A: External HTTPS form endpoint (Web3Forms / Formspree) if configured
    if (this.contact.formEndpointUrl) {
      await this.submitToEndpoint(this.contact.formEndpointUrl);
      return;
    }

    // Mode B/C: Verified mail composer + Gmail Web + WhatsApp fallback
    this.verifiedDispatchReady.set(true);
    this.startCooldown();
    const mailtoUrl = this.buildMailtoUrl();
    const recipient = this.resolvedEmail();

    if (recipient && mailtoUrl) {
      this.statusMessage.set(
        'Anti-spam verification passed. Opening your default mail client (or use Gmail Web / WhatsApp below).'
      );
      if (isPlatformBrowser(this.platformId)) {
        window.location.href = mailtoUrl;
      }
    } else {
      this.statusMessage.set(
        'Anti-spam verification passed. Direct recipient address is not preset in site-config.data.ts — open your mail composer draft, use Gmail Web, or dispatch directly on WhatsApp below.'
      );
    }
  }

  private async submitToEndpoint(endpointUrl: string): Promise<void> {
    this.submitting.set(true);
    try {
      const v = this.enquiryForm.getRawValue();
      const res = await fetch(endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: this.sanitizeHeaderText(v.fullName),
          workEmail: this.sanitizeHeaderText(v.workEmail),
          company: this.sanitizeHeaderText(v.company),
          projectType: v.projectType,
          preferredMethod: v.preferredMethod,
          description: v.description.trim(),
          websiteUrl: v.websiteUrl,
          challengeA: this.challengeA(),
          challengeB: this.challengeB(),
          humanAnswer: v.humanAnswer,
          renderedAt: this.mountedAt,
          submittedAt: Date.now(),
        }),
      });
      const payload = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; code?: string } | null;

      if (res.ok && payload?.ok !== false) {
        this.statusError.set(false);
        this.statusMessage.set('Thank you — your verified enquiry has been sent directly.');
        this.verifiedDispatchReady.set(false);
        this.enquiryForm.reset({
          projectType: this.projectTypes[0],
          preferredMethod: this.contactMethods[0],
        });
        this.submitted.set(false);
        this.regenerateChallenge();
        this.startCooldown();
        return;
      }

      if (res.status === 400 || res.status === 429) {
        this.statusError.set(true);
        this.statusMessage.set(payload?.error || 'Submission rejected by server spam verification.');
        return;
      }

      // 404 (static host/local dev) or 503 (Vercel env vars not configured yet): show verified fallback actions
      this.statusError.set(false);
      this.verifiedDispatchReady.set(true);
      this.statusMessage.set(
        res.status === 503
          ? 'Verification passed, but Vercel mail provider env vars are not configured yet — use Mail App, Gmail Web, or WhatsApp below.'
          : 'Verification passed — send via your default Mail App, Gmail Web, or WhatsApp below.'
      );
    } catch {
      this.statusError.set(false);
      this.verifiedDispatchReady.set(true);
      this.statusMessage.set(
        'Mail API is unavailable in static preview — use Default Mail App, Gmail Web, or WhatsApp below.'
      );
    } finally {
      this.submitting.set(false);
    }
  }

  async copySummary(): Promise<void> {
    this.submitted.set(true);
    this.enquiryForm.markAllAsTouched();

    if (this.enquiryForm.invalid || !this.isHumanCheckPassed()) {
      this.statusError.set(true);
      this.statusMessage.set('Complete required fields and the anti-spam check to copy your summary.');
      return;
    }

    const text = this.formatSummaryText();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        if (this.destroyed) {
          return;
        }
        this.statusError.set(false);
        this.copied.set(true);
        this.statusMessage.set('Verified enquiry summary copied to clipboard.');
        if (this.copyTimer !== null) {
          window.clearTimeout(this.copyTimer);
        }
        this.copyTimer = window.setTimeout(() => {
          this.copied.set(false);
          this.copyTimer = null;
        }, 2600);
      } else {
        this.statusError.set(true);
        this.statusMessage.set('Clipboard access is unavailable. Use the email or WhatsApp option.');
      }
    } catch {
      if (!this.destroyed) {
        this.statusError.set(true);
        this.statusMessage.set('Clipboard access was unavailable. Use the email or WhatsApp option.');
      }
    }
  }

  private startCooldown(): void {
    this.cooldownSeconds.set(20);
    if (this.cooldownTimer !== null) {
      window.clearInterval(this.cooldownTimer);
    }
    this.cooldownTimer = window.setInterval(() => {
      const next = this.cooldownSeconds() - 1;
      this.cooldownSeconds.set(Math.max(0, next));
      if (next <= 0 && this.cooldownTimer !== null) {
        window.clearInterval(this.cooldownTimer);
        this.cooldownTimer = null;
      }
    }, 1000);
  }

  private sanitizeHeaderText(input: string): string {
    return input.replace(/[\r\n]+/g, ' ').trim();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
    }
    if (this.cooldownTimer !== null) {
      window.clearInterval(this.cooldownTimer);
    }
  }
}
