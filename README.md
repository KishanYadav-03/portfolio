# Kishan Kumar Yadav — Full-Stack & AI Engineering Portfolio

Static Angular portfolio featuring a lazy-loaded Three.js hero, CSS/SVG motion, interactive architecture demonstrations, and project case-study routes. Architecture and data-flow animations are local visual simulations; they do not call an AI service or backend.

## Stack

- Angular 21 standalone components, signals, lazy routes, strict TypeScript
- SCSS design tokens and Tailwind CSS v4
- Three.js (lazy-loaded, with reduced-motion SVG fallback) and Lenis smooth scrolling
- Lucide Angular; Space Grotesk, Inter, and JetBrains Mono

## Develop, test, and build

Use Node.js 20.19+, 22.12+, or 24+ with npm 10+.

```bash
npm ci
npm start
npm test -- --watch=false --browsers=ChromeHeadless
npm run build
```

The development server is available at `http://localhost:4200/`. Production files are emitted to `dist/portfolio-app/browser/`.

## Content configuration

Portfolio content is maintained in `src/app/data/`:

| Content | File |
| --- | --- |
| Profile, biography, and skills | `profile.data.ts` |
| Services | `services.data.ts` |
| Projects and case studies | `projects.data.ts` |
| Technologies | `technologies.data.ts` |
| Industries, process, and engagement models | `industries.data.ts` |
| Contact channels, SEO, and feature flags | `site-config.data.ts` |
| Optional videos | `videos.data.ts` |

- Add an optimized portrait or project image under `src/assets/` and update its data URL. Missing project images fall back to an illustrative mockup.
- Project benefit statements are potential outcomes, not measured results. Add performance metrics or claims only when you can verify them.
- `videos.data.ts` starts empty; add real, approved video metadata and an allowed YouTube/Vimeo or same-origin media URL before wiring the optional gallery into the home page.
- Contact email, phone, LinkedIn, WhatsApp, and meeting URL are unset by default. Configure only channels you intend to publish. Until an email recipient is set, email draft submission is disabled; the form can copy a completed enquiry summary, but does not send data to a server.
- Verify all profile, availability, project-contribution, and service claims before publishing.

## Search indexing

Indexing is disabled by default with `noindex, nofollow` and `Disallow: /`. This is not access control: a public deployment remains publicly accessible. Before enabling search indexing, set a real `seo.canonicalUrl`, enable `seo.allowIndexing`, update the static robots tag in `src/index.html` and `public/robots.txt`, and create a sitemap using the production domain. No placeholder sitemap is included.

## Static deployment

Publish `dist/portfolio-app/browser/` and configure SPA fallback routing so direct requests to `/work/:slug` return `index.html`.

- **Netlify:** Build `npm run build`; publish `dist/portfolio-app/browser`. Add `/* /index.html 200` to `public/_redirects`.
- **Vercel:** Build `npm run build`; output `dist/portfolio-app/browser`; configure a rewrite to `/index.html` if required by the deployment preset.
- **Cloudflare Pages:** Build `npm run build`; output `dist/portfolio-app/browser`; confirm non-asset routes fall back to `index.html`.
- **Nginx:**
  ```nginx
  root /var/www/portfolio/browser;
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

## Latest verification

- Production build passed. Initial bundles: **384.30 kB raw / 105.78 kB estimated transfer**. Lazy Home route: **166.87 kB / 35.77 kB**; Three.js: **748.99 kB / 155.76 kB**.
- Unit tests: **13/13 passed** in Chrome Headless.
- Production-served browser QA: `1440×900`, `1280×800`, `768×1024`, `390×844`, and `360×780`; all 10 home sections rendered, with no horizontal overflow, broken images, console errors, page errors, or failed requests. Case-study and not-found routes, contact copy flow, architecture simulation, reduced-motion toggle, and mobile keyboard navigation were exercised.
- `npm audit --omit=dev`: **0 vulnerabilities**. Full development dependency audit: **11 advisories (10 moderate, 1 high)** remain in the Angular CLI/npm transitive toolchain; see [PRODUCTION_READINESS_AUDIT.md](./PRODUCTION_READINESS_AUDIT.md).
