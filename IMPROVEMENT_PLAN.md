# VedaPixel: Renewal & Improvement Plan

**Audience:** Engineering lead / Boss (sections 0-2, 14-16) and the delivery team (sections 3-13)
**Companion document:** `CODE_REVIEW.md` (the audit this plan answers; finding IDs like B1 refer to it)
**Principle:** *Renew, don't rewrite.* The site stays live and keeps looking the way the client likes. We replace the engineering underneath it in small, reversible, verified steps (the "strangler" approach).

---

## 0. The pitch (one page)

### The situation
VedaPixel's website is visually strong, but it was built as a fast prototype. The audit found:

| Today | Consequence for the business |
|---|---|
| ~107 MB of media; no code splitting; six font families + icon CDN | Slow on mobile 4G → visitors leave, Google ranks us lower |
| `/faqs` crashes; forms say "success" even when they fail; newsletter box does nothing | **Lost leads and a broken first impression**, silently |
| Meta tags, canonical and Open Graph are in a commented-out block; placeholder phone/address in structured data | Poor search snippets and link previews; looks unfinished to Google |
| Three 1,000-1,500-line components; 30 hex colors; 48 font sizes; 3 copy-pasted marquees | Every change is slow and risky; new developers need weeks to be productive |
| Keyboard focus removed, no landmarks, no form labels | Accessibility lawsuits/tender disqualification risk; excludes users |
| No tests, no CI, stock lint rules | Nothing stops the next regression from shipping |

### The offer
A **10-week, 6-phase renewal** that delivers, in this order:

1. **Week 1: Stabilise.** Every user-visible bug fixed, bleeding stopped, nothing redesigned.
2. **Weeks 2-3: Slim down.** 107 MB → under 5 MB first load. Faster than any competitor's agency site.
3. **Weeks 3-6: Design system + architecture.** One source of truth for colors, type, spacing, motion; a component library; clean layers.
4. **Weeks 6-8: Quality.** Accessibility to WCAG 2.2 AA, per-page SEO + prerendering, consent-aware analytics.
5. **Weeks 8-10: Guardrails.** Tests, CI, performance budgets, docs, so it stays good.

### What the client gets
- **Faster site → more enquiries.** Target Lighthouse mobile ≥ 90, LCP < 2.5 s.
- **Every service gets its own indexable URL** (`/services/web-development`, …): 12 new landing pages that can rank.
- **Content edits in minutes**, not code changes (services, FAQs, team, blogs live in data files, CMS-ready).
- **A reusable design system**: new pages/campaigns built in a day, not a week, and visually consistent by construction.
- **Lower cost of ownership**: no dead code, automated checks, onboarding in a day.
- **Safe delivery**: visual-regression snapshots mean "looks identical" is *proven*, not promised.

### What we are *not* doing
Not a visual redesign; not a framework migration for its own sake; not a big-bang rewrite. Each phase ships to production independently and can be rolled back.

---

## 0.5 Safety contract: nothing breaks, nothing sensitive changes (overrides everything below)

This section **wins over any later section** that seems to conflict with it.

### A. Credential and link VALUES are frozen (their LOCATION may move)
**Where a value lives may change** (hard-coded in a component → `.env` / `content/site.ts` / a config module). **The value itself stays byte-for-byte identical** in every phase. We do not rotate, replace, regenerate, re-point to a different account/deployment, shorten, re-encode or "clean up" any of them:

| Frozen item | Where it lives today | Rule |
|---|---|---|
| Google Apps Script endpoints (contact/collaborate + career) | `Contact.jsx`, `ContactPage.jsx` | Same URLs, same request shape (method, fields, `FormData`/body, `no-cors` behavior). |
| Google Analytics ID (`G-…`) | `index.html`, `AnalyticsTracker.jsx` | Same ID, same property. |
| Phone / WhatsApp numbers, email, social links | `Footer.jsx`, `WhatsAppFloat.jsx`, `index.html` | Same values. The two different phone numbers (…261 vs …263) are **reported to the client, not "fixed"** by us. |
| Domain, canonical host, existing public URLs | `sitemap.xml`, `robots.txt`, routes | Not changed without client approval. |
| Hosting/deploy settings (Vercel project, root dir, env vars, domain) | Vercel | Not touched. |

- **Moving values is allowed and encouraged** (e.g. Apps Script URLs and GA ID → `VITE_*` env vars; phone/email/social links → one `content/site.ts`). Rules for a safe move: (1) copy-paste the exact value, never retype; (2) set the identical env value in Vercel (all environments) *before* deploying the code that reads it; (3) keep a code fallback to the old value until the preview proves the env path works; (4) a CI test asserts the resolved values equal the recorded originals (see D).
- Credentials are never printed into docs, logs, PR descriptions or commits. This plan and `CODE_REVIEW.md` reference them by file and line only.
- No new third-party account, key or service is introduced without written approval (this affects Sentry, Turnstile/reCAPTCHA, a serverless form proxy, a CMS).

### B. "Do not break production" rules
1. **Visual baseline first (Phase 0).** Screenshots of every route at 5 breakpoints are committed before any change. A PR that changes pixels must say why, and a human must approve the diff.
2. **One small change per PR; every PR gets a Vercel preview** that is checked on a real phone before merging.
3. **Behavior-preserving first, improvements second.** Each refactor PR is "move/extract with identical output" (verified by snapshots + e2e). Behavior changes are separate PRs with their own approval.
4. **Characterisation tests before refactoring risky areas** (forms, routing, menu, scroll behavior): write a test that records current behavior, refactor, confirm it still passes.
5. **Old and new run side by side** (strangler). The old component is deleted only after the new one has been live and verified.
6. **Forms get a smoke test on every deploy** (request interception in CI proving the same endpoint and payload; a live test submission only if the client agrees to a clearly labeled test row). Zero lost leads is the top metric.
7. **URL stability:** every existing URL keeps working (redirect, never 404). The current catch-all `vercel.json` rewrite stays until prerendering is proven, and we only add rules, never remove.
8. **Rollback is one click:** Vercel instant rollback to the previous deployment; each PR is revertible alone.
9. **No big-bang merges, no Friday-evening deploys, no history rewrites** (see below).
10. **Stop rule:** if a visual diff, e2e test or Lighthouse budget regresses and the cause isn't understood within the hour, revert and investigate on a branch.

### C. Plan items downgraded or removed because of this contract

| Earlier proposal | New status |
|---|---|
| New serverless form proxy, Turnstile/reCAPTCHA | **Deferred.** Keep the existing Apps Script call exactly. Spam protection that needs a new account or endpoint is offered as an *optional later phase* with the client's approval. A client-side honeypot field (no new service) is allowed. |
| Change `no-cors` handling / real success detection | **Do not change the request.** Apps Script doesn't send CORS headers, so the response stays opaque. We only improve what the user sees (inline validation, disabled-while-sending, a neutral "sent" message) and fix the Enter-key reload. |
| Move endpoints and GA ID to `VITE_*` env vars | **Allowed** (location only). Values copied exactly, Vercel env set first, fallback kept until verified (see A). |
| Remove Framer iframe hero, ~90 MB media, scroll-jack | **Not in the safe path.** The hero stays as is. Phase 1 only optimizes files *after* a reference check proves they are unused (e.g. GIFs not referenced by `framerFace.html` or any import). Any hero change is a separate, opt-in project with a side-by-side demo and client sign-off. |
| Purge binaries from git history (`git filter-repo`, force-push) | **Removed.** History is not rewritten. We simply stop adding large binaries and move/optimize the files going forward. |
| Flatten `client/` to the repo root | **Removed.** It would change Vercel's root directory and build path. `client/` stays. |
| Remove the `/(.*)` → `/` rewrite | **Removed** for now. Only revisit after prerender is live and verified. |
| Rename routes (`/contactus`→`/contact`, etc.) | **Old URLs keep working.** New canonical URLs are added alongside with redirects; no old URL is dropped. |
| Replace Font Awesome CDN / Google fonts | Done only after a visual-diff check that icons and type render identically; fonts are removed only if a build-time search proves they are unused. |
| Contrast color changes | Opt-in. Shown to the client as a before/after; applied only if approved. |
| GA consent banner | Opt-in (client/legal decision). Analytics keeps firing exactly as today until then. |
| Delete "dead" files | Only after a repo-wide search plus a clean build **and** a Vercel preview prove nothing imports or links them (including `public/` files referenced by URL from HTML). |

### D. Verification gate for every phase ("done" means all true)
- [ ] `npm run build` succeeds; no new console errors/warnings on any route.
- [ ] Visual regression: no unapproved pixel changes at 375 / 768 / 1024 / 1440 / 1920.
- [ ] E2E passes: navigation (desktop + mobile menu), each route loads, all three forms send to the same endpoints with the same payload (verified by request interception in the test), WhatsApp/phone/email links unchanged.
- [ ] Network check: same third-party hosts and same endpoint URLs as the baseline (a recorded allow-list; any new host fails CI).
- [ ] Frozen **values** unchanged (section A): a CI test compares the resolved Apps Script URLs, GA ID, phone/WhatsApp/email and social links to a recorded checksum/allow-list of the originals, wherever they now live, and fails the PR on any difference.
- [ ] Preview checked on a real phone; client demo/approval for any visible change.

## 1. Goals, non-goals, success metrics

### Goals
1. Zero known functional bugs on the live site.
2. A layered, feature-oriented architecture a new developer understands in a day.
3. A token-driven design system; **no raw hex, no magic font sizes in feature code**.
4. Accessible (WCAG 2.2 AA), fast, SEO-complete, consent-aware.
5. Automated quality gates (lint, types, tests, a11y, bundle budget, visual regression) on every PR.

### Non-goals
- Re-theming or changing the brand look.
- Introducing a backend unless required for forms (see §8.3).
- Rewriting animations from scratch; we **tame** them (presets, reduced-motion) and keep the feel.

### Success metrics (measure the baseline in week 0, then track per phase)

| Metric | Baseline | Target |
|---|---|---|
| Lighthouse mobile Performance (home) | *measure* | ≥ 90 |
| LCP / CLS / INP (field + lab) | *measure* | < 2.5 s / < 0.1 / < 200 ms |
| Initial JS (gzip) | *measure* | ≤ 180 KB route-level |
| First-load media | ~tens of MB | ≤ 3 MB |
| Repo size (clone) | large (binaries in git) | ≤ 25 MB |
| `public/` + `src/assets` | 87 MB + 20 MB | ≤ 8 MB total |
| Distinct hex colors in feature code | 30 (314 uses) | 0 (tokens only) |
| Arbitrary Tailwind values | 1,222 | < 50 (documented exceptions) |
| Largest component | 1,531 lines | ≤ 250 lines |
| Lighthouse Accessibility / axe violations | *measure* | 100 / 0 serious |
| Test coverage (critical paths) | 0% | forms, routing, hooks, ui primitives ≥ 80% |
| Time to onboard a dev | weeks | ≤ 1 day |

---

## 2. Guiding principles (the "house rules")

1. **Separation of concerns by layer.** UI ≠ logic ≠ data ≠ side-effects.
2. **Dependency direction is one-way:** `app → pages → features → components/ui → (hooks, lib, styles)`. Lower layers never import upward. Enforced by lint (`eslint-plugin-boundaries` / `import/no-restricted-paths`).
3. **Pages compose; features own behavior; ui renders.** Pages contain no business logic and almost no JSX of their own.
4. **Content is data, not JSX.** Copy, lists, and service definitions live in `content/`.
5. **Tokens before values.** Components consume semantic tokens, never raw values.
6. **CSS does layout; JS does behavior.** No `window.innerWidth` forks for layout.
7. **Accessible by default.** Primitives ship with correct roles, focus, and keyboard support so feature code can't forget.
8. **Motion is a system.** Presets + `prefers-reduced-motion` are built in.
9. **Every PR is green or it doesn't merge.** Lint, types, tests, build, bundle budget.
10. **Small, reversible steps.** Each phase deploys independently.

---

## 3. Target architecture

### 3.1 Technology decisions (with rationale)

| Concern | Decision | Why / alternative rejected |
|---|---|---|
| Build | **Vite** (keep) | Already used, fast. |
| Language | **TypeScript (strict), adopted incrementally** (`allowJs` first, convert per phase) | Types catch the bug class we found (B1 undefined `Helmet`, wrong props, `class=`). Full migration is optional per phase; new code is TS from Phase 2. |
| UI | **React 18** (keep) → upgrade to 19 later when `react-helmet-async` alternative chosen | Avoid dual-upgrade risk now. |
| Routing | **react-router v7 data router** (`createBrowserRouter`, `lazy`, layout routes, `errorElement`) | Already installed; gives lazy routes, error boundaries, loaders, and a real 404. |
| Styling | **Tailwind v4 with `@theme` tokens** + small component layer (`@layer components`) via **`class-variance-authority` (cva) + `tailwind-merge` + `clsx`** | One styling system. Variants are typed and explicit. Removes the 11 global CSS files. |
| Accessible primitives | **Radix UI** primitives (Dialog, Accordion/Collapsible, NavigationMenu/Sheet, Visually-hidden, Slot) behind our own `ui/` wrappers | Don't hand-roll focus traps, ARIA and keyboard; we restyle with tokens. Alternative: React Aria. |
| Icons | **lucide-react only** | Remove Font Awesome CDN. Tree-shaken. |
| Motion | **framer-motion (keep)** behind `lib/motion` presets + `MotionConfig reducedMotion="user"` | Preserve feel; centralise config. |
| Forms | **react-hook-form + zod** | Replaces three hand-rolled validators; shared schemas; typed. |
| Data/API | Thin **`services/` client** (fetch wrapper, typed errors). **TanStack Query only if** we add server data; not needed for forms alone | Don't add libraries without a use case. |
| Head/SEO | **react-helmet-async** now; **prerender at build** via `vite-react-ssg` (or `vite-plugin-prerender`) | Marketing site needs crawlable HTML; keeps Vite + current architecture. Re-evaluate Next.js/Astro only if a CMS and ISR become requirements. |
| Content | `content/*.ts` typed data now; **CMS-ready** (Sanity/Contentful/Decap) behind the same interfaces later | Editors eventually self-serve without code. |
| Testing | **Vitest + React Testing Library + MSW**; **Playwright** (e2e + visual regression + axe); **Storybook** for `ui/` | Pyramid in §10. |
| Quality | **ESLint (flat) + typescript-eslint + jsx-a11y + react-hooks + boundaries + tailwindcss plugin**, **Prettier**, **EditorConfig**, **Husky + lint-staged**, **commitlint** | Enforce conventions mechanically. |
| CI/CD | **GitHub Actions** → Vercel preview per PR; production on `main` | Preview URL for the client on every PR. |
| Monitoring | **Sentry** (errors), **Vercel Analytics/Web Vitals**, GA4 behind consent | Know when something breaks before the client tells us. |
| Package manager | npm (keep) with `engines` + `.nvmrc` | Reproducible installs. |

### 3.2 Target folder structure

```
vedapixel/
├─ .github/workflows/ci.yml            # lint, typecheck, test, build, budget, e2e
├─ .husky/  .vscode/  .editorconfig  .nvmrc  .env.example
├─ docs/                               # ARCHITECTURE.md, DESIGN_SYSTEM.md, CONTRIBUTING.md, ADRs/
├─ e2e/                                # Playwright specs + visual baselines
├─ public/                             # favicons, robots.txt, og images, optimised media only
└─ src/                                # (stays inside client/, see §0.5-C)
   ├─ app/
   │  ├─ main.tsx                      # createRoot, providers
   │  ├─ providers.tsx                 # HelmetProvider, MotionConfig, Toaster, Analytics/Consent
   │  ├─ router.tsx                    # ALL routes, lazy-loaded, layout routes, errorElement, 404
   │  └─ error-boundary.tsx
   ├─ layouts/
   │  ├─ RootLayout.tsx                # skip-link, <header>, <main id>, <footer>, WhatsApp, ScrollRestoration
   │  └─ HomeLayout.tsx                # (if hero needs special shell)
   ├─ pages/                           # ONE FILE PER ROUTE; composition only (≤ ~80 lines each)
   │  ├─ HomePage.tsx
   │  ├─ AboutPage.tsx
   │  ├─ ServicesPage.tsx
   │  ├─ ServiceDetailPage.tsx         # /services/:slug
   │  ├─ ContactPage.tsx
   │  ├─ FaqPage.tsx
   │  ├─ BlogsPage.tsx
   │  └─ NotFoundPage.tsx
   ├─ features/                        # vertical slices: own UI + hooks + data access + tests
   │  ├─ home/            { sections/ (Hero, Intro, WhyUs, Process, Industries, TeamTeaser, CtaBand), hooks/ }
   │  ├─ services/        { components/ (ServiceCard, ServiceGrid, ServiceMarquee, ServiceProcess, TechStack), hooks/, content-access }
   │  ├─ contact/         { components/ (ContactForm, CollaborateForm, CareerForm, PhoneField, ResumeUpload), schemas.ts, api.ts, useContactForm.ts }
   │  ├─ faq/             { components/ (FaqList), hooks/ }
   │  ├─ blog/            { components/ (BlogCard, BlogGrid, BlogSearch), hooks/useBlogFilter.ts }
   │  ├─ about/           { components/ (Story, MissionVision, Team) }
   │  ├─ navigation/      { components/ (SiteHeader, DesktopNav, MobileNav, SiteFooter, SocialLinks, Newsletter) , hooks/ }
   │  ├─ engagement/      { components/ (WhatsAppFloat) }
   │  └─ analytics/       { AnalyticsTracker, consent/ }
   ├─ components/
   │  ├─ ui/              # design-system primitives (§5.4): Button, Heading, Text, Card, Badge, Field/Input/Textarea/Select,
   │  │                   #   Accordion, Dialog, Sheet, Tabs?, Tooltip?, Link, Icon, Image, Video, Marquee, VisuallyHidden …
   │  ├─ layout/          # Container, Section, Stack, Grid, Cluster, Divider
   │  ├─ motion/          # Reveal, Stagger, ParallaxLayer, ScrollProgressBar (wrappers over lib/motion)
   │  └─ seo/             # <Seo/>, <JsonLd/>
   ├─ hooks/              # cross-feature hooks (§7)
   ├─ content/            # typed site content: services.ts, faqs.ts, team.ts, blogs.ts, industries.ts, process.ts, site.ts (contact info, socials)
   ├─ services/           # http.ts (fetch wrapper), forms.ts (submitContact/Collab/Career), analytics.ts
   ├─ lib/                # pure utils: cn.ts, env.ts (zod-validated import.meta.env), format.ts, motion.ts (presets), a11y.ts
   ├─ styles/             # index.css (imports), tokens.css (@theme), base.css, fonts.css, utilities.css
   ├─ assets/             # only imported assets (svg, optimised images), organised by feature
   ├─ types/              # shared domain types (Service, Faq, Post, TeamMember …)
   └─ test/               # setup, MSW handlers, test-utils (render with providers)
```

### 3.3 Dependency rules (enforced by lint)

```
app ──▶ layouts ──▶ pages ──▶ features ──▶ components/{ui,layout,motion,seo} ──▶ hooks, lib, styles, types
                                   │                                                  ▲
                                   └──▶ content, services ────────────────────────────┘
```
- `pages` may import `features`, `layouts`, `components`; **not** other pages.
- `features` may import `components`, `hooks`, `lib`, `content`, `services`; **not** other features (share via `components/` or `hooks/`; if two features need it, promote it).
- `components/ui` imports only `lib`, `styles`, `types`, Radix. **Never** `features`, `services`, `content`, or router.
- `content` is pure data (no React).

### 3.4 Where each *current* thing goes (renewal map)

| Current file | Lines | → Target |
|---|---|---|
| `main.jsx`, `App.jsx` | 17/16 | `app/main.tsx`, `app/providers.tsx` (Toaster, Helmet, MotionConfig) |
| `pages/LandingPage.jsx` (route table + footer + scroll reset) | 47 | **Split:** routes → `app/router.tsx`; footer → `layouts/RootLayout`; `ScrollToTop`/`AnalyticsTracker` → router `ScrollRestoration` + `features/analytics` |
| `pages/Base.jsx` (god component) | 132 | **Dissolve:** layout → `RootLayout`; scroll/menu policy → `features/navigation/hooks/useHeaderVisibility`; intro auto-scroll → `features/home/hooks/useIntroScroll` (or removed, see §9); footer observer → `useInView` in `SiteFooter` (B5) |
| `pages/MainSection.jsx` | 41 | → `pages/HomePage.tsx` (composes home sections) |
| `pages/Body.jsx` | 1034 | **Split into** `features/home/sections/`: `Hero/Intro`, `AboutTeaser`, `WhyUs`, `ProcessSteps` (+`useActiveStep`), `TeamTeaser`, `CtaBand`; delete popup (B8); nav sidebar → `features/home/components/SectionNav` (real `<a href>`) |
| `pages/Face.jsx` + `framerFace.html` | 54 + 182 KB | `features/home/sections/Hero` using a **poster-first `<video>`** (`components/ui/Video`), no iframe, no postMessage (§9) |
| `pages/Menu.jsx` | 278 | `features/navigation/components/SiteHeader`, `DesktopNav`, `MobileNav` (Radix Dialog/Sheet), `nav` landmark |
| `pages/Footer.jsx` | 302 | `features/navigation/components/SiteFooter` (+ `SocialLinks`, `Newsletter`, `ContactInfo` from `content/site.ts`), real `<footer>` |
| `pages/WhatsAppFloat.jsx` | 22 | `features/engagement/components/WhatsAppFloat` (number from `content/site.ts`, aria-label) |
| `pages/AboutPage.jsx` | 231 | `pages/AboutPage.tsx` + `features/about/components/*` (restore the commented-out Mission/Vision/Story) |
| `pages/Services.jsx` | 267 | `pages/ServicesPage.tsx` + `features/services/components/ServiceGrid`/`ServiceCard`; data from `content/services.ts` |
| `pages/ServiceInfoPage.jsx` | 1531 | `pages/ServiceDetailPage.tsx` (`/services/:slug`) + `features/services/components/{ServiceHero, TechStack, Expertise, WhyUs, ServiceProcess, ServiceFaq}`; **data → `content/services/*.ts` (12 files)** |
| `pages/InfiniteScrollNodes{,2,3}.jsx`, `ScrollNodes.jsx` | 199/177/177/72 | one `components/ui/Marquee` + `features/services/components/ServiceMarquee` |
| `pages/Industries.jsx` | 85 | `features/home/sections/Industries` (data → `content/industries.ts`) |
| `pages/Faq.jsx` + FAQ in ServiceInfoPage | 136 | `components/ui/Accordion` + `features/faq/components/FaqList`; data → `content/faqs.ts` |
| `pages/Blogs.jsx` | 232 | `pages/BlogsPage.tsx` + `features/blog/components/{BlogCard, BlogGrid, BlogSearch}`; data → `content/blogs.ts` |
| `pages/Contact.jsx` + `pages/ContactPage.jsx` | 355 + 1007 | `pages/ContactPage.tsx` + `features/contact/*` (three forms from one `Field` set, schemas, `useContactForm`, `services/forms.ts`) |
| `pages/ScrollToTop.jsx` | 19 | delete → router `<ScrollRestoration/>` |
| `components/common/AnalyticsTracker.jsx` | 15 | `features/analytics/AnalyticsTracker.tsx` (guarded, consent-aware) |
| `components/common/SectionWrapper.jsx` | 12 | `components/layout/Section` + `Container` |
| `CSS/*.css` (11 files) | ~3,300 | **Delete.** Tokens → `styles/tokens.css`; component styles → Tailwind + cva in `ui/`; a few keyframes → `styles/animations.css` |
| `tailwind.config.js` | | **Delete** (tokens in `@theme`) |
| `Sample*.html`, `BackUp.html`, `text.txt`, `Front.jsx`, `page.jsx`, `OurProcess`, `PixelCubeScene`, `AnimatedGridBackground`, `App.css` | | **Delete** |

---

## 4. Routing & page structure

### 4.1 Route table (single source, `app/router.tsx`)

| Path | Page | Notes |
|---|---|---|
| `/` | `HomePage` | prerendered |
| `/about` | `AboutPage` | prerendered |
| `/services` | `ServicesPage` | prerendered |
| `/services/:slug` | `ServiceDetailPage` | **12 prerendered URLs** from `content/services` slugs: `mobile-app-development`, `web-development`, `game-development`, `ar-vr`, `erp`, `chatbots`, `ai-ml`, `crm`, `cloud-devops`, `maintenance`, `blockchain`, `iot` |
| `/contact` | `ContactPage` | `/contactus` → 301 redirect |
| `/faq` | `FaqPage` | `/faqs` → 301 redirect |
| `/blog` | `BlogsPage` | `/blogs` → 301; future `/blog/:slug` |
| `/serviceInfo` | redirect | 301 to `/services` (old links) |
| `*` | `NotFoundPage` | real 404 status via prerender/host config |

- **Layout route:** `RootLayout` renders `<SiteHeader/> <main id="main"><Outlet/></main> <SiteFooter/>`. All pages inherit it; the home hero is a section inside `HomePage`, not a route-conditional in the layout.
- **Lazy loading:** every page via `lazy: () => import(...)`; preload on link hover/focus (`<Link prefetch>` helper).
- **Errors:** route-level `errorElement` + app-level boundary reporting to Sentry.
- **Redirects:** in `vercel.json` (permanent) for all legacy URLs. **Keep the catch-all rewrite for now** (§0.5-C); only consider replacing it with prerendered files + an explicit 404 after prerender is live and verified.
- **Cross-page navigation by URL, not state:** `?section=career` or `#career` instead of `location.state`.

### 4.2 Page composition rule
A page file does only this:
```tsx
export default function ServicesPage() {
  return (
    <>
      <Seo title="Services" description="…" path="/services" />
      <PageHero title="Our Services" lead="…" />
      <ServiceGrid services={services} />
      <ServiceMarquee />
      <CtaBand />
    </>
  );
}
```
No hooks with side effects, no fetch, no inline data, no class soup. If a page exceeds ~80 lines, a section needs extracting to a feature.

### 4.3 Section pattern (inside features)
```
features/home/sections/WhyUs/
  WhyUs.tsx            # presentational section
  WhyUs.content.ts     # (or ../content) copy + items
  useXyz.ts            # only if behavior exists
  WhyUs.test.tsx
  index.ts
```
Sections are **self-contained and swappable**; a page decides order.

---

## 5. Design system

### 5.1 Principles
Token-first, semantic naming (role, not value), dark theme is the baseline (the brand is dark), light theme optional later by swapping tokens only.

### 5.2 Tokens (`styles/tokens.css`, `@theme`)

**Color: primitive → semantic.** Reduce the 30 hexes to a ramp + roles.

| Primitive ramp (brand lavender) | Value (from current palette) |
|---|---|
| `--color-lavender-100` | `#E4E3E3`-adjacent neutral → define a proper neutral ramp |
| `--color-lavender-300` | `#C7B9F6` |
| `--color-lavender-400` | `#BBABEB` |
| `--color-lavender-500` | `#B19CD9` |
| `--color-lavender-600` | `#A699D9` |
| `--color-lavender-800` | `#6A6185` |
| `--color-ink-900/950` | `#101820` (+ elevated surfaces `#192029`, `#0e141d`) |
| `--color-neutral-100…700` | `#F8F9FA`, `#E4E3E3`, `#C8C1C1`, `#989BA1`, `#818181` |

| Semantic token | Use | Rule |
|---|---|---|
| `--color-bg` / `--color-surface` / `--color-surface-raised` | page, cards, popovers | |
| `--color-fg` / `--color-fg-muted` / `--color-fg-subtle` | text tiers | **muted/subtle must reach ≥ 4.5:1 on bg** (fixes `#6A6185`, `#818181`) |
| `--color-accent` / `--color-accent-strong` / `--color-accent-fg` | CTAs, links, highlights | |
| `--color-border` / `--color-border-strong` | outlines | |
| `--color-focus` | focus ring | ≥ 3:1 vs adjacent colors |
| `--color-success/warning/danger/info` | form states | not conveyed by color alone |
| `--gradient-brand`, `--gradient-heading` | the signature lavender gradients (single definition) | replaces ~215 arbitrary classes |

> Action in Phase 2: run a contrast audit; adjust the two failing values (`#6A6185`, `#818181` on `#101820`) to the nearest AA-passing shades, and get client sign-off on the tiny colour shift.

**Typography**
- Families: `--font-display` (Garota Sans, **licensed**: see risk R3), `--font-sans` (Poppins). Remove Orbitron/Roboto/Ubuntu/Work Sans/DM Sans.
- Self-host with `font-display: swap`, subset, `preload` the two critical files, **declare each `@font-face` once** (`styles/fonts.css`). Load Bold/Italic only if used.
- Scale (fluid, defined once with `clamp`): `--text-xs … --text-7xl` mapped to roles:

| Role | Token | Usage |
|---|---|---|
| Display | `text-display` | hero headline |
| H1-H4 | `text-h1…h4` | page/section titles (**real `<h1>`–`<h4>`**) |
| Lead | `text-lead` | intro paragraphs |
| Body / Body-sm | `text-body`, `text-sm` | content |
| Label / Caption | `text-label`, `text-caption` | forms, meta (**min 12 px**) |

- Line-height and letter-spacing tokens per role. **No `text-[…]` in feature code.**

**Spacing & layout**
- 4-px base scale (`--space-1…--space-32`) + **section rhythm tokens** (`--section-y-sm/md/lg`) replacing `mt-[192px]`-style numbers.
- Container: `--container-max` (1280 / 1440 wide), gutters from one token (replaces the pasted `px-4 md:px-15 …` string).
- Header height `--header-h` token; anchor/scroll offsets use `scroll-margin-top: var(--header-h)`.

**Breakpoints** (standard, defined once, used by Tailwind prefixes only)
`sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536` (+ optional `3xl 1920`/`4xl 2560` for the ultra-wide cases currently hacked with `min-width:2000/2500px`). **No `[@media(...)]` arbitrary ranges.** Use container queries (`@container`) for component-level responsiveness (e.g. cards in the marquee).

**Radius / Shadow / Border / Z-index / Opacity**
- Radius: `--radius-sm/md/lg/xl/full` (collapses `rounded-md`, `[8px]`, `[10px]`, `[clamp…]`).
- Elevation: `--shadow-1…4` + `--shadow-glow-accent` (the lavender glow, one definition).
- Z-index scale: `base 0 · raised 10 · sticky 20 · header 30 · overlay 40 · modal 50 · toast 60`.
- Blur tokens: `--blur-sm/md/lg` (cap `backdrop-blur` for perf).

**Motion tokens** (`lib/motion.ts` + CSS vars)
- Durations: `instant 100 · fast 200 · base 400 · slow 600 · slower 900 ms`.
- Easings: `standard`, `emphasized`, `out`, `in-out` (from the existing `[0.22,1,0.36,1]`, `[0.25,0.1,0.25,1]`).
- Presets: `fadeUp`, `fadeIn`, `scaleIn`, `slideInLeft/Right`, `stagger(children)`, `viewportOnce`. Used via `<Reveal variant="fadeUp">`.
- **Reduced motion:** global `MotionConfig reducedMotion="user"` + CSS `@media (prefers-reduced-motion: reduce)` zeroing `animation`/`transition` and stopping marquees/parallax.

### 5.3 Theming & dark mode
Brand is dark-first; tokens are CSS variables so a light theme (or a per-campaign theme) is a variable swap under `[data-theme]`. Not scheduled; token architecture just doesn't preclude it.

### 5.4 Component library: `components/ui` (with API sketches)

| Component | Replaces (today) | Key props / variants | A11y built in |
|---|---|---|---|
| `Button` / `ButtonLink` | 4 CTA implementations, `.rotating-btn`, `.begin-card-button`, `motion.p` "buttons" | `variant: primary \| secondary \| ghost \| link`, `size: sm \| md \| lg`, `loading`, `iconLeft/Right`, `asChild` | real `<button>`/`<a>`, focus ring, disabled/loading state |
| `Heading` / `Text` | styled `<p>` headings, 11× gradient heading | `as: h1–h6`, `size` (token), `gradient`, `align` | enforces heading semantics; lint rule on skipped levels |
| `Container`, `Section`, `Stack`, `Grid`, `Cluster` | `SectionWrapper`, pasted padding strings | `size`, `spacing`, `bleed` | `Section` supports `aria-labelledby` |
| `Card` (+ `CardHeader/Body/Footer`) | `.about-card`, `.service-card`, `.team-card`, blog card | `variant: flat \| outlined \| glow`, `interactive` | interactive card = one link, not nested |
| `Field` family: `Label`, `Input`, `Textarea`, `Select`, `PhoneInput` (wrapper), `FileInput`, `FieldError`, `FieldHint` | 13 raw inputs + ~200-char class strings | RHF-compatible, `invalid`, `required` | label association, `aria-invalid`, `aria-describedby`, visible focus |
| `Accordion` | 2 FAQ implementations | `type: single \| multiple`, items | Radix: `aria-expanded/controls`, keyboard |
| `Dialog` / `Sheet` | team popup, mobile menu | | focus trap, Esc, `aria-modal`, scroll lock |
| `Link` | raw `<a>`/`<Link>` mix | `external` auto-adds `rel="noopener noreferrer"` + icon + sr-text | |
| `Icon` | FA `<i>` + lucide mix | name from a single registry, `label` or `decorative` | `aria-hidden` when decorative |
| `Image` / `Picture` | 23 `<img>` with no dims | `src` (AVIF/WebP `srcset`), `width/height`, `priority`, `alt` required | alt mandatory (lint) |
| `Video` | GIF/iframe hero | `poster`, `sources`, `autoPlay muted loop playsInline`, `reducedMotion` fallback to poster | pause control, `prefers-reduced-motion` |
| `Marquee` | 4 marquee files | `items`, `direction`, `speed`, `pauseOnHover/Focus`, `aria-hidden` on duplicates | pause button, reduced-motion stops |
| `Badge`, `Tag`, `Divider`, `Skeleton`, `Toast` (wrap react-hot-toast), `VisuallyHidden`, `SkipLink`, `Tooltip` (if needed) | assorted | | |
| `Seo`, `JsonLd` (`components/seo`) | per-page Helmet blocks | `title`, `description`, `path` (→ canonical), `image`, `type`, `noindex` | |
| `Reveal`, `Stagger`, `ParallaxLayer`, `ScrollProgress` (`components/motion`) | 22 `whileInView` blocks, inline variants | `variant`, `delay`, `once` | honors reduced motion |

**Component API rules**
1. Props are typed; defaults come from variants; **no `style` props for theming**.
2. Always forward `className` (merged via `cn()`), `ref`, and rest props.
3. Polymorphism via `asChild` (Radix `Slot`) or `as`, not duplicated components.
4. No data fetching, router, or content imports inside `ui/`.
5. Each has a Storybook story (states, a11y addon) and a unit test.

### 5.5 Documentation
`docs/DESIGN_SYSTEM.md` + Storybook is the living spec: tokens table, usage do/don't, a11y notes, "when to add a new component" checklist. A designer or the client can review it without running the app.

---

## 6. Component architecture (how to build & separate)

### 6.1 Categories and rules

| Layer | Contains | May contain | Must not |
|---|---|---|---|
| `components/ui` | stateless/low-state design-system primitives | variants, a11y, motion hooks | know about business, routes, content |
| `components/layout` | spacing/structure primitives | | content |
| `features/*/components` | domain components (ServiceCard, ContactForm) | feature hooks, content access | import other features |
| `features/*/sections` | page sections (Hero, WhyUs) | compose features' components | fetch directly (use hook/service) |
| `pages` | route composition | `<Seo/>`, section ordering | logic, data literals |
| `layouts` | app chrome | nav/footers, `<Outlet/>` | page-specific content |

### 6.2 Component conventions
- **One component per file**, PascalCase file = export name; `index.ts` barrel only at feature/ui root (avoid deep barrels that break tree-shaking).
- **Size limits:** component ≤ 250 lines, function ≤ 60 lines; exceeding triggers extraction (lint `max-lines`, warning).
- **Container/presentational split where behavior exists:** `ContactForm` (RHF + submit) renders `ContactFormView` (pure). Pure views are trivially testable and Storybook-able.
- **Composition over configuration:** prefer compound components (`Card.Header`) and children over 15-prop mega-components.
- **Props:** < 7 per component; group with objects only when they belong together; no boolean-prop explosions (use `variant`).
- **No inline anonymous components**, no render helpers that should be components (`navItem` in `Body`).
- **Static constants hoisted**; `variants` come from `lib/motion`, not recreated per render.
- **Keys** from stable ids/slugs, never array index for dynamic lists.
- **`memo`/`useCallback`** only with a measured reason (profile first); `useMemo` for expensive derived data, not for style objects.
- **Events:** `onX` props, `handleX` internals.
- **Accessibility checklist per component** (label, role, keyboard, focus, contrast, reduced-motion) in the PR template.

### 6.3 Styling rules
1. Tailwind utilities + **cva** variants inside `ui/`; feature code uses `ui/` components and **layout utilities only** (flex/grid/gap tokens).
2. No raw colors/sizes/radii in feature code; lint (`tailwindcss/no-arbitrary-value` with allow-list, or `no-restricted-syntax` on `#[0-9a-f]{3,8}`).
3. No global CSS except `styles/` (tokens, base reset, fonts, a few keyframes).
4. No inline `style={{}}` except truly dynamic values (e.g. CSS variable for progress).
5. No `!important`.
6. Responsive via CSS/Tailwind prefixes and container queries; never `window.innerWidth` for layout.

### 6.4 Example: the CTA button today vs. target
Today: ~5 pasted gradient class strings + `.rotating-btn` + `.begin-card-button` + `motion.p`.
Target: `<Button variant="primary" size="lg" asChild><Link to="/contact">Contact us</Link></Button>`: one definition, focus-visible ring, hover/press states, reduced-motion safe.

---

## 7. Hooks architecture

### 7.1 Rules for hooks
1. **Hooks encapsulate one behavior.** Name = what it gives (`useMediaQuery`, `useActiveStep`), not how.
2. **Hooks live next to their consumer** until a second feature needs them → then promote to `src/hooks/`.
3. **Never define a hook inside a component** (the `useSmoothVisibility` in `Body`, B-class bug).
4. **Effects are for synchronising with the outside world** (DOM, subscriptions, network). Derived state is computed during render. "You might not need an effect."
5. **Every subscription cleans up**; every effect's dependencies are honest (`react-hooks/exhaustive-deps` as **error**).
6. **No layout decisions in JS** that CSS can make.
7. **SSR/prerender-safe:** no `window`/`document` during render; guard in effects or via `useSyncExternalStore`.
8. **Return stable shapes** (objects/arrays memoised when identity matters).
9. **Test hooks** with `renderHook`; effects with fake timers/mocked observers.

### 7.2 Hook catalogue

**Shared (`src/hooks/`)**

| Hook | Purpose | Replaces |
|---|---|---|
| `useMediaQuery(query)` | `matchMedia` via `useSyncExternalStore`; used **only** when JS truly needs it (e.g. choose which video source) | 7× `isMobile` + resize listeners |
| `useBreakpoint()` | thin wrapper over tokens' breakpoints | duplicate thresholds (768/1024/400/500/1280/1560) |
| `useInView(ref, opts)` | `IntersectionObserver` wrapper (or use `react-intersection-observer` already installed) | ~5 scroll listeners with `getBoundingClientRect` |
| `useScrollProgress(ref?)` | framer `useScroll` wrapper returning a motion value | `Base`'s three scroll trackers |
| `useScrollDirection()` | show/hide header on scroll up/down (rAF-throttled, passive) | magic `350` in `Base` |
| `useReducedMotion()` | re-export of framer's, with fallback | none today |
| `useDisclosure()` | open/close/toggle state | ad-hoc `useState`s for menus, accordions |
| `useLockBodyScroll(locked)` | scroll lock for Dialog/Sheet | n/a |
| `useEventListener(target, type, handler, opts)` | safe add/remove with stable ref | scattered `addEventListener` |
| `useDebouncedValue(value, ms)` | search input | `Blogs` search |
| `useLocalStorage(key, init)` | consent persistence | n/a |
| `useIsClient()` | hydration-safe flag | `window` reads during render |

**Feature hooks**

| Hook | Feature | Purpose |
|---|---|---|
| `useContactForm(kind)` | contact | RHF + zod schema per `kind` (`contact\|collaborate\|career`), submit via `services/forms`, status, error mapping, toast |
| `useResumeUpload()` | contact | type/size validation, base64/`FormData` strategy, progress |
| `useBlogFilter(posts)` | blog | search + category state, memoised filter |
| `useActiveStep(refs)` | home/process | `IntersectionObserver`-driven active step (**replaces direct DOM style mutation**) |
| `useHeaderVisibility()` | navigation | composes `useScrollDirection` + route (`pathname === "/"`) |
| `useRouteAnalytics()` | analytics | page_view on route change, guarded + consent aware |
| `useConsent()` | analytics | read/write consent, gating GA/Sentry replay |
| `useServiceBySlug(slug)` | services | `content/services` lookup; 404 on miss |
| `useCountUp` / `useTypewriter` (if needed) | home | the rotating-headline-words (replaces `setInterval` hack) with reduced-motion guard |

### 7.3 State management strategy
- **Server/content state:** none today; content is static data. If a CMS/API arrives → TanStack Query.
- **UI state:** local `useState`/`useReducer` in the owning component. Lift only as far as needed.
- **Cross-cutting state** (consent, theme, toasts): small Context providers in `app/providers.tsx`; **no global store** (Redux/Zustand) until a real need appears. ADR documents this.
- **URL as state** for anything shareable (service slug, `?section=`, blog filter `?q=&cat=`).
- **Form state:** react-hook-form (uncontrolled; fewer renders).

---

## 8. Cross-cutting concerns

### 8.1 Content layer (`src/content`)
```ts
// content/services/web-development.ts
export const webDevelopment: Service = {
  slug: 'web-development',
  title: 'Web Development',
  summary: '…',
  seo: { title: '…', description: '…' },
  hero: { image: webImg },
  technologies: [{ name: 'React', icon: … }, …],
  expertise: [{ title: '…', body: '…' }],
  whyUs: [...],
  process: [...],
  faq: [{ q: '…', a: '…' }],
};
```
- Typed (`Service`, `Faq`, `Post`, `TeamMember`) → compile-time guarantees (no more `link: "Web"` vs `web`).
- `content/site.ts`: **single** phone, WhatsApp, email, address, socials, GA id key names, copyright year (computed).
- Marquee, cards, sitemap, JSON-LD, and routes all derive from `content/services`, so adding a service = add one file.
- CMS migration later = swap the implementation of `getServices()`, UI unchanged.

### 8.2 Environment & configuration
- **Per §0.5-A (location may move, values never change):** `src/lib/env.ts` validates `import.meta.env` at startup (fail fast). The values placed in `.env`/Vercel are the exact existing ones; a CI test compares the resolved values against a recorded checksum of the originals.
- `.env.example`: `VITE_CONTACT_ENDPOINT`, `VITE_CAREER_ENDPOINT`, `VITE_GA_ID`, `VITE_SENTRY_DSN`, `VITE_SITE_URL`, `VITE_TURNSTILE_SITE_KEY`.
- `.gitignore`: `.env`, `.env.*` (except `.env.example`).

### 8.3 Forms & API layer

> **Safety override (§0.5):** the existing Google Apps Script endpoints and request format are **kept exactly as they are**. The serverless proxy, Turnstile/reCAPTCHA and base64-upload changes below are an **optional, later, client-approved** phase, not part of the safe path. The safe path is: shared `useContactForm` + validation + labels + Enter-key fix, sending the *same* request.
- `services/http.ts`: fetch wrapper (timeout, JSON, typed `ApiError`).
- `services/forms.ts`: `submitContact`, `submitCollaborate`, `submitCareer` → one place for endpoints/payload mapping.
- **Spam & abuse:** honeypot field + **Cloudflare Turnstile** (or reCAPTCHA v3); server/Apps Script validates token and rate-limits.
- **Real success/failure:** don't use `no-cors`. Either the Apps Script returns proper CORS (deploy as web app with `ContentService` + `Access-Control-Allow-Origin` workaround via a tiny proxy) **or** (recommended) a small serverless function (`/api/contact` on Vercel) that validates, forwards to Sheets/email, and returns real status. Decision recorded in ADR-004.
- **Career/resume:** client validates type (`pdf/doc/docx`) and size (≤ 5 MB); upload via the serverless function to storage (Drive/S3/Blob) rather than base64 in a Sheets POST.
- UX: inline field errors, `aria-live` status region, disabled+spinner submit, success state with next steps, retry on failure, Enter submits.
- Newsletter: same pipeline (`submitNewsletter`) or removed (B4).

### 8.4 SEO & discoverability
- `<Seo>` component on **every** page: title template (`%s | VedaPixel`), description, canonical from `path` + `VITE_SITE_URL`, Open Graph + Twitter (image per page, 1200×630), `robots`.
- `<JsonLd>`: `Organization` (real data from `content/site`), `WebSite`, `BreadcrumbList` on service pages, `Service` per service page, `FAQPage` on FAQ and service FAQs.
- **Prerender at build** (`vite-react-ssg`): static HTML for all routes (incl. 12 service pages) → crawlers and link-preview bots get full content. Verify hydration and the three.js/iframe/`window` usage are gone.
- `sitemap.xml` **generated from routes/content** with `lastmod`; `robots.txt` references it; single canonical host (www vs apex decision + 301).
- Image SEO: descriptive filenames, alt text, dimensions.
- Internal linking: service pages cross-link; breadcrumbs.
- Search Console + Bing verification, Core Web Vitals field data monitoring.

### 8.5 Analytics, consent, privacy
- GA4 loaded **after consent** (consent banner with granular choice), single ID from env, `send_page_view:false` and manual `page_view` in `useRouteAnalytics` (fixes double count).
- `window.gtag?.()` guards; wrapper `track(event, params)` in `services/analytics.ts`.
- Privacy policy + cookie policy pages (needed for consent and for the form data collected).

### 8.6 Security
- Headers (`vercel.json`): `Content-Security-Policy` (start report-only), `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`, `Permissions-Policy`, `Strict-Transport-Security`.
- External links `rel="noopener noreferrer"` via `ui/Link`.
- No `dangerouslySetInnerHTML` (lint-banned) except through a sanitising helper with a code-review gate.
- Dependency hygiene: Dependabot/Renovate, `npm audit` in CI, lockfile enforced (`npm ci`).
- Secrets only in env; nothing sensitive in `public/` (remove `.docx`).
- Remove third-party iframes (Framer export, hidden Maps) → eliminates `postMessage` surface.

### 8.7 Performance
- **Budgets enforced in CI** (`size-limit` or Lighthouse CI): initial JS ≤ 180 KB gz, per-route chunk ≤ 80 KB gz, LCP image ≤ 150 KB, total first-load media ≤ 3 MB.
- **Code splitting:** route lazy-loading + `manualChunks` (vendor: react/router; motion: framer; forms: RHF/zod loaded only on contact).
- **Assets pipeline (Phase 1):**
  - Delete the 3 × 20 MB GIFs, the 8 MB `.mov`, duplicate WebMs.
  - Hero: **one** AV1/H.264 MP4 + WebM, ≤ 1.5 MB, 720p/1080p variants via `<source media>`, **poster image**, not autoplaying on reduced-motion or data-saver; lazy for non-hero videos.
  - Images → AVIF/WebP with `srcset`/`sizes`, explicit `width/height`, `loading="lazy"` below fold, `fetchpriority="high"` for LCP. Tooling: `vite-imagetools` or a pre-commit `sharp` script.
  - Remove binaries from git history (`git filter-repo`) **or** move large media to a CDN/object storage + Git LFS going forward.
- **Fonts:** two self-hosted woff2 files, subset, preloaded, `size-adjust` fallback to prevent CLS.
- **Animations:** compositor-only properties (`transform/opacity`), cap `backdrop-filter`, `content-visibility: auto` for off-screen sections, no 5 simultaneous infinite marquees (one, paused when off-screen via `useInView`).
- **Caching:** immutable `Cache-Control` for hashed assets and media; sane TTL for HTML.
- **Dependencies diet:** remove three.js stack, `react-flags-select`, FA CDN; audit `react-phone-input-2` (replace with `react-international-phone`/libphonenumber-based lighter field if size matters).
- **Measure:** Lighthouse CI on PR, Vercel Speed Insights, `rollup-plugin-visualizer` report in CI artifacts.

### 8.8 Accessibility (WCAG 2.2 AA)
- Landmarks (`header/nav/main/footer`), skip-link, one `<h1>` per page, no skipped heading levels.
- Visible `:focus-visible` ring (token), never `outline:none` without replacement.
- All interactive elements are real `button`/`a`; custom controls use Radix.
- Forms: labels, required/invalid/described-by, error summary, `aria-live` status.
- Accordions/menus/dialogs: correct ARIA + keyboard + focus management + Esc.
- Images: meaningful alt or `alt=""`; icons labelled or hidden.
- Contrast: tokens validated ≥ 4.5:1 (text) / 3:1 (large text, UI); min font 12 px.
- Motion: reduced-motion honored; no auto-moving content > 5 s without pause control; **no scroll-jacking**.
- Touch targets ≥ 24×24 CSS px (WCAG 2.2) / 44 px recommended.
- Tooling: `eslint-plugin-jsx-a11y` (error), Storybook a11y addon, **Playwright + axe** on every route in CI, manual screen-reader pass (NVDA/VoiceOver) before launch.
- Publish an accessibility statement.

### 8.9 Internationalisation (optional, designed-for)
Copy lives in `content/`; adding `i18next`/`react-intl` later maps to `content/<locale>/…`. Not in scope now, but no hard-coded strings in components (all text from content or props).

---

## 9. The hero (`Face` + Framer iframe): a specific plan

> **Safety override (§0.5-C): this section is OPTIONAL and out of the safe path.** The hero keeps working exactly as today. The target below is only built behind a flag after a client-approved side-by-side demo. Until then, Phase 1 only trims files that are provably unreferenced.

The current hero is a 182 KB exported Framer site in an iframe, talking to React by `postMessage`, auto-scrolling the page for ~2.3 s, backed by ~90 MB of media.

**Target:** `HeroSection` with
1. Poster image (LCP, preloaded, AVIF) → immediately visible.
2. `<Video>` (muted, playsInline, loop) lazy-started after LCP, ≤ 1.5 MB, `prefers-reduced-motion` and `Save-Data` → poster only.
3. Headline/CTA in real DOM (`<h1>`), animated with `Reveal`.
4. Scroll-linked fade via `useScroll` (declarative, no listeners).
5. **No auto scroll-jack.** If the client loves it, offer a *user-initiated* "scroll to explore" button instead (ADR to record the product decision).

This removes: the iframe, `framerFace.html`, `postMessage` + origin hole, the Framer runtime, the GIFs, ~90 MB, and several hundred lines in `Base.jsx`/`Face.jsx`. Needs a **client sign-off demo** (before/after side-by-side recording) because it is the one place where behavior visibly changes.

---

## 10. Quality engineering

### 10.1 Test pyramid

| Level | Tool | What | Target |
|---|---|---|---|
| Static | TypeScript strict, ESLint, Prettier | types, a11y lint, boundaries, hooks | 0 errors, CI-blocking |
| Unit | Vitest | `lib/`, `content` integrity (unique slugs, required fields), zod schemas, hooks (`renderHook`) | ≥ 90% on `lib`/`hooks`/`schemas` |
| Component | Vitest + RTL + user-event | `ui/*` states & a11y roles; forms (validation, submit, error); Accordion; MobileNav keyboard | every `ui` component |
| Integration | RTL + MSW | pages render with providers; router redirects; contact flow success/failure | each page smoke + contact flows |
| E2E | Playwright | critical journeys: home → service → contact submit; mobile menu; 404; redirects | ~10 tests, 3 browsers incl. mobile viewport |
| Visual regression | Playwright screenshots (and/or Chromatic for Storybook) | **Baseline captured in Phase 0 before any change** at 5 breakpoints; every PR diffed | the safety net for "looks identical" |
| A11y | axe via Playwright + Storybook | each route + each component | 0 serious/critical |
| Performance | Lighthouse CI + `size-limit` | budgets from §1 | fail PR on regression |

### 10.2 Definition of Done (every PR)
- [ ] Types, lint, unit/component tests pass; new logic has tests.
- [ ] No raw hex/arbitrary font size; uses tokens/`ui` components.
- [ ] Keyboard + screen-reader sanity checked; axe clean.
- [ ] No `console.*`, no commented-out code, no dead imports.
- [ ] Visual regression diff reviewed (intentional only).
- [ ] Bundle/perf budget unchanged or improved.
- [ ] Docs/ADR/Storybook updated if a pattern or component changed.
- [ ] Preview deployed and checked on a real phone.

### 10.3 Tooling configuration (concrete)
- **ESLint flat config:** `@eslint/js`, `typescript-eslint` (strict-type-checked), `react`, `react-hooks` (`exhaustive-deps: error`), `jsx-a11y` (recommended + strict), `import` (no-cycle, order), `eslint-plugin-boundaries` (§3.3), `no-console`, `no-restricted-syntax` (hex colours, `dangerouslySetInnerHTML`, `window.innerWidth` in components), `unused-imports` (**remove the `^[A-Z_]` escape hatch**), `react-refresh`.
- **Prettier** (+ `prettier-plugin-tailwindcss`), **EditorConfig**, `.vscode/` recommended extensions + settings.
- **Husky + lint-staged** (format+lint staged files), **commitlint** (Conventional Commits) → automated changelog.
- **Path aliases:** `@/*` → `src/*` (`tsconfig` + Vite alias).
- **Node/engines:** `.nvmrc`, `"engines": { "node": ">=20" }`.
- **Scripts:** `dev` (no `--host` by default; `dev:lan` separate), `build`, `preview`, `lint`, `typecheck`, `test`, `test:e2e`, `storybook`, `analyze`, `format`.

### 10.4 CI/CD (GitHub Actions)
1. **PR pipeline:** install (`npm ci`) → `typecheck` → `lint` → `test` (coverage) → `build` → `size-limit` → Playwright (e2e + visual + axe) against the preview/`vite preview` → Lighthouse CI → post summary comment.
2. **Preview deploy** to Vercel per PR (client review link).
3. **Main:** same + production deploy; Sentry release + sourcemaps upload; tag via release-please.
4. **Branch protection:** required checks, 1 review, linear history, no direct pushes.
5. **Scheduled:** weekly Dependabot/Renovate, monthly Lighthouse + a11y regression report.

### 10.5 Observability
Sentry (errors + release health), web-vitals reporting to analytics, uptime check on `/` and contact endpoint, alert to team channel.

---

## 11. Process, conventions & documentation

- **Branching:** trunk-based with short-lived feature branches; PR ≤ ~400 changed lines; one concern per PR.
- **Commits:** Conventional Commits. **PR template** with DoD checklist, screenshots (before/after, mobile), a11y/perf notes.
- **Naming:** components `PascalCase.tsx`; hooks `useCamelCase.ts`; utils `camelCase.ts`; content `kebab-case.ts`; assets `kebab-case.avif` (no spaces); routes `kebab-case`; CSS tokens `--category-name`.
- **Imports:** absolute `@/…`, ordered (react → libs → `@/app` → `@/pages` → `@/features` → `@/components` → `@/hooks` → `@/lib` → relative).
- **ADRs** (`docs/adr/`): ADR-001 architecture & layering · 002 TypeScript adoption · 003 styling (Tailwind + tokens + cva) · 004 forms backend · 005 prerendering vs framework · 006 hero strategy · 007 state management · 008 font licensing · 009 consent & analytics · 010 CMS (future).
- **Docs:** `README` (setup, scripts, env, deploy), `ARCHITECTURE.md` (this plan's §3-§8 distilled), `DESIGN_SYSTEM.md`, `CONTRIBUTING.md`, `CHANGELOG.md` (auto), runbook (`docs/RUNBOOK.md`: deploy, rollback, incident).
- **Onboarding:** "first PR in a day" path: clone → `npm ci` → `npm run dev` → Storybook tour → good-first-issue list.

---

## 12. Phased renewal roadmap

> Estimates are for **one senior developer full-time** (add reviewer time). Two developers compress Phases 2-4 by ~35%. Every phase ends with a **production deploy** and a short **client demo**.

### 12.0 Runbook for EVERY change (this wins over any phase step below)

**Where a phase step below conflicts with this runbook or §0.5, the runbook and §0.5 win.** In particular: no hero replacement, no history rewrite, no endpoint/credential value changes, no removal of the Vercel rewrite, no `client/` flattening unless the client approves them as separate projects.

1. **Branch** off `main` (`refactor/<phase>-<topic>`); one topic per branch/PR.
2. **Prove before deleting:** repo-wide search + import-resolution check + build. For `public/` files also search HTML/CSS/JS strings (including `framerFace.html`) for the file name.
3. **Change** the smallest unit that can be verified on its own.
4. **Verify (all must pass):** `npm run verify:frozen` · `npm run build` · `npm run lint` (count must not increase) · rendered-page comparison against the last baseline on all routes × 5 widths (console errors, text, height, external hosts identical; only intended differences allowed).
5. **Commit** with a descriptive message (identity: the repo author; no tool attribution), one commit per topic.
6. **Preview + sign-off:** push the branch, check the Vercel preview on a real phone; client approval for any visible change.
7. **Merge → production → watch** (errors, form submissions, analytics) before starting the next step.
8. **Rollback:** revert the single commit/PR, or use Vercel's instant rollback to the previous deployment.

**Baseline tooling in use:** Playwright (installed outside the repo) captures 6 routes × 5 widths; the reports record console errors, text length, page height and external hosts; the previous report is the comparison target.

**Status (branch `refactor/phase-0-1-stabilise`, local, not pushed):**

| Done | Step | Verified by |
|---|---|---|
| ✅ | Fix `/faqs` crash (missing `Helmet` import) | `/faqs` blank → renders; all other routes identical |
| ✅ | Collaborate form: Enter no longer reloads page | build/lint; same request path |
| ✅ | `window.gtag?.()` guards (ad-blocker safe) | build/lint |
| ✅ | Remove 14 unreferenced dead files (~12k lines) | 0 unresolved imports; routes identical |
| ✅ | Remove 4 unused deps; resync lockfile (`npm ci` works, React 18.3.1) | clean `npm ci` + build |
| ✅ | Centralise endpoints/GA id/contact links in `src/config/site.js`, values identical | hash guard `verify:frozen`; bundle contains same values; routes identical |
| ✅ | Marquee list `key` warnings fixed | dev run 0 warnings; routes identical |
| ✅ | Remove ~56 MB of unreferenced media from `public/` (hero media kept) | no failed requests; same media requested; routes identical |
| ✅ | Convert 11 large PNGs to WebP (15.4 MB → 1.9 MB); team assets untouched | composited PSNR 41–65 dB; heights identical; pixel diff within noise floor |
| ✅ | JSON-LD: real phone/email from the site, fake address fields removed (B6) | both blocks parse; no placeholders |
| ✅ | Live OG/Twitter/theme-color tags; dead commented head removed; `/blogs` in sitemap | build; routes identical |
| ✅ | `.gitignore` for `.env*`, `.editorconfig`, Prettier config, real README, `.nvmrc` | n/a (config/docs) |
| ✅ | ESLint made accurate (`eslint-plugin-react`, no capital-letter escape) and all real findings fixed: **0 problems** (was 53) | clean `npm ci`, lint, build, 30 captures identical |
| ✅ | Font path fix in `index.css`; `class`→`className` in Menu | built CSS has 0 unresolved font urls; routes identical |
| ✅ | Remove `@types/react*`; CI workflow (`npm ci`, lint, verify:frozen, build) | clean `npm ci` + checks |
| ⏸ Deferred (needs decision / out of safe path) | Footer `<footer>` + observer (B5), newsletter box (B4), team section (B7/B8, left untouched on request), form success messaging (B2), hero media/iframe, Tailwind to devDependencies, `engines` | see §0.5 |
| ✅ **Phase 1 complete.** | per-phase exit criteria |
| ✅ Phase 2: TypeScript + Vitest + `@/` alias + `cn()`; design tokens (WCAG-tested); `ui/` Button/Container/Heading/Card; 404 catch-all route | lint 0, typecheck, 16 tests, 30 captures identical |
| ✅ Phase 3 (safe part): lazy routes; `/services/:slug` (+ legacy `/serviceInfo`); content extracted to `src/content/` (service detail, FAQs, services, industries, marquees); `ServiceInfoPage` 1,531 → 357 lines | content deep-equal / 18 page views identical |
| ✅ Code-cleanup pass (no design/responsive change): forms split into `services/forms` + `lib/formValidation` (+ real error on HTTP failure for /contactus forms); `Body.jsx` data/hooks extracted (team untouched); dead footer observer removed; `src/pages` reorganised into `pages/`, `layout/`, `features/home/` (build output byte-identical); unused docx removed; 40 blocks of commented-out code removed | mocked-network form tests; scroll-state, 18-view DOM and 30-capture comparisons; build hashes |
| ⏸ Deliberately deferred by the owner: responsive / `isMobile` unification, `CSS/` folder, footer `<footer>` element, newsletter box, team section, hero GIF/iframe | revisit when the responsive pass starts |
| ⏸ Not done (needs design or architecture decisions): new Hero, header/footer rebuild, merging the marquees, blog/about content, full TypeScript conversion | decisions pending |
| ⏭ | Phase 2+: tokens, TypeScript, `ui/` library, router/feature migration, a11y, SEO, tests/CI | per-phase exit criteria |

Known and intentionally untouched: home-page console errors originate in the third-party Framer export (`public/framerFace.html`) and are identical on the original `main`.

### Phase 0: Baseline & safety net (Week 0, ~3 days)
**Goal:** know where we are and make regressions visible *before* touching anything.
1. Tag `v0-baseline`; create branch protection + CI skeleton (install/build only).
2. Capture **Lighthouse (mobile+desktop), bundle report, repo size, axe results** → fill the baseline column in §1.
3. **Playwright visual baselines** of every route × 5 breakpoints (375, 768, 1024, 1440, 1920) with animations frozen; commit snapshots.
4. Confirm the "to confirm" items from `CODE_REVIEW.md` §12 (Tailwind v4 config, font declaration, duplicate media, unused assets).
5. Stakeholder kickoff: agree scope, the **colour-contrast adjustment**, hero decision (§9), form backend (ADR-004), font licence.

**Exit:** baselines committed; metrics table filled; ADR-001..004 drafted.

### Phase 1: Stabilise & slim (Weeks 1-2, ~8 days) · **zero visual change**
1. **Fix blockers B1-B10** (Helmet import, form `onSubmit`/real error handling, newsletter, footer element/polling, JSON-LD placeholders, avatar imports, dead popup, gtag guard, font path).
2. **Delete dead code** (§3.4 list) and unused deps (three/drei/fiber, `react-flags-select`, `@types/react*`); move Tailwind to `devDependencies`; remove FA CDN → lucide.
3. **Env hygiene (location moves, values identical):** add `.env.example` (variable *names* only), `.gitignore` for `.env*`; move the Apps Script URLs and GA ID into `VITE_*` env vars and contact details/socials into `content/site.ts`, using the exact existing values, with the old value kept as a code fallback until the preview is verified (§0.5-A). Remove `public/Services content 1.0.docx` **only after** confirming with the client it isn't linked anywhere.
4. **Asset diet:** delete GIF/MOV/duplicates; compress & convert images; hero video re-encoded; add `width/height` and `loading="lazy"`. **Target: public+assets ≤ 8 MB.** **Do not rewrite git history** (§0.5-C); just stop adding large binaries. Only delete or recompress a file after a reference search + preview build prove it is unused.
5. **Quick SEO wins:** move canonical/OG/Twitter/theme-color into the live `<head>`, fix `<title>`, duplicate `<html>`, sitemap (+ `/blogs`), JSON-LD real data, one domain.
6. **Tooling v1:** Prettier, EditorConfig, ESLint fixes (remove `^[A-Z_]` ignore; fix all findings), `jsx-a11y`, Husky/lint-staged, `.nvmrc`/`engines`, real README.
7. ~~Flatten `client/`~~ **Dropped** (would change Vercel's root directory). `client/` stays; fix path-case issues (`CSS/` etc.) inside it.
8. **CI v1:** lint + build + visual regression on PR.

**Exit/acceptance:** all blockers verified fixed (Playwright tests added for `/faqs`, form success/failure, newsletter, Enter-submit); visual diff = 0 (or approved); first-load media ≤ 3 MB; Lighthouse perf +≥ 20 pts; lint green.
**Rollback:** each item is its own PR/revert.

### Phase 2: Foundations: tokens, TypeScript, structure (Weeks 3-4, ~10 days)
1. Add TypeScript (`allowJs`, `strict` for new files), `@/` aliases, `tsc --noEmit` in CI.
2. **`styles/` + `@theme` tokens** (§5.2); delete `tailwind.config.js`; verify breakpoints actually apply (fix of the v4 config issue); self-host fonts once.
3. Build `lib/` (`cn`, `env`, `motion` presets), `components/layout` (`Container`, `Section`, `Stack`, `Grid`).
4. Build **`components/ui` v1:** `Button`, `Heading/Text`, `Link`, `Icon`, `Image`, `Card`, `Field` family, `Accordion`, `Dialog/Sheet`, `Marquee`, `Video`, `VisuallyHidden`, `SkipLink`. Storybook + tests + a11y addon.
5. Create the new skeleton: `app/`, `layouts/`, `router.tsx` (still rendering the *old* pages through lazy wrappers), `RootLayout`, 404, redirects.
6. Adopt **`MotionConfig reducedMotion="user"`** and motion presets.
7. Replace the 7 `isMobile` states with CSS/`useMediaQuery`.

**Exit/acceptance:** new router in production behind the same URLs; `ui` v1 documented in Storybook; token lint rule in warn mode; visual diff approved (colour tweak only).

### Phase 3: Feature-by-feature migration (Weeks 4-7, ~15-18 days), *strangler*
Order chosen by risk/value, each = 1-3 PRs, merged and deployed independently:
1. **Content extraction:** `content/services/*.ts` (12), `faqs`, `team`, `blogs`, `industries`, `process`, `site`. (Pure move; zero UI change; unlocks everything else.)
2. **Navigation:** `SiteHeader`/`MobileNav` (Radix) + `SiteFooter` + `WhatsAppFloat`; delete `Menu`, `Footer`, `Base` pieces; real landmarks; focus management.
3. **Contact** (highest business value): `features/contact` with RHF + zod + `services/forms` + honeypot/Turnstile + serverless endpoint (ADR-004); merge `Contact`/`ContactPage`; real error states; tests + e2e.
4. **Services:** `ServicesPage`, `ServiceDetailPage` at `/services/:slug`, 12 prerenderable URLs, redirects from `/serviceInfo`; single `Marquee`; delete the 3 `InfiniteScrollNodes` + `ScrollNodes` + 1,531-line page.
5. **FAQ + Blog + About** (incl. restoring Mission/Vision/Story, `useBlogFilter`).
6. **Home:** split `Body` into sections; `useActiveStep` (no DOM mutation); new **Hero** (§9) after client sign-off; remove iframe/postMessage/auto-scroll; remove `Base.jsx` and `LandingPage.jsx`.
7. Convert remaining `.jsx` → `.tsx`; enable `strict` globally; delete `allowJs`.

**Exit/acceptance:** `src/pages` contains only route compositions (each ≤ ~80 lines); no file > 250 lines; all `CSS/*.css` deleted; zero `class=`/dead imports; lint boundaries rule = error; visual diffs approved; e2e journeys green.

### Phase 4: Quality: A11y, SEO, performance, privacy (Weeks 7-9, ~8-10 days)
1. A11y pass to WCAG 2.2 AA (§8.8): axe in CI at zero; manual NVDA/VoiceOver walk; fix contrast tokens; focus order audit; reduced-motion QA; accessibility statement.
2. **SEO:** `<Seo>`/`<JsonLd>` everywhere; **prerender** (`vite-react-ssg`) for all routes; generated sitemap; breadcrumbs; OG images per page; Search Console set-up; verify rich results.
3. **Performance:** route chunking, manualChunks, font preload, image `srcset`, hero LCP tuning, `content-visibility`; hit budgets; Lighthouse CI enforced.
4. **Privacy & analytics:** consent banner + GA gating, privacy/cookie pages, Sentry.
5. **Security headers** (CSP report-only → enforce).

**Exit/acceptance:** Lighthouse mobile ≥ 90 on Home/Services/Contact; axe 0 serious; Rich Results test passes; CSP enforced without violations; budgets enforced in CI.

### Phase 5: Guardrails & handover (Weeks 9-10, ~5 days)
1. Complete test pyramid to targets (§10.1); coverage gates.
2. Docs: `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `CONTRIBUTING.md`, ADRs, runbook; Storybook deployed (client-viewable).
3. CI/CD final: required checks, release automation, Dependabot/Renovate, uptime alerts.
4. Knowledge transfer session + "first PR" onboarding exercise with the team.
5. **Final report to client:** before/after metrics, the 12 new service URLs, accessibility statement, how to edit content.

**Exit/acceptance:** a developer unfamiliar with the code ships a small change via PR in under a day; all quality gates green on `main`.

### Timeline at a glance
```
Wk0  |P0 baseline|
Wk1-2|P1 stabilise & slim            |
Wk3-4|P2 tokens/TS/ui/router         |
Wk4-7|P3 feature migration (strangler)         |
Wk7-9|P4 a11y · SEO · perf · privacy         |
Wk9-10|P5 guardrails & handover |
```
Total ≈ **45-55 working days** for one senior dev (**≈ 10 calendar weeks**); ≈ 7 weeks with two.

---

## 13. Risk register

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Visual regressions during refactor | M | H | Phase 0 snapshots + per-PR visual diff; strangler (no big-bang); feature flags for hero |
| R2 | Client dislikes removal of the scroll-jack/Framer hero | M | M | Side-by-side demo + user-initiated alternative; ADR-006; keep old hero behind flag until sign-off |
| R3 | **Garota Sans licence** (FFP = personal use only) | H | H | Confirm/purchase commercial licence in Phase 0, else choose a licensed lookalike; ADR-008 |
| R4 | Rewriting git history to purge binaries disrupts clones | M | M | Do once in Phase 1, announce, force-push with protected-branch exception, everyone re-clones |
| R5 | Apps Script CORS/limits block real error handling | H | M | Serverless proxy (ADR-004); keep Apps Script as downstream sink |
| R6 | Prerender incompatibilities (`window` usage, three.js/iframe) | M | M | Remove those first (Phases 1-3); `useIsClient`; test prerender in CI |
| R7 | Scope creep ("while we're here…") | H | M | Non-goals list; change-control: new requests go to backlog with estimate |
| R8 | Contrast fix changes brand colours slightly | M | L | Show proposed shade shifts early; get written approval |
| R9 | Developer bandwidth / single point of failure | M | M | Docs + ADRs + pairing sessions; CI as the safety net |
| R10 | Third-party dependency churn (React 19, Tailwind, Router) | L | M | Pin via lockfile; Renovate with grouped PRs; upgrade only inside a phase |
| R11 | SEO dip during URL changes | M | M | 301 map for every legacy URL; sitemap + Search Console submit; monitor 4 weeks |
| R12 | Leads lost during form migration | M | H | Run old and new endpoints in parallel for a week; alert on zero submissions; e2e test on every deploy |

**Rollback strategy:** every phase = independent PRs on trunk behind small, revertible changes; Vercel instant rollback to the previous deployment; history purge is the only non-trivially-reversible step (backup mirror made first).

---

## 14. Budget & resourcing (indicative)

| Role | Involvement |
|---|---|
| Senior frontend (lead) | full-time, 10 weeks |
| Frontend (mid/junior, the original author) | pairing on Phases 2-3 (knowledge transfer); owns content extraction and tests |
| Designer (part-time) | tokens sign-off, hero alternative, OG images, Storybook review (~3-4 days) |
| QA / client reviewer | demo sign-offs at each phase end (~0.5 day each) |
| Content/SEO owner (client) | meta copy, service page copy review (~2 days) |
| Optional: DevOps | 1 day for CSP/headers, uptime, Sentry |

Tool costs: Vercel (existing), Sentry (free tier), Cloudflare Turnstile (free), Storybook hosting (Vercel/Chromatic free tier), Playwright/Lighthouse CI (free).

---

## 15. Before / after (the story for the client demo)

| | Before | After |
|---|---|---|
| First load | tens of MB, GIF/iframe hero | ≤ 3 MB, poster-first hero |
| Services | 1 URL, state-dependent, breaks on refresh | 12 indexable, shareable URLs with their own SEO |
| Forms | silent failure, spam-exposed | real success/failure, spam-protected, validated |
| Design | 30 colors, 48 font sizes, 4 button styles | 1 token set, 1 `Button`, documented |
| Accessibility | focus hidden, no landmarks | WCAG 2.2 AA, keyboard + screen-reader tested |
| Maintainability | 1,500-line files, copy-paste | ≤ 250-line components, feature slices, typed content |
| Safety | no tests/CI | tests, visual regression, budgets, previews on every PR |
| Editing content | change JSX in a 1,000-line file | edit a typed data file (CMS-ready) |
| Onboarding | weeks | a day |

**Closing line for the Boss:** *We keep everything the client loves about the look, replace everything that is costing them leads and developer time, and leave behind a system that makes the next ten features cheaper than the last one.*

---

## 16. Immediate next steps (this week)

1. Approve this plan (scope, phases, non-goals) and the three product decisions: **hero approach (§9), form backend (§8.3), font licence (R3)**.
2. Run Phase 0: tag baseline, capture Lighthouse/bundle/axe numbers and visual snapshots.
3. Open the Phase 1 PR stack starting with the blockers (B1, B3, B4, B5, B6, B7, B10), each tiny and independently deployable.
4. Schedule the Phase 1 client demo (before/after performance numbers are the most persuasive artifact we will have).
