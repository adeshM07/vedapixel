# VedaPixel website

Marketing site for VedaPixel: React 18 + Vite + Tailwind CSS v4 + framer-motion + react-router.
It is a static single-page app deployed on Vercel. There is no backend in this repo: the contact,
collaborate and career forms post straight to Google Apps Script web apps.

## Getting started

Requirements: Node 20+ and npm.

```bash
npm ci            # install exactly what package-lock.json pins
npm run dev       # dev server (exposed on your network, see package.json)
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
npm run typecheck # TypeScript (new code is .ts/.tsx; existing .jsx is not type-checked yet)
npm test           # Vitest unit/component tests
npm run verify:frozen   # fails if a credential/endpoint/contact value changed
```

## Routes

| Path | Page |
|---|---|
| `/` | Home (hero + sections) |
| `/about` | About |
| `/services` | Services |
| `/serviceInfo` | Service detail (selected via router state from the services pages) |
| `/contactus` | Contact / collaborate / careers |
| `/faqs` | FAQs |
| `/blogs` | Blogs |

## Project layout

```
src/
  main.jsx, App.jsx        entry, providers, toaster
  pages/                   one file per route (+ NotFound)
  layout/                  app shell: Base, LandingPage (routes), Menu, Footer, WhatsAppFloat, ScrollToTop
  features/home/           home-page sections: Body, Face (hero), Contact, Industries, marquees
  components/ui/           typed design-system primitives (Button, Card, Container, Heading)
  components/common/       small shared components
  content/                 page copy and data (services, FAQs, process, marquees, ...)
  hooks/                   reusable React hooks
  services/                network calls (form submissions)
  lib/                     pure helpers (cn, validation, contrast)
  styles/tokens.css        design tokens (colours, radius, z-index, motion)
  config/site.js           endpoints, GA id, contact/social links (single source)
  CSS/                     per-component stylesheets (legacy)
  assets/                  imported images/fonts
public/                    static files served as-is (logo, robots, sitemap, hero media)
scripts/verify-frozen-values.mjs   guard for the values in src/config/site.js
```

## Important: frozen values

`src/config/site.js` holds the Google Apps Script form endpoints, the Google Analytics id and the
public contact/social links. Their **values must not change** without a deliberate decision.
`npm run verify:frozen` compares them to recorded hashes and also checks that `index.html` still
contains the GA id and that no endpoint literal lives outside the config. Run it before every PR.

## Forms

Forms send a `POST` to the endpoints in `src/config/site.js`. The contact form uses
`mode: "no-cors"`, so the browser cannot read the response and success is not confirmed
server-side. Do not change the request format without updating the Apps Script receiver.

## Deployment

Vercel builds `npm run build` and serves `dist/`. `vercel.json` rewrites unknown paths to the SPA
and sets the WebM content type. Pushing a branch creates a preview deployment: check it on a
phone before merging.

## Contributing

- Branch from `main`, one topic per branch, small commits.
- Before opening a PR: `npm run lint` (no new errors), `npm run build`, `npm run verify:frozen`.
- Formatting: `.editorconfig` and `.prettierrc` are provided; format only the files you touch.
- Environment files (`.env*`) are git-ignored; do not commit secrets.

## Known issues / roadmap

See `CODE_REVIEW.md` (audit) and `IMPROVEMENT_PLAN.md` (phased renewal plan) in the repo root.
