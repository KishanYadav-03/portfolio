import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, ArrowUp } from 'lucide-angular';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';
import { MotionService } from '../../../core/services/motion.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <footer class="site-footer" role="contentinfo">
      <div class="footer-grid-bg" aria-hidden="true"></div>

      <div class="site-container footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            <div class="font-display text-lg font-bold tracking-tight text-slate-900">
              {{ profile.name }}
            </div>
            <p class="text-sm text-slate-600 mt-2 mb-0 max-w-sm">
              {{ profile.title }} — {{ profile.workingModel }}.
            </p>
          </div>

          <nav class="footer-nav" aria-label="Footer quick links">
            <a href="#home" (click)="go($event, 'home')">Home</a>
            <a href="#about" (click)="go($event, 'about')">About</a>
            <a href="#services" (click)="go($event, 'services')">Services</a>
            <a href="#work" (click)="go($event, 'work')">Work</a>
            <a href="#process" (click)="go($event, 'process')">Process</a>
            <a href="#contact" (click)="go($event, 'contact')">Contact</a>
          </nav>

          <div class="footer-right">
            @if (hasSocialLinks()) {
              <div class="footer-socials">
                @if (contact.whatsappUrl) {
                  <a
                    [href]="getWhatsappUrl()"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-pill inline-flex items-center gap-1.5"
                  >
                    <svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                      <path
                        fill="#25D366"
                        d="M12.03 2a9.94 9.94 0 0 0-8.48 15.16L2 22l4.98-1.5A9.95 9.95 0 1 0 12.03 2Z"
                      />
                      <path
                        fill="#FFFFFF"
                        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
                      />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                }
                @if (contact.email) {
                  <a [href]="'mailto:' + contact.email" class="social-pill">Email</a>
                }
                @if (contact.linkedinUrl) {
                  <a
                    [href]="contact.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-pill"
                  >
                    LinkedIn
                  </a>
                }
                @if (contact.githubUrl) {
                  <a
                    [href]="contact.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-pill"
                  >
                    GitHub
                  </a>
                }
              </div>
            }

            <button
              type="button"
              class="back-top-btn"
              (click)="scrollToTop()"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <lucide-icon [img]="arrowUpIcon" class="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="m-0 font-display text-sm text-slate-700">
            {{ siteConfig.tagline }}
          </p>
          <p class="m-0 font-mono-tech text-xs text-slate-500">
            © {{ currentYear }} {{ profile.name }}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .site-footer {
        position: relative;
        border-top: 1px solid var(--color-border);
        background: var(--color-bg);
        overflow: hidden;
      }

      .footer-grid-bg {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px);
        background-size: 28px 28px;
        mask-image: linear-gradient(to top, black 10%, transparent 90%);
        pointer-events: none;
        opacity: 0.35;
      }

      .footer-inner {
        position: relative;
        z-index: 2;
        padding-block: 3rem 2rem;
      }

      .footer-top {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        padding-bottom: 2rem;
        border-bottom: 1px solid var(--color-border-subtle);
      }

      @media (min-width: 1024px) {
        .footer-top {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .footer-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 1.25rem;

        a {
          font-size: 0.88rem;
          color: var(--color-text-secondary);
          text-decoration: none;

          &:hover {
            color: var(--color-text-primary);
          }
        }
      }

      .footer-right {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.85rem;
      }

      .footer-socials {
        display: flex;
        gap: 0.5rem;
      }

      .social-pill {
        padding: 0.42rem 0.85rem;
        border-radius: var(--radius-full);
        background: #ffffff;
        border: 1px solid var(--color-border-subtle);
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--color-text-secondary);
        text-decoration: none;

        &:hover {
          color: var(--color-accent-primary);
          border-color: var(--color-border-accent);
        }
      }

      .back-top-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.46rem 0.95rem;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 500;
        color: #0f172a;
        cursor: pointer;
        transition: border-color 180ms ease, transform 180ms var(--ease-out-expo), box-shadow 180ms ease;

        &:hover {
          transform: translateY(-1px);
          border-color: rgba(37, 99, 235, 0.35);
          box-shadow: var(--shadow-md);
        }
      }

      .footer-bottom {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding-top: 1.5rem;
      }

      @media (min-width: 768px) {
        .footer-bottom {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }
    `,
  ],
})
export class FooterComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly motion = inject(MotionService);
  private readonly router = inject(Router);

  readonly profile = this.data.profile;
  readonly siteConfig = this.data.siteConfig;
  readonly contact = this.data.siteConfig.contact;
  readonly currentYear = new Date().getFullYear();
  readonly arrowUpIcon = ArrowUp;

  hasSocialLinks(): boolean {
    const c = this.contact;
    return Boolean(c.whatsappUrl || c.phone || c.email || c.linkedinUrl || c.githubUrl);
  }

  getWhatsappUrl(): string {
    const base = (this.contact.whatsappUrl ?? '').split('?')[0];
    if (!base) {
      return '';
    }
    const sample = [
      'Hi Kishan, I visited your portfolio and would like to discuss a project.',
      '',
      'Name: ',
      'Project Type: ',
      'Brief Overview: ',
    ].join('\n');
    return `${base}?text=${encodeURIComponent(sample)}`;
  }

  go(event: Event, sectionId: string): void {
    event.preventDefault();
    const url = this.router.url.split('#')[0].split('?')[0];
    if (url === '/' || url === '') {
      this.motion.scrollToTarget(sectionId);
      return;
    }
    this.router.navigate(['/']).then(() => {
      window.setTimeout(() => this.motion.scrollToTarget(sectionId), 90);
    });
  }

  scrollToTop(): void {
    this.motion.scrollToTarget(0);
  }
}
