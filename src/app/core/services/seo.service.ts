import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PortfolioDataService } from './portfolio-data.service';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly data = inject(PortfolioDataService);

  updatePageMeta(options?: {
    title?: string;
    description?: string;
    path?: string;
  }): void {
    const seo = this.data.siteConfig.seo;
    const pageTitle = options?.title ?? seo.title;
    const pageDescription = options?.description ?? seo.description;
    const robots = seo.allowIndexing ? 'index, follow' : 'noindex, nofollow';

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: pageDescription });
    this.meta.updateTag({ name: 'robots', content: robots });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: pageDescription });
    this.meta.updateTag({ property: 'og:image', content: seo.ogImage });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: pageDescription });

    this.updateCanonical(seo.canonicalUrl, options?.path);
    this.injectPersonStructuredData();
  }

  private updateCanonical(baseUrl?: string, path?: string): void {
    const existing = this.document.querySelector('link[rel="canonical"]');
    if (!baseUrl) {
      existing?.remove();
      return;
    }

    const cleanBase = baseUrl.replace(/\/$/, '');
    const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
    const href = `${cleanBase}${cleanPath}`;

    if (existing) {
      existing.setAttribute('href', href);
    } else {
      const link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', href);
      this.document.head.appendChild(link);
    }
  }

  private injectPersonStructuredData(): void {
    const scriptId = 'ky-person-jsonld';
    if (this.document.getElementById(scriptId)) {
      return;
    }

    const profile = this.data.profile;
    const contact = this.data.siteConfig.contact;
    const sameAs = [contact.linkedinUrl, contact.githubUrl].filter(
      (url): url is string => Boolean(url)
    );

    const payload = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      description: this.data.siteConfig.seo.description,
      address: {
        '@type': 'PostalAddress',
        addressCountry: profile.location,
      },
      knowsAbout: [
        'Full-Stack Software Development',
        'AI Voice Agents',
        'Retrieval-Augmented Generation',
        'LangGraph',
        'Angular',
        'FastAPI',
        'Speech AI',
        'Asterisk Telephony',
      ],
      ...(sameAs.length > 0 ? { sameAs } : {}),
    };

    const script = this.document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    this.document.head.appendChild(script);
  }
}
