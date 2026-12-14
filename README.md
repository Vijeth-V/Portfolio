# Vijeth Portfolio

Personal portfolio of Vijeth Venkatesha, built with **Angular 22** (standalone components, signals,
zoneless change detection) and **prerendered** to static HTML so search engines and link previews
see the full page.

## Requirements

Node **26 LTS** (see `.nvmrc`). With nvm: `nvm use`.

## Commands

```bash
npm install
npm start                  # dev server at http://localhost:4200 (analytics off)
npm run build              # prerendered production build -> dist/vijeth-portfolio/browser
npm test -- --watch=false  # unit tests (Vitest)
```

## Deploying (Netlify)

`netlify.toml` already sets the build command, publish folder, Node version and cache and security
headers. Connect the repo in Netlify and it deploys on every push. `public/404.html` is used for unknown URLs.

## Editing content

- All copy: `src/app/data/portfolio.data.ts`
- Resume link: `PROFILE.resume` in the same file. It points at the Google Drive PDF; to update the resume,
  open the file in Drive → File information → Manage versions → Upload new version (keeps the same link)
- Photo: `public/assets/profile-600|1000.(jpg|webp)`; share card: `public/assets/og-image.png` (1200×630)

## Site address

The live URL `https://vijeth-portfolio.netlify.app` appears in `src/index.html` (canonical, share tags,
structured data), `public/robots.txt`, `public/sitemap.xml` and `siteUrl` in `src/environments/`.
Update all of them if you move to a custom domain.

## Google Analytics 4

Set `gaMeasurementId` in `src/environments/environment.ts` (production only) to your GA4 ID (`G-…`).
Analytics never loads in `ng serve` or during prerendering. GA4's enhanced measurement records page
views, scrolls, outbound clicks and resume downloads; a successful contact-form send is recorded as
`generate_lead`.

## Contact form (EmailJS)

IDs live in `src/environments/`. EmailJS is loaded only when someone sends a message.
Template variables: `name`, `email`, `message`.

## Structure

- `src/styles.scss`: global design tokens (dark/light themes), typography, shared utilities
- `src/app/sections/`: nav, hero, about, experience, projects, skills, contact, footer (each with scoped styles)
- `src/app/shared/`: theme, analytics, scroll-reveal directive, inline SVG icons
- `src/environments/`: `environment.ts` (production) and `environment.development.ts` (ng serve)

## Security

- **Content-Security-Policy:** `npm run build` runs `scripts/generate-csp.mjs`, which writes
  `dist/vijeth-portfolio/browser/_headers` for Netlify. Only the site's own scripts (inline ones pinned by
  SHA-256 hash), Google Analytics and EmailJS are allowed; anything injected is blocked. If you add a new
  third-party service, add its domain in that script.
- **Other headers** (`netlify.toml`): HSTS, no framing (clickjacking), no MIME sniffing, strict referrer,
  cross-origin opener isolation, browser features (camera, mic, location, payment) disabled.
- **Contact form:** input length limits, control-character stripping, hidden honeypot field, a 3-second
  minimum fill time, and one message per visitor per minute (EmailJS `limitRate`).
- **No secrets in this repo.** The EmailJS and GA IDs are public by design. Never commit `.env` files or
  server keys (e.g. a reCAPTCHA *secret*).
