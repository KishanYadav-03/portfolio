# Kishan Kumar Yadav — AI & Full-Stack Engineer Portfolio

An interactive, static-deployable Angular 19 portfolio built around a light tactile game aesthetic (**KY: Engineering Quest**), featuring a lazy-loaded Three.js 3D Neural Core with a playable orb-catcher mini-game, Lenis + GSAP scroll architecture, custom interactive SVG/CSS engineering visuals, dynamic project case studies, and an interactive system circuit lab.

---

## Tech Stack

- **Framework:** Angular 19 (Standalone Components, Signals, Lazy-Loaded Routes, Strict TypeScript)
- **Styling:** Centralized SCSS design token system + Tailwind CSS v4
- **3D & Motion:** Three.js (lazy-loaded with SVG/CSS fallback), GSAP + ScrollTrigger, Lenis smooth scroll, native CSS keyframes
- **Icons:** Lucide Angular (`lucide-angular`)
- **Typography:** Space Grotesk (display), Inter (body), JetBrains Mono (technical labels)

---

## Local Installation & Running

### Prerequisites

- Node.js (v20+ LTS or current environment Node v24)
- npm 10+

### Setup & Development Server

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

### Production Build

```bash
npm run build
```

Static production assets are emitted to `dist/portfolio-app/browser/`.

### Automated Unit Tests

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

---

## Content & Configuration Management

All portfolio content is decoupled from presentation components inside `src/app/data/`. Update these files without touching UI components:

| Content Area | File to Edit |
| :--- | :--- |
| Name, title, bio, photo URL, credibility strip, orbital skills | `src/app/data/profile.data.ts` |
| Services catalog & capabilities | `src/app/data/services.data.ts` |
| Featured projects & `/work/:slug` case studies | `src/app/data/projects.data.ts` |
| Technology stack categories & connections | `src/app/data/technologies.data.ts` |
| Industries, working process & engagement models | `src/app/data/industries.data.ts` |
| Video gallery items & embed URLs | `src/app/data/videos.data.ts` |
| Contact links, email recipient, SEO & feature flags | `src/app/data/site-config.data.ts` |

### Replacing Screenshots, Profile Photo, Videos & Contact Details

1. **Profile photo:** Place an optimized image (e.g., `src/assets/images/profile.webp`) and set `photoUrl: 'assets/images/profile.webp'` in `src/app/data/profile.data.ts`. Leaving `photoUrl` as `undefined` renders the monogram badge cleanly.
2. **Project screenshots & thumbnails:** Place screenshots inside `src/assets/projects/` and set `thumbnail`, `screenshots`, `architectureDiagram`, `githubUrl`, `liveDemoUrl`, `videoUrl`, or `verifiedPerformanceMetrics` on the corresponding project in `src/app/data/projects.data.ts`. Unconfigured optional fields are automatically hidden.
3. **Video walkthroughs:** Add YouTube unlisted links, permitted embed URLs, or MP4 links to `videoUrl` in `src/app/data/videos.data.ts`. Video players load lazily inside an accessible modal only when clicked.
4. **Contact links & email:** Set `contact.email`, `linkedinUrl`, `githubUrl`, `whatsappUrl`, or `meetingUrl` in `src/app/data/site-config.data.ts`. Unset links remain hidden.
5. **SEO & search indexing:**
   - Controlled sharing is enabled by default (`seo.allowIndexing: false` in `src/app/data/site-config.data.ts`, `noindex, nofollow` in `src/index.html`, and `Disallow: /` in `public/robots.txt`).
   - **Important:** `noindex` and `robots.txt` instruct search engines not to index the page, but **do not make a publicly hosted URL private**.
   - When ready for public indexing, set `allowIndexing: true`, update `seo.canonicalUrl`, update `<meta name="robots" content="index, follow">` in `src/index.html`, and update `public/robots.txt` and `public/sitemap.xml`.

---

## Static Hosting Deployment

Deploy the contents of `dist/portfolio-app/browser/` to any static host with SPA fallback routing configured so `/work/:slug` resolves to `index.html`:

- **Netlify:** Set build command `npm run build`, publish directory `dist/portfolio-app/browser`, and add a `_redirects` rule `/* /index.html 200` in `public/`.
- **Vercel:** Select Angular preset, build command `npm run build`, output directory `dist/portfolio-app/browser` (SPA rewrites automatically handled or via `vercel.json`).
- **Cloudflare Pages:** Build command `npm run build`, output directory `dist/portfolio-app/browser` (Cloudflare serves `index.html` fallback for non-asset routes automatically).
- **Nginx:**
  ```nginx
  root /var/www/portfolio/browser;
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

---

## Testing & Verification Summary

- **Production build (`ng build --configuration production`):** Passed with 0 errors and 0 warnings. Initial bundle size `367.02 kB` raw (`102.05 kB` estimated transfer), with Three.js, GSAP, ScrollTrigger, Lenis, Home page, and Case Study page cleanly code-split into lazy chunks.
- **Unit tests (`ng test --watch=false --browsers=ChromeHeadless`):** 9 of 9 specs passed (`AppComponent`, `PortfolioDataService`, `GameStateService`, `ContactSectionComponent`, `ArchitectureSectionComponent`, `VideoGallerySectionComponent`).
- **Headless Chrome visual & functional verification:** Verified across `1440x900`, `1280x800`, `768x1024`, `390x844`, and `360x780` viewports with zero console/runtime errors, zero horizontal overflow, verified `/work/ai-conversational-automation-platform` routing, architecture mode switching, RAG simulation output, and contact form validation.
  *(Note: Interactive `chrome_devtools` MCP session connection was unavailable because local desktop Chrome remote debugging was not active; headless Chrome CDP verification was executed directly as a practical fallback.)*
