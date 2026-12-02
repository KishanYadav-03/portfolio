# Production Readiness Audit

**Audit date:** 2026-12-02  
**Repository:** `KishanYadav-03/portfolio`  
**Result:** Production build and focused browser checks pass. The application is technically deployable as a static SPA, but public launch still requires owner content/contact/SEO configuration and resolution or acceptance of the development-toolchain advisories listed below.

## Executive summary

The portfolio now builds with Angular 21 and the modern Angular application builder. Automated tests pass, production dependencies have no reported npm advisories, and the optimized build was served and exercised in Headless Chrome. No console errors, failed network requests, missing images, or horizontal overflow were observed at the tested viewport sizes.

The contact form deliberately does not pretend to send enquiries: with no recipient configured, email submission is disabled and the form offers a copy-summary path. Search indexing remains disabled and there is no canonical host or sitemap. These defaults must be reviewed before launch.

## Issues identified and fixed

| Area | Finding | Resolution |
| --- | --- | --- |
| Framework/tooling | Project was on Angular 19 and the legacy builder; direct GSAP and Angular animation/runtime dependencies were unnecessary. | Migrated to Angular 21.2 and `@angular/build`; removed direct `gsap`, `@angular/animations`, and `@angular/platform-browser-dynamic` dependencies. Updated the lockfile and migrated to the supported application builder. |
| Privacy | A personal WhatsApp number was present in the public configuration. | Removed the number and default WhatsApp link. Phone, email, and other personal channels remain unset unless the owner configures them. |
| Claims and demos | Unverified experience/performance claims and demo-like project content could read as measured production results. | Removed the specific experience/system-count claims, framed project benefits as potential outcomes, marked mockups as illustrative/simulated, and labeled the architecture flow as a local simulation with no AI/backend request. Removed unconfigured placeholder video entries. |
| Contact UX | The form could imply email delivery despite having no recipient; its introductory copy also described unavailable email/WhatsApp paths. | Email action now stays disabled until an email is configured. Copy-summary remains available, and channel guidance reflects the actual configuration. Validation errors and clipboard status are announced accessibly. |
| SEO | A sitemap referenced an example domain while indexing was disabled. | Removed the placeholder sitemap. `noindex, nofollow`, `Disallow: /`, and the absent canonical URL remain intentional until a real public domain is supplied. |
| Lifecycle/resource cleanup | Long-lived listeners, observers, timers, subscriptions, and WebGL resources need deterministic cleanup. | Verified cleanup paths for router subscriptions, scroll/motion listeners, intersection observers, component timers, animation frames, Three.js geometries/materials/renderer, and video-modal focus. |
| Accessibility | Mobile navigation and enquiry feedback needed keyboard/focus behavior and clearer associations. | Added focus entry/trapping/restore and Escape handling to the mobile drawer; added input error associations, skip targets, mode-button state, and accessible dialog focus handling. |
| Reduced motion | Motion preferences needed to affect scrolling, reveal transitions, and the 3D hero. | Honors reduced motion on startup and when the preference changes; Lenis is disabled/destroyed, CSS transitions are reduced, and the 3D canvas switches to a static SVG fallback. |
| Runtime resilience | Project thumbnails and external video sources could fail or be unsafe. | Added illustrative image fallbacks and restricted video embeds/media to approved HTTPS providers or same-origin direct media. |
| Documentation | README referred to Angular 19, GSAP, a sitemap, and obsolete test/build metrics. | Rewrote setup, configuration, deployment, and verification guidance for the current project. |

## Architecture, reliability, and security notes

- Angular uses standalone components, strict TypeScript configuration, signals, and lazy-loaded home/case-study routes. The Three.js module is dynamically loaded rather than included in the initial bundle.
- Targeted lifecycle review found cleanup for the app's long-lived observers, event handlers, timers, subscriptions, animation frames, and WebGL resources. No broad catch-and-ignore patterns were added; initialization failure falls back to the static hero.
- No matching API-key/private-key patterns were found by a targeted scan of `src/` and `public/`. This is not a full secret-history scan. No employer datasets or server credentials are required by the static app.
- The architecture trace is a client-side visual simulation. It made no API requests in browser testing. No AI feature is connected to a live model.
- The video gallery is intentionally not mounted on the home page and `VIDEOS_DATA` is empty until real, approved video metadata is supplied.
- The application has no server-side rendering or enquiry backend. Route metadata is updated client-side; crawlers that do not execute JavaScript may not receive route-specific metadata.

## Browser and accessibility verification

The optimized production configuration was served locally at `http://localhost:4303/` and tested in Headless Chrome 158.0.0.0 at:

| Viewport | Home sections | Horizontal overflow | Broken images |
| --- | ---: | --- | ---: |
| 1440 × 900 | 10 | No | 0 |
| 1280 × 800 | 10 | No | 0 |
| 768 × 1024 | 10 | No | 0 |
| 390 × 844 | 10 | No | 0 |
| 360 × 780 | 10 | No | 0 |

Additional checks:

- No browser console errors, uncaught page errors, or failed requests were recorded during the production home-page/responsive pass.
- The valid `/work/ai-conversational-automation-platform` case study rendered; an unknown case-study slug showed the not-found page.
- Architecture mode switching and the RAG flow animation completed. The flow disclosed that it was local-only, and no `/api/` or `/v1/` request was made.
- The contact form validated required fields, displayed the unconfigured-recipient state, and copied a completed summary. It did not send the enquiry to a server.
- Mobile navigation received focus on open, trapped focus at both ends, closed with Escape, and restored focus to its trigger.
- Toggling reduced motion removed the WebGL canvas and showed the SVG fallback; restoring motion reinitialized the canvas.
- Desktop and mobile production screenshots were captured during the review. Browser testing was manual/Playwright-based; no automated accessibility scanner or cross-browser suite is configured.

**Browser support limitation:** Only Headless Chrome was exercised in this audit. Verify Safari, Firefox, iOS Safari, and Android Chrome on real or representative devices before making a broad compatibility claim.

## Performance measurements

Angular production-build output (raw bytes and Angular's estimated transfer size):

| Chunk | Raw | Estimated transfer |
| --- | ---: | ---: |
| Initial application bundles | 384.30 kB | 105.78 kB |
| Lazy home route | 166.87 kB | 35.77 kB |
| Lazy Three.js module | 748.99 kB | 155.76 kB |
| Lazy case-study route | 16.42 kB | 4.49 kB |

The Three.js payload is sizeable, but it is lazy-loaded and replaced with a static illustration under reduced motion or when WebGL initialization fails. Angular's transfer numbers are build estimates, not measured network bytes. Lighthouse, Core Web Vitals, low-end-device CPU/GPU, and production-host latency were not measured; no numeric runtime performance claim should be made from this audit.

## Dependencies and vulnerability status

- `npm audit --omit=dev`: **0 vulnerabilities**.
- Full `npm audit`: **11 development-toolchain advisories** (**10 moderate, 1 high**), within the Angular CLI/npm transitive dependency graph (`pacote`/sigstore, `minimatch`, and `tar`). These packages are not in the production dependency set.
- `npm audit fix` did not clear the remaining findings. The configured package registry did not expose a compatible patched tar 7.x release, while available newer major/transitive versions are outside the installed Angular CLI dependency ranges. No forced overrides were applied because they could destabilize the Angular CLI. Re-audit and update the CLI/toolchain when compatible patched versions are available.
- Build and npm commands emitted an environment warning that `NODE_TLS_REJECT_UNAUTHORIZED=0` disables TLS certificate verification. This setting is external to the repository; remove it from developer/CI environments and keep certificate validation enabled for registry and production HTTPS requests.

## Build and automated test results

| Check | Command | Result |
| --- | --- | --- |
| Unit tests | `npm test -- --watch=false --browsers=ChromeHeadless` | **Passed: 13/13** |
| Production build | `npm run build` | **Passed**; no Angular compilation or bundle-budget errors |
| Production dependency audit | `npm audit --omit=dev` | **Passed: 0 advisories** |
| Full dependency audit | `npm audit` | **11 development-only advisories remain** |

The test suite covers application/data/game services, contact validation/configuration, architecture simulation, video URL handling, and project image fallback. Automated end-to-end, visual-regression, accessibility-scanner, and cross-browser suites are not configured.

## Remaining launch tasks and limitations

1. Configure and verify a real enquiry destination in `src/app/data/site-config.data.ts`. Until then, email submission is disabled and copying the enquiry summary is the only form workflow.
2. Verify that every first-person project-contribution, availability, service, and technology claim accurately reflects the owner's experience. This repository cannot independently substantiate those statements; no client or performance metrics should be inferred from illustrative mockups.
3. Supply the real production domain, canonical URL, public indexing policy, robots rules, and a valid sitemap before enabling search indexing. `noindex` and `robots.txt` are not access control.
4. Add only real, approved walkthrough videos. The gallery is currently absent from the page.
5. Revisit the 11 development dependency advisories when compatible patched toolchain releases are available.
6. Measure Web Vitals/Lighthouse and check supported browsers/devices on the actual deployment host.
7. Keep TLS certificate verification enabled in local and CI environments.

## Deployment instructions

1. Use Node.js 20.19+, 22.12+, or 24+ with npm 10+.
2. Install from the lockfile and build:
   ```bash
   npm ci
   npm run build
   ```
3. Publish `dist/portfolio-app/browser/` to a static host. Configure SPA fallback so direct requests to `/work/:slug` serve `index.html`.
4. Keep indexing disabled until the real domain and metadata are configured. Do not treat `noindex` as a privacy control.

The README lists host-specific deployment examples, including Netlify, Vercel, Cloudflare Pages, and Nginx.

## Content customization

- Edit profile and biography in `src/app/data/profile.data.ts`.
- Edit services, projects/case studies, technologies, industries, process, and engagement content in their corresponding `src/app/data/*.data.ts` files.
- Add optimized images under `src/assets/` and update data references. Missing project images fall back to an illustrative mockup.
- Configure real contact channels, SEO metadata, and feature flags in `src/app/data/site-config.data.ts`.
- `src/app/data/videos.data.ts` starts empty. Add verified video metadata and an approved URL, then intentionally wire the optional component into the home page.
- Only publish measured performance claims when the measurement method and result can be substantiated.
