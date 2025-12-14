# WiseApps AI Marketing Site

Single-page marketing site built with React + Vite for the WiseApps AI studio. It highlights GPT Refine for Slack, Revolve Soft’s Google Play and App Store portfolios, and the team.

## Stack
- React 18 with Vite
- TailwindCSS for styling
- Framer Motion for animations
- React Router (single route with hash-based section navigation)
- i18n via a simple translation map (English and Turkish)

## Getting Started
```bash
npm install
npm run dev
```
Then open the dev server URL printed in the terminal (default: `http://localhost:5173`).

## Build
```bash
npm run build
```
Assets output to `dist/`. Use any static host (e.g., Vercel, Netlify, S3) to serve the built site.

## Content Management
- Project cards and links live in `src/i18n/translations.js` under `projects.items`.
- Team member names, roles, and photos are also in `src/i18n/translations.js`.
- SEO meta tags and structured data are defined in `index.html`.

## Sections
- Hero, About, Projects, Team, CTA, Footer.
- Header links use hash anchors (`/#about`, `/#work`, etc.) for smooth scrolling.

## Notes
- Dark mode is supported via theme toggle in context.
- Images use remote Unsplash placeholders; replace with branded assets before launch.
