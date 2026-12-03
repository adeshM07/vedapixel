# VedaPixel: Industrial-Grade Solutions Plan

Companion to `CODE_REVIEW.md` and `IMPROVEMENT_PLAN.md`. This document answers one question for every open problem in the latest review: **what is the production-grade way to fix it, how do we prove it is fixed, and what must the owner decide first?**

Baseline measured on branch `dev` (client/): 44 JS/JSX files, 12 TS/TSX files, 6 test files (24 tests), initial JS bundle 493 KB (166 KB gzip), `public/` 34 MB, `src/assets` 6 MB, 1039 arbitrary Tailwind values, 26 viewport-width checks, 47 `!important` in legacy CSS, 4 `alert()` calls, 6 `<h1>` on `/blogs`, 0 `<main>/<nav>/<footer>`.

---

## Progress

| Item | Status |
|---|---|
| 2.1 Mobile hero clip | Partly done: 19.4 MB to 5.6 MB (1.5 MB target not met) |
| 2.2 Forms (tier A) | Toasts and double-submit guard done; honeypot, rate limit and inline messages open |
| 2.3 Semantics | One h1 per page, main and desktop nav done; footer, skip link, focus styles open |
| 2.5 Hero hardening | Single signal, paused glows, tests done |
| 2.6 Responsive | Shared `useViewport` hook done (Footer still reads width once); breakpoint scale and visual regression open |
| 2.8 Large files | Contact forms extracted (ContactPage 875 to about 415 lines); Body open |
| 2.10 Dependencies | Unused `react-intersection-observer` removed; knip and audit gates open |
| 2.14 Observability | ErrorBoundary done; web vitals open |
| 2.4, 2.7, 2.9, 2.11-2.13 | Not started |

---

## 0. Ground rules (apply to every item below)

| Rule | Meaning |
|---|---|
| **Frozen values** | Apps Script URLs, GA ID, phone, WhatsApp, email and social links never change value. They may move place. `npm run verify:frozen` must pass on every PR. |
| **No design change without sign-off** | Fixes preserve pixels. Anything that alters appearance is listed under "Needs owner decision". |
| **Team section** | Untouched (component, popup, photos). |
| **Branching** | Work on `dev` via small PRs. Nothing is pushed to `main`; the owner merges. |
| **Commits** | Author `adeshM07`, no AI attribution lines. |
| **Proof, not claims** | Every item has acceptance criteria that CI or a script checks, not a reviewer's opinion. |

---

## 1. Priorities at a glance

| # | Problem | User impact | Effort | Phase |
|---|---|---|---|---|
| 1 | 20 MB mobile GIF | Critical (first paint on phones) | S | 1 |
| 2 | `alert()` on forms, no real success/failure state | High | S | 1 |
| 3 | 6 `<h1>` on Blogs, no `<main>/<nav>/<footer>` | High (a11y + SEO) | S-M | 1 |
| 4 | SEO base (canonical, OG, sitemap, prerender) | High | M | 2 |
| 5 | Hero hardening (double signal, offscreen CPU, Safari alpha) | Medium | S | 1 |
| 6 | Responsive system (26 ad-hoc checks) | High | M | 3 |
| 7 | Design-token migration (1039 arbitrary values) | Medium | L | 3-4 |
| 8 | Large files (`ContactPage` 861, `Body` 813) | Medium (maintainability) | M | 3 |
| 9 | Legacy `CSS/` (47 `!important`) | Medium | M-L | 4 |
| 10 | Unused/duplicate deps, supply chain | Low-Med | S | 1 |
| 11 | Test pyramid (6 files only) | High (safety net for all above) | M | 2 |
| 12 | Security headers, CSP, privacy/consent | High | M | 2 |
| 13 | CI/CD and governance | High | S-M | 1-2 |
| 14 | Observability | Medium | S-M | 2-3 |

Effort: S = under a day, M = 2-4 days, L = 1-2 weeks.

---

## 2. Solutions by problem

### 2.1 Mobile hero GIF (19.4 MB)

**Status: first step done.** The GIF is now re-encoded as animated WebP (`public/heroMobile.webp`, 5.6 MB, 1440x1024, quality 50, transparency kept, plays once, 8.04 s).

**Correction to the earlier draft of this section.** It proposed MP4/WebM video. The clip is **transparent** (the grid and glows show through it), so an H.264 MP4 would hide the background, and Safari does not play VP9 alpha. Animated WebP keeps alpha in all modern browsers.

**Still open: the 1.5 MB target is not met.** Thousands of moving cubes compress poorly. Options, each needing owner approval because they change how it looks or need tooling:
1. Halve the frame rate (about half the size, less smooth).
2. Re-export a lighter clip from the design source (fewer particles, shorter).
3. HEVC-alpha for Safari plus VP9-alpha for others (needs ffmpeg and real-device testing).
4. Show a static final frame on slow connections or reduced-motion.

The same Safari alpha question applies to the desktop clip `landscape.webm`: **verify on a real Mac or iPad.**

`gifMobile.gif` stays in `public/` only because the retired `framerFace.html` references it; delete both together (decision 8).

### 2.2 Forms: one submission pipeline, real feedback

**Problem.** `alert()` popups in `Contact.jsx` and `ContactPage.jsx`; Apps Script is called with `no-cors`, so the browser can never know whether the submit succeeded.

**Solution (tiered).**

*Tier A, no new infrastructure (do now):*
- One `useFormSubmit(endpointKey)` hook over the existing `services/forms.js`, returning `{ status: idle|submitting|success|error, submit, reset }`.
- Replace every `alert` with `react-hot-toast` (already installed and mounted in `App.jsx`) plus inline success/error text with `role="status"` / `role="alert"`.
- Disable the submit button while submitting (prevents double-posts), clear the form on success only.
- Add a hidden honeypot field and a minimum-fill-time check to cut bot spam.
- Add client rate limit (one submit per 30 s, `sessionStorage`).
- Keep validation in `lib/formValidation.js`; extend its tests.

*Tier B, true delivery confirmation (needs owner OK):*
- A Vercel serverless function `api/contact.js` (same Vercel account, no new vendor) validates, then forwards to the Apps Script URL held in an environment variable. Value unchanged, only its place moves. It can read the real response, return proper 4xx/5xx, and rate-limit by IP.
- CAPTCHA (Cloudflare Turnstile or hCaptcha) would be a **new third-party account**: not done without explicit approval.

**Acceptance.** No `alert(` in `src/`; tests cover idle → submitting → success, and → error; mocked-network tests never hit live endpoints; `verify:frozen` still passes.

### 2.3 Semantics and accessibility (WCAG 2.2 AA)

**Problem.** 6 `<h1>` on Blogs; no landmarks; only 4 `aria-` attributes; `outline: none` in 4 places; screen-reader users cannot navigate.

**Solution.**
1. **Landmarks in the layout shell**: `<header>` around the menu, `<nav aria-label="Primary">`, one `<main id="main">` around the routed content, and a footer landmark.
   - The footer is a `<div>` today by an earlier owner decision. Converting it is invisible visually but is *flagged below as needs OK*.
2. **Skip link** ("Skip to content") as the first focusable element, visible on focus.
3. **Heading outline**: exactly one `<h1>` per route (page title); blog card titles become `<h2>`/`<h3>`. Add a `<Heading level>` usage rule via the existing `Heading` primitive so levels are explicit.
4. **Focus**: remove `outline: none`; use `:focus-visible` rings from tokens (the `focus` token already meets 3:1).
5. **Forms**: every input has a `<label>` or `aria-label`; errors tied with `aria-describedby`; `aria-live` for submit results.
6. **Menu/accordions**: `aria-expanded`, `aria-controls`, Escape closes, focus returns to trigger.
7. **Motion**: global `prefers-reduced-motion` handling (marquees pause, auto-scroll off, hero static).
8. **Tooling**: add `eslint-plugin-jsx-a11y` (recommended set) and an `@axe-core/playwright` smoke test across the 6 routes.

**Acceptance.** axe: 0 serious/critical on all routes; lint a11y clean; manual keyboard-only walkthrough passes; Lighthouse Accessibility ≥ 95.

### 2.4 SEO and discoverability

**Problem.** Metadata sparse (one canonical/og match in `index.html`), sitemap missing `/blogs` and service pages, client-side rendering only, placeholder JSON-LD values previously found.

**Solution.**
1. A single `<Seo title description path image jsonLd />` component over `react-helmet-async` (already installed), used by **every** route, so no page can ship without metadata.
2. Canonical, Open Graph, Twitter Card and `Organization`/`LocalBusiness` JSON-LD generated from `config/site.js` (single source; values frozen).
3. **Sitemap generated at build** from the route table and `content/serviceInfo.js` slugs (`/services/:slug`), so it can never drift.
4. **Prerender** static HTML for public routes so crawlers get content without executing JS. Options in order of preference: `vite-react-ssg` (route-level SSG, keeps React Router), or a build-time prerender step. Either way, the Vercel catch-all rewrite stays.
5. Fix inconsistencies found in review: `sameAs` links differ between `index.html` and the footer; two phone numbers (…261 footer, …263 WhatsApp). **Owner must say which is correct**; values are frozen until then.
6. `robots.txt` references the sitemap; add `lang`, `theme-color`, and proper `404` status handling for unknown routes where the platform allows.

**Acceptance.** Lighthouse SEO ≥ 95; Rich Results Test passes; `curl` of each route returns real content in HTML; sitemap lists every route and service.

### 2.5 Hero hardening (new `HeroIntro` + `HeroBackground`)

| Issue | Fix |
|---|---|
| Intro-ended signal can fire twice on desktop (9 s timer and `ended` + 1 s) | Single guarded `signal()` using a `firedRef`; clear the other timer when one fires |
| Canvas `requestAnimationFrame` keeps running after the hero scrolls away, with a 60px CSS blur on top (GPU-heavy) | Pause rAF with `IntersectionObserver` and `document.visibilitychange`; resume on return |
| Random glows change every load; streaks ignore reduced-motion only in one path | Seedable RNG (`?seed=` for tests) ; reduced-motion renders a static frame |
| `heroGridData.js` is generated but has no generator in the repo | Commit the generator as `scripts/gen-hero-grid.mjs` with a README note; keep output file marked "generated" |
| Old `public/framerFace.html` (180 KB) still deployed, unused | Delete after the owner approves the new hero on `dev` and one release has passed |
| No tests | Unit-test the signal guard (fake timers), and a Playwright check that a hero exists on `/` and scroll advances after ~9 s |
| Safari VP9-alpha | See 2.1 |

**Acceptance.** Exactly one scroll animation per page load; CPU usage of the hero drops to ~0 when scrolled out; tests green.

### 2.6 Responsive system (single source of truth)

**Problem.** 26 `innerWidth` checks across files with mismatched breakpoints; designs rely on `vw` units; limit of 1600 px content width was only just added.

**Solution.**
1. **One breakpoint scale** declared in `styles/tokens.css` (`--breakpoint-*`) and mirrored in a typed constant `lib/breakpoints.ts`; no literal widths in components.
2. **One hook** `useMediaQuery(query)` (built on `matchMedia`, SSR-safe, `useSyncExternalStore`) and `useBreakpoint()`; delete all hand-rolled resize listeners.
3. Prefer **CSS over JS**: Tailwind breakpoint variants and **container queries** (`@container`) so components respond to their own width, not the window's.
4. **Layout primitives**: `Container` (max 1600 via `--container-max` token), `Section` (vertical rhythm), `Stack/Grid`. The 1600 px cap currently in `Base.jsx` moves into this token.
5. **Fluid type** with `clamp()` tokens in place of per-breakpoint font sizes.
6. Replace `h-screen` with `min-h-[100svh]/dvh` where mobile browser UI causes jumps.
7. **Visual regression** at fixed widths (375, 768, 1024, 1440, 1920, 2560) using the Playwright capture harness already built, with committed baselines and a PSNR/pixel threshold in CI.

**Acceptance.** Zero `innerWidth` outside `useMediaQuery`; no horizontal overflow at any listed width on any route (checked by script); visual diff within threshold.

### 2.7 Design-token migration

**Problem.** `tokens.css` exists and is tested, but 1039 arbitrary values (`text-[17px]`, `bg-[#101820]`) remain.

**Solution (ratchet, not big-bang).**
1. Codemod script maps the repeated literals to tokens (colours first, then spacing, then type), producing a PR per area; each PR is pixel-diffed.
2. ESLint rule (`eslint-plugin-tailwindcss` `no-arbitrary-value`, or a custom rule) set to **warn**, with a CI check that the count may only go down (`scripts/ratchet.mjs` stores the current number).
3. New code must use primitives (`Button`, `Card`, `Container`, `Heading`) and tokens; arbitrary values need an inline justification comment.

**Acceptance.** Arbitrary-value count trends to < 150 over phases 3-4; every colour used in UI exists as a token; contrast tests still pass.

### 2.8 Decomposing large files

| File | Approach |
|---|---|
| `ContactPage.jsx` (861) | Feature folder `features/contact/` with `CollaborateForm`, `CareerForm`, `ContactInfo`, `OfficeMap`, `useContactForms`; page file only composes |
| `Body.jsx` (813) | Extract per-section components. **The team section stays exactly as is** (owner rule); only surrounding sections move |
| `serviceInfo.js` (1166) | Data, acceptable; split per service (`content/services/<slug>.js`) and add a schema test (every service has title, summary, sections) |
| Lint guard | `max-lines` warning at 300 per file, `complexity` warning at 15, `eslint-plugin-boundaries` so `features/*` cannot import each other |

**Acceptance.** No component file > 300 lines (data exempt); a before/after DOM-text and screenshot diff per extraction proves no regression.

### 2.9 Legacy `CSS/` folder

Owner has said "do not touch yet". When the owner approves:
1. Inventory selectors per file; map each to its single owning component.
2. Migrate to **CSS Modules** or Tailwind utilities component by component, deleting the global file when empty.
3. `stylelint` with `declaration-no-important` as a ratchet (47 → 0).
4. Keyframes consolidated into one `animations.css`.

**Acceptance.** 8 global files → 0; no style collision possible between components; visual regression clean.

### 2.10 Dependencies and supply chain

- Remove `react-intersection-observer` (0 imports). Keep `clsx` + `tailwind-merge` + `class-variance-authority` only while the `ui/` primitives use them (they do, through `cn`).
- Add **knip** to find unused files, exports and dependencies in CI.
- `npm audit --omit=dev --audit-level=high` as a CI gate; **Dependabot/Renovate** weekly grouped updates.
- Lockfile enforced (`npm ci`), `engines` set (Node 22 already in `.nvmrc`).
- Add **gitleaks** secret scanning (pre-commit and CI). Note: the frozen Apps Script URLs and GA ID are intentionally public-by-design values, so the scanner allowlists them in `.gitleaks.toml`.

### 2.11 Test pyramid

| Layer | Tooling | Scope | Gate |
|---|---|---|---|
| Unit | Vitest | `lib/`, `services/`, `hooks/`, form validation | coverage ratchet |
| Component | Testing Library | `ui/` primitives, `Menu`, `HeroIntro`, form components | required |
| E2E smoke | Playwright | 6 routes load, nav works, side-nav centers sections, forms with **mocked** network | required on PR |
| Visual | Playwright screenshots | 6 routes × 6 widths | threshold gate |
| A11y | `@axe-core/playwright` | every route | 0 serious/critical |
| Performance | Lighthouse CI | `/`, `/services`, `/contactus` | budgets below |

Coverage starts as a floor equal to today's number and only goes up. Tests never call live endpoints.

### 2.12 Security, headers, privacy

1. **`vercel.json` headers**: `Content-Security-Policy` (allow only self, Google Analytics, Google Fonts, Maps, the Apps Script origin), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic/geolocation off), `frame-ancestors 'none'`. Start the CSP in **report-only** mode, fix violations, then enforce.
2. **Third-party scripts**: Font Awesome/Google Fonts/GA loaded with `preconnect` + `font-display: swap`; self-host fonts so the CSP and privacy are simpler.
3. **Privacy**: GA currently loads without a consent step. Add a minimal consent banner (consent mode v2: analytics denied by default) if the audience includes the EU/UK/India (DPDP). **Needs owner decision.**
4. **Form abuse**: see 2.2 (honeypot, rate limit, optional server proxy).
5. **No secrets in repo**: `.env*` in `.gitignore`; typed env access via `config/env.ts`.

### 2.13 CI/CD and governance

- Required checks on PRs into `main`: lint, typecheck, test, `verify:frozen`, build, axe, Lighthouse CI, knip, audit, bundle-size.
- **Bundle budget**: initial JS ≤ 170 KB gzip (today 166 KB), per-route chunks ≤ 60 KB gzip; fail PRs that exceed.
- **Media budget**: script fails if any file in `public/` exceeds 1.5 MB (hero clips explicitly allow-listed with their size).
- Branch protection on `main` (owner-configured): PR required, status checks, no force-push.
- `husky` + `lint-staged` (eslint --fix on staged files), `commitlint` (conventional commits), PR template with a "frozen values / design unchanged" checklist, `CODEOWNERS`.
- **Preview deploys** on every PR (Vercel does this already); Lighthouse CI runs against the preview URL.
- Short **ADRs** in `docs/adr/` for each architectural decision (max width 1600, token ratchet, SSG choice).

### 2.14 Observability

- **Real-user Core Web Vitals** via the `web-vitals` package sent as GA events (no new vendor).
- Top-level **ErrorBoundary** (none today) with a friendly fallback and a GA `exception` event; route-level boundaries for lazy routes.
- Optional: Sentry for stack traces would be a **new third-party account**: only with explicit approval.
- Form funnel events (view → start → submit → success/error) so lead loss is measurable.

---

## 3. Performance budgets (the numbers that define "done")

| Metric | Budget |
|---|---|
| LCP (mobile, Slow 4G) | < 2.5 s |
| CLS | < 0.1 |
| INP | < 200 ms |
| Initial JS (gzip) | ≤ 170 KB |
| Hero media on mobile | ≤ 1.5 MB |
| Any single image on a page | ≤ 200 KB, AVIF/WebP, explicit `width`/`height`, `loading="lazy"` below the fold |
| Lighthouse | Performance ≥ 85 (mobile), Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95 |

Image pipeline for the 6 MB in `src/assets`: `vite-imagetools` (or a one-off script) to emit AVIF + WebP at 1x/2x with `srcset`, replacing PNGs without changing displayed size.

---

## 4. Roadmap

| Phase | Theme | Items | Exit criteria |
|---|---|---|---|
| **1. Quick wins** (≈1 week) | Visible pain, zero design change | 2.1 GIF → video, 2.2-A forms, 2.3 `<h1>`/landmarks/skip link, 2.5 hero guards, 2.10 deps cleanup, 2.13 husky/commitlint/PR template | No `alert`, one `<h1>` per route, mobile hero ≤ 1.5 MB, all current checks green |
| **2. Safety net** (≈1-2 weeks) | Make later changes safe | 2.11 test pyramid, 2.13 CI gates + budgets, 2.4 SEO component + sitemap + prerender, 2.12 headers (report-only) + consent decision, 2.14 vitals + ErrorBoundary | CI blocks regressions; Lighthouse SEO ≥ 95; axe clean |
| **3. Structure** (≈2 weeks) | Maintainability | 2.6 responsive system, 2.8 file decomposition, 2.7 token migration (colours/spacing) | `innerWidth` only in `useMediaQuery`; no file > 300 lines; arbitrary values < 500 |
| **4. Debt** (≈2-3 weeks) | Long tail | 2.9 `CSS/` retirement, 2.7 rest of tokens, 2.12 CSP enforced, 2.2-B server proxy if approved | 0 global CSS, 47 → 0 `!important`, arbitrary < 150 |
| **5. Sustain** | Keep it clean | Dependabot, ADRs, quarterly dependency/perf audit, visual-baseline refresh | Budgets enforced indefinitely |

Each phase ships as a series of small PRs from `dev`; every PR carries before/after evidence (screenshots, DOM-text diff, `verify:frozen`).

---

## 5. Decisions needed from the owner

| # | Question | Why it matters |
|---|---|---|
| 1 | Convert the footer `<div>` to `<footer>` (invisible change)? | Landmarks, a11y and SEO. Earlier answer was "leave as div". |
| 2 | Which phone number is correct: …261 (footer) or …263 (WhatsApp)? Which `sameAs` list is right? | Frozen until you decide; affects SEO structured data. |
| 3 | Approve Tier-B form proxy (Vercel function, same account)? | Real delivery confirmation. No new vendor. |
| 4 | Approve a CAPTCHA vendor (new account) or stay on honeypot + rate limit? | Spam protection vs. new third-party. |
| 5 | Add a cookie/consent banner for GA? | Legal exposure vs. a new UI element (design change). |
| 6 | May we start retiring the legacy `CSS/` folder? | Earlier answer was "not now". |
| 7 | Approve Sentry (new account) or stay with GA-only error events? | Debuggability vs. new vendor. |
| 8 | Delete `public/framerFace.html` once the React hero is approved? | Removes 180 KB and a third-party Framer dependency. |
| 9 | Keep the 1600 px content cap (matches Amazon's measured cap)? | Currently implemented and uncommitted. |

---

## 6. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Refactors silently change visuals | Visual-regression gate at 6 widths; PSNR threshold; per-PR screenshots |
| Frozen values drift while moving config | `verify:frozen` hashes in CI; endpoints only in `config/site.js` |
| Prerender/SSG breaks `window`-dependent code | Guard browser APIs (`useMediaQuery`, hero) behind effects; run E2E against the prerendered build |
| CSP blocks Maps/GA/Fonts | Report-only first; allow-list verified against real network log |
| VP9-alpha video fails on Safari | Real-device test; HEVC-alpha or poster fallback (2.1) |
| Big-bang migrations stall | Ratchets and small PRs; every phase independently shippable |

---

## 7. Definition of Done (per PR)

1. `npm run lint`, `npm run typecheck`, `npm test`, `npm run verify:frozen`, `npm run build` pass.
2. No design change unless the PR is labelled and approved; screenshots attached.
3. New code uses tokens and primitives; no new `alert`, `innerWidth`, arbitrary value without justification, or `!important`.
4. Accessibility checked (axe + keyboard) for any UI touched.
5. Bundle and media budgets unchanged or improved.
6. Opened against `dev`, merged to `main` only by the owner.
