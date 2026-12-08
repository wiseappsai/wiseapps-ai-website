# WiseApps AI Marketing Site

Corporate single-page site for WiseApps AI. It lists the company's Android apps published on Google Play (as Revolve Soft), each linking to its store page.

## Stack
- React 19 with Vite 7 (needs Node 20.19+ or 22.12+)
- TailwindCSS for styling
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
- Apps: `src/data/apps.js` (order, names, summaries, facts) and icons in `public/apps/`. When an app is added or removed, also update the JSON-LD list in `index.html` and the app count and download figure in `src/i18n/translations.js`.
- Company text, team and contact: `src/i18n/translations.js` (English and Turkish).
- SEO meta tags and structured data: `index.html`.

## Sections
- Hero, Apps, Company (with Team), Contact, Footer.
- Header links use hash anchors (`/#work`, `/#about`, `/#contact`).
- Dark mode follows the system until the visitor picks one; language follows the browser until the visitor picks one.
