# Code Review: VedaPixel (`client/`)

**Reviewer role:** Senior Frontend Engineer (React)
**Stack reviewed:** React 18, Vite, Tailwind CSS v4, framer-motion, react-router, react-helmet-async, react-hot-toast
**Method:** static read of the whole repo (129 files). I did **not** run `npm run build` or `npm run lint`. Items I could not prove statically are marked **(confirm)**.
**Severity:** 🔴 Blocker (broken / harmful, fix now) · 🟠 Major (wrong decision, will hurt you as the app grows) · 🟡 Minor (hygiene / polish)

---

## 1. Verdict

The site looks good and clearly took effort. The visual result is better than the engineering under it. Right now this is a **prototype that was shipped**, not a codebase a team can maintain: three giant components hold most of the app, there is no design system, every concern (routing, layout, scroll, data, forms) is tangled together, and about 100 MB of assets and a lot of dead code ride along.

| Area | Grade | One-line reason |
|---|---|---|
| Architecture | **D** | Components, layout and junk all live in `pages/`; god components; no data/service/hooks layers |
| Design system | **D** | No tokens; 30 distinct hex colors; 48 font sizes; 15 ad-hoc media-query ranges |
| React correctness | **C-** | Crashing route, dead handlers, hook inside component, DOM mutation in effects |
| Performance | **D** | ~107 MB of media, no code splitting, six font families, dead heavy dependencies |
| Accessibility | **D-** | Focus rings removed globally, clickable `<i>`/`<p>`, no landmarks, no labels |
| SEO | **D+** | Meta tags exist only inside a commented-out block; placeholders in JSON-LD |
| Security / privacy | **C-** | Public unauthenticated form endpoints, no spam control, licence risk |
| Tooling / quality gates | **D** | Stock ESLint, no Prettier, no tests, no CI, default README |

### What you did well
- The visual direction is consistent and distinctive, and the animation polish is real.
- Tailwind v4 + Vite is a good modern base, and you used `react-helmet-async` for per-page meta rather than ignoring SEO.
- The Font Awesome CDN link has an SRI hash. The lockfile is committed. `node_modules`/`dist` are not tracked.
- Deployment config (`vercel.json`) exists, with an SPA rewrite.
- Structured data and a sitemap/robots file were attempted. The intent was right; execution is unfinished (see §8).

---

## 2. 🔴 Blockers: fix these first

| # | Problem | Where | Fix |
|---|---|---|---|
| B1 | **`/faqs` crashes.** `<Helmet>` is used but never imported, so rendering throws `ReferenceError: Helmet is not defined`. The footer and sitemap both link to this route. | `client/src/pages/Faq.jsx:77-83` | `import { Helmet } from "react-helmet-async"`. Add an ESLint `no-undef`-aware setup (see §11) so this can't recur. |
| B2 | **Form reports success whether or not it worked.** `mode: "no-cors"` makes the response opaque, and the code then always calls `alert("Form submitted successfully!")`. The two other forms omit `no-cors`, so they likely fail on CORS instead **(confirm)**. The three forms are inconsistent. | `Contact.jsx:41-46`, `ContactPage.jsx:~391, ~445` | Put submissions behind one `services/forms.js`, use a backend or an endpoint that returns CORS headers, and show success only on a real `ok` response. |
| B3 | **Collaborate form reloads the page on Enter.** `<form>` has no `onSubmit`; submit lives on a `type="button"` click handler. The career form (`:807-809`) is wired correctly. | `ContactPage.jsx:589` | Use `onSubmit` with `preventDefault` on every form; make the submit button `type="submit"`. |
| B4 | **Footer newsletter does nothing.** The email is stored in state; the "send" icon is a `<motion.img>` with no handler and no form. Visitors type an email and it vanishes. | `Footer.jsx:225-240` | Wire it to a real endpoint or remove it. Never ship a fake input. |
| B5 | **`Base.jsx` polls forever for a `<footer>` that doesn't exist.** `document.querySelector("footer")` always returns `null` because `Footer.jsx` renders no `<footer>` element, so the `requestAnimationFrame` retry loop never ends. | `Base.jsx:49-67` | Render a semantic `<footer>`, and replace the polling with a `ref` + `IntersectionObserver` owned by the component that renders the footer. |
| B6 | **Placeholder data live in production.** JSON-LD contains `"telephone": "+91-XXXXXXXXXX"`, `"streetAddress": "Your Street Address"`, `"postalCode": "5600XX"`. | `client/index.html:~47-57` | Fill with real data or delete those fields. Validate with Google's Rich Results Test. |
| B7 | **Team avatars are all the same image.** `susmita` and `shruti` both import `adesh.png`. | `Body.jsx:10-12` | Import the correct files. Then check whether these imports are even used (the team popup is unreachable, see B8). |
| B8 | **Dead-but-shipped team popup.** `isDisabled` is declared with `useState(false)` and never set, so the `onClick={isDisabled ? () => setShowTeamPopup(true) : undefined}` handler can never fire and `showTeamPopup` is never true. About 70 lines of popup JSX are unreachable. | `Body.jsx:20, 25, 458, 959-961` | Decide: build the feature, or delete the state, popup, and imports. |
| B9 | **Wrong font path in `index.css`.** It uses `url('../fonts/garota_sans/…')`. From `src/index.css` that resolves to `client/fonts/`, which doesn't exist (fonts are in `src/fonts/`). The per-component CSS files in `src/CSS/` use the same string, which **is** correct from that folder. So the same font is declared in six places with two different resolutions. | `src/index.css:31-37` vs `src/CSS/Body.css:3`, `Contact.css:3`, `Industries.css:3`, `ServiceInfoPage.css:3`, `Services.css:3` | Declare `@font-face` exactly once (`@theme`/`index.css`) with a correct path. **(confirm in the Network tab which declaration wins.)** |
| B10 | **Unguarded `window.gtag`.** An ad blocker (very common) makes `gtag` undefined, and every route change throws. It also double-counts the first page view (`index.html` already calls `config`). | `components/common/AnalyticsTracker.jsx:8`, `Footer.jsx:~117` | `window.gtag?.(...)`, one source for the GA ID (`VITE_GA_ID`), and configure `send_page_view:false` in the HTML snippet. |

---

## 3. Architecture (strict)

### 3.1 Folder structure: 🟠
- `src/pages/` contains **everything**: routed pages (`Faq`, `Blogs`, `ContactPage`), shell/layout (`Base`, `LandingPage`, `MainSection`), shared UI (`Menu`, `Footer`, `WhatsAppFloat`, `ScrollToTop`, `Face`, `ScrollNodes`, `InfiniteScrollNodes*`), a three.js scene, and junk (`Sample.html`, `Sample2.html`, `BackUp.html`, `text.txt`, an empty `Front.jsx`).
- `src/components/` has two files. The intended structure was abandoned after the first day.
- There is no `data/`, `hooks/`, `utils/`, `services/`, `config/` or `layouts/`. All content, API calls and helpers are inlined in components.
- The app lives in `client/` but the repo has no `server/`. Either rename the root or flatten it.
- Mixed naming: `page.jsx` (lowercase), `Base.jsx`, `CSS/` (uppercase folder) vs `fonts/`, assets with spaces (`Social Icons.png`, `Services content 1.0.docx`). **Case-sensitive Linux/Vercel builds break on casing mismatches that Windows hides.**

**Target structure** (suggested):
```
src/
  app/            router.jsx, providers.jsx, App.jsx
  layouts/        RootLayout.jsx (Menu + Outlet + Footer + WhatsApp)
  pages/          Home, About, Services, ServiceDetail, Contact, Faq, Blogs, NotFound
  features/
    contact/      ContactForm, CollaborateForm, CareerForm, useContactForm, api.js
    services/     ServiceCard, Marquee, serviceData.js
    faq/          Accordion, faqData.js
  components/ui/  Button, Heading, Card, Field, Container, Accordion
  hooks/          useMediaQuery, useInView, useScrollProgress
  data/           services.js, faqs.js, team.js, blogs.js
  services/       api client, analytics
  styles/         tokens (@theme), base, fonts
  assets/
```

### 3.2 Routing and shell: 🟠
- **The route table is inside `LandingPage.jsx`** (`:222-230`), nested in `Base.jsx`, rendered by `App.jsx`. A component named "LandingPage" that owns the router, the footer and the scroll reset is a naming *and* design error. Define routes in one `router.jsx` and use a **layout route** (`<Outlet/>`).
- **`Base.jsx` is a god component** (≈130 lines, ≥6 responsibilities): page background, three different scroll trackers (`useScroll`, a raw `window` listener, `scrollY.on("change")`), menu-visibility policy (magic `350`), a mobile `IntersectionObserver`, a cross-frame `postMessage` handler, an imperative 2.3 s scroll-jack, and route-dependent rendering (`pathname === "/"`) of `Face`, `Menu` and WhatsApp. Split into small hooks plus a layout component.
- **The app shell is split across two files.** `Menu` and `Face` render in `Base`; `Footer` renders in `LandingPage`.
- **No 404 route.** Unknown paths render the shell plus footer, and Vercel's catch-all rewrite returns HTTP 200 (a "soft 404" that Google dislikes).
- **`/serviceInfo` is driven by `location.state`.** `ServiceInfoPage.jsx:42-52` reads `location.state.askedService`. Refresh, deep link, or a shared URL loses the state and the page shows "Loading..." forever, while `console.warn("No service received in state")` fires on every normal visit. Use `/services/:slug` + `useParams`; it also fixes SEO (12 services currently share one URL, so none can be indexed) and canonical URLs. `ContactPage` uses the same trick for the "career" jump.
- **Inconsistent route naming:** `/contactus`, `/serviceInfo`, `/faqs`, `/about`. Pick kebab-case.
- **No code splitting.** There is no `React.lazy`, `Suspense` or error boundary anywhere. Every page ships in one bundle. Add route-level lazy loading and a top-level `ErrorBoundary`.
- `main.jsx` imports unused `Router`/`Route` and puts `BrowserRouter` outside `StrictMode` (legal, unusual).

### 3.3 God components and embedded data: 🟠

| File | Lines | Problem |
|---|---|---|
| `ServiceInfoPage.jsx` | 1531 | About 1,170 lines are a `let serviceInfo = {...}` object **declared inside the component**, so it is rebuilt every render. 12 services × technologies/expertise/whyUs/process/faq. Move to `data/services.js` (or JSON/CMS). |
| `Body.jsx` | 1034 | 11 `useState`, 11 `useEffect`, ~80 lines of commented-out JSX, the same gradient heading repeated 4×, a hook defined inside the component. |
| `ContactPage.jsx` | 1007 | Three forms (contact, collaborate, career) + layout + 4 observers + three overlapping width states. |
| `Contact.jsx` | 355 | Near-duplicate of the collaborate form in `ContactPage`. |

There is no container/presentational split: data, effects, DOM queries and JSX are interleaved, so nothing can be tested in isolation.

### 3.4 Duplication: 🟠
- `InfiniteScrollNodes.jsx`, `InfiniteScrollNodes2.jsx`, `InfiniteScrollNodes3.jsx` (199/177/177 lines): the same component with a different array. → one `<Marquee items direction speed>`. Data inconsistencies already crept in: `link: "Web"` vs the lowercase key `web`; "Devops Services" links to `cloud`, which is commented out of the Services page; "Machine Learning" and "Artificial Intelligence" both point to `ai`.
- `Contact.jsx` ≈ collaborate form in `ContactPage.jsx`: same fields, same Apps Script URL, same validation, same ~12× pasted input class string, same `PhoneInput` config.
- FAQ accordion implemented twice (`Faq.jsx:90-110`, `ServiceInfoPage.jsx:~1433-1491`).
- `Blogs.jsx`: six hand-copied cards (and they drifted: the first has `xl:w-[30%]` and no border, the others differ). The data array is commented out at the top. The search box has no state.
- Menu link classes pasted 3×; footer link classes (≈180 chars) pasted 4×; `steps` array duplicated between `Body.jsx` and the dead `OurProcess.jsx`.
- **Seven separate `isMobile`/`windowWidth` states** with their own resize listeners and **different breakpoints** (768 in some, 1024 in `ServiceInfoPage`, more in the contact forms): `Body`, `Menu`, `Footer`, `ContactPage`, `Contact`, `ServiceInfoPage`, `Face`.

### 3.5 No data / service / validation layers: 🟠
- No API client. `fetch` is inlined in click handlers; the three Google Apps Script URLs are hard-coded and copied (`Contact.jsx:~36`, `ContactPage.jsx:~391, ~445`, plus a commented-out old one). `import.meta.env` is never used and there is no `.env.example`.
- Validation is hand-rolled and duplicated. Use `react-hook-form` + `zod` and a shared `useContactForm`.
- Content (services, FAQs, team, industries, process steps, blogs) lives inside JSX. Marketing copy changes should not need a React deploy or a diff in a 1,000-line component.

### 3.6 React-specific mistakes: 🟠
- **A hook defined inside a component.** `useSmoothVisibility` is declared inside `Body` (`Body.jsx:64-107`), so it is a new function every render, and its effect depends on `visible`, so it removes and re-adds a scroll listener every time visibility flips. Move it out and use `IntersectionObserver` (`react-intersection-observer` is already a dependency).
- **Direct DOM styling inside effects** (`Body.jsx:~355-410`): `querySelectorAll(".process-step")`, then sets `style.color`/`style.borderTopColor`. The node list is captured once at mount, but those nodes are conditionally rendered by `isMobile`, so after a resize it is stale. It also competes with React's own `className` for the same elements. Drive it from state.
- **Five-plus unthrottled scroll listeners** (`Body.jsx` ≈5, `ContactPage.jsx:170`, `Base.jsx:29`) calling `getBoundingClientRect` and `setState` on every event. Use `IntersectionObserver` / framer's `useScroll`.
- **State derived in effects.** `isFilled`/`collabFilled`/`careerFilled` are `useEffect` + `setState` (`Contact.jsx:105-112`, `ContactPage.jsx:~50-65`). Compute during render. Same for `showWhatsapp` from `pathname` (`Base.jsx:44-47`).
- **Stale/unstable subscriptions:** `Base.jsx:75-98` re-subscribes its `message` listener on `userScrolled` change and assumes `landingRef.current` is non-null. The handler also **does not check `event.origin`** and any frame can post `INTRO_VIDEO_ENDED`.
- **Render-time `window` access:** `window.innerWidth` is read during render (`Body.jsx:~241`). That breaks SSR/prerender and tests, and `Footer.jsx:25-27` computes `isMobile` once with no resize listener, so rotating a device leaves the wrong layout. Most of these `isMobile` forks should be CSS (`hidden md:block`, `md:hidden`).
- **Missing or wrong `key`.** In the marquee components the `key` is on the inner `<div>`, not the mapped `<Link>`, so React warns. Index keys appear in ~14 places (`Body.jsx:502`, `Faq.jsx:89`, `Industries.jsx:63`, `ServiceInfoPage.jsx:1267/1322/1367/1400/1423/1489`, `Services.jsx:202`, others). Static lists make them low risk, but use titles/ids.
- **Inline objects recreated each render:** framer `variants` in `Services.jsx:27-91`, `AboutPage.jsx:57-92`, `Footer.jsx:29-49`; `navItem` is a render helper (not a component) in `Body.jsx:~222-240`. Hoist constants to module scope.
- **Memory/GPU leak in the dead 3D scene:** `new THREE.BoxGeometry(...)` inside render (`PixelCubeScene.jsx:99-103`). Moot only because the file is never imported (§9); delete it.
- `Menu.jsx` calls `controls.start(...)` but never attaches `animate={controls}`, so the animation does nothing. `Services.jsx:21` creates `useAnimation()` and an unused `useInView`. `layout` props sit on every service card (layout thrash).
- Mutable `let` for constants (`let faqJSON` `Faq.jsx:8`, `let serviceInfo` `ServiceInfoPage.jsx:54`). Use `const` at module scope.
- No `useCallback`/`memo` anywhere. That is fine for most components here, but `lazy`/`Suspense`/`memo` are all absent, so you also have no evidence you thought about render cost.

---

## 4. Design system (strict)

### 4.1 No design tokens: 🟠
`index.css` is `@import "tailwindcss";` with **no `@theme` block and no CSS variables**. Measured across `pages/`, `components/` and `CSS/`:

- **314 hex literals, 30 distinct 6-digit values.** Top: `#bbabeb` ×55, `#6a6185` ×40, `#c8c1c1` ×37, `#f8f9fa` ×24, `#101820` ×24, `#b19cd9` ×21, `#c7b9f6` ×20, `#818181` ×18, `#989ba1` ×17. The same color is written in different casing (`#BBABEB` / `#bbabeb`), so find-and-replace is unreliable.
- **215 arbitrary color classes** (`to-[#6A6185]` ×22, `from-[#C7B9F6]` ×14, `via-[#A699D9]` ×12 …).
- **Near-duplicate backgrounds:** `#101820`, `#0e141d`, `#192029`, `#0b0c10`, `#1a1c22`. Off-palette strays in the dead `OurProcess` (`#3B3434`, `#A891FF`, `#2c2626`) and `#aaff99`/`#99aaff`/`#ff99e8`.
- **241 arbitrary font sizes** across **48 distinct values** (`text-[1rem]` ×24, `text-[24px]` ×15, `3rem` ×19 …) plus 73 `text-[clamp(...)]` with 26 distinct expressions. `16px` vs `1rem`, `24px` vs `1.5rem`, `1.3/1.35/1.4rem`, `1.7/1.75/1.8rem` are drift, not design. The built-in scale is barely used (`text-xl` ×9 … 24 uses vs 241 arbitrary).
- **Sub-legible text:** `text-[7px]` ×4, `text-[10px]`, `text-[11px]` ×2, `0.6rem` ×2.
- **1,222 arbitrary-value classes in total** (`ContactPage` 151, `Body` 128, `ServiceInfoPage` 88, `Contact` 73). 399 of them are arbitrary spacing/size values, with magic offsets like `mt-[192px]` (compensating for a fixed header, not tied to its height), `mt-[100px]` ×8.
- **Radius and shadow chaos:** `rounded-md`, `rounded-[8px]`, `rounded-[10px]`, `rounded-[clamp(4px,1vw,10px)]` all describe the same corner. Four rgba shadow literals, with several one-offs.
- **z-index:** `z-10/20/30`, `z-[100]`, `z-999`, `z-[9999]`, ad hoc, no scale.

**Fix:** a `@theme` block with roles (`--color-bg`, `--color-surface`, `--color-accent`, `--color-accent-strong`, `--color-text`, `--color-text-muted`), a 6-8 step type scale, radii, shadows, z-index scale and breakpoints. Then ban arbitrary hex via lint.

### 4.2 Tailwind v4 is configured like v3: 🟠
- `tailwind.config.js` is a v3-style file, but the project is on `tailwindcss ^4.1` with `@tailwindcss/vite` and `@import "tailwindcss"`. **Tailwind v4 ignores the JS config unless you load it with `@config`**, and a search for `@config`/`@theme` in `src` returns nothing. So the custom `lg: 1025px` breakpoint (and the `content` globs) are very likely **not applied**.
- That likely explains the 77 arbitrary `[@media(...)]` classes across 12 files and **15 distinct ranges**, including a hack pinned to a 2px-wide window (`min-width:1280px and max-width:1281px`, ×16) and a malformed one with an extra `)` (`ScrollNodes.jsx:~137`).
- **Class typos that silently do nothing:** `lg::w-[73vw]` (`Faq.jsx:85`), `xl:lg:w-[25vw]` (`Services.jsx:203`), `md:-[200px]` (`Body.jsx:~634`), `sm:md:pr-4`, `class=` instead of `className` (`Menu.jsx:113`). Undefined utility classes: `font-garota` (×4; only `.font-garotaSans` exists), `popins`.
- Both `tailwindcss` and `@tailwindcss/vite` sit in `dependencies`; they are build-only.
- `md:px-15 lg:px-15` is a redundant pair; `md:` repeated base values (`mt-[70px] md:mt-[70px]`).

**Fix:** delete `tailwind.config.js`, move everything to `@theme` in CSS (or add `@config`), verify with a build, then delete the media-query hacks.

### 4.3 Three styling systems at once: 🟠
- Tailwind utilities (dominant), **11 plain global CSS files** (~3,300 lines, ~1,700 of them dead), and **28 inline `style={{}}`** across 13 files. CSS isn't scoped (no modules), so `Body.css` (imported by 7 components) leaks into everything.
- **Global class collisions:** `.body-nav` (`Body.css:32` vs `Menu.css:6`), `.begin-card-button` (`Body.css:149` vs `Contact.css:22`), `.about-card`/`.about-card-title` (`Body.css` vs `About.css`), `.service-title`/`.service-desc` (`Services.css` vs `ServiceInfoPage.css`).
- **Same-file duplicates:** `Body.css` defines `@keyframes border-rotate` twice (`:78`, `:317`), `.service-card::before` twice, `.scroll-right` three times; `Menu.css` `.body-nav::after` twice; `Contact.css` repeats `.react-tel-input .country-list` ≈4×.
- `Face.css:102` selects on utility class names (`.h-screen.w-screen.flex.place-items-center.px-20.relative`), so a Tailwind class edit breaks the stylesheet.
- ~49 `!important` in CSS, in addition to the global input reset.
- **41 inline color/shadow literals in JS**, e.g. `color: isActive ? "#b19cd9" : "#d1d5db"` in framer props (`Body.jsx:~265`).

**Fix:** pick one: Tailwind + tokens, with a handful of component classes via `@apply`/`@layer components`. Delete the rest.

### 4.4 No UI primitive layer: 🟠
No `Button`, `Heading`, `Card`, `Field`, `Accordion` or `Container`. What exists instead:
- `SectionWrapper` is used **once** (`AboutPage.jsx:104`) and rendered **empty** in `Body.jsx:~456`. The padding string it encodes (`px-4 md:px-15 lg:px-15 xl:px-30 2xl:px-40`) is pasted in **11 files**.
- Primary CTA gradient string pasted 5× in `Body.jsx` (each with a second border-layer copy), again in `ContactPage` (`:537`, `:756`), while other CTAs use `.rotating-btn`/`.begin-card-button` from CSS, and the menu's "Contact Us" is a `<motion.p>`. **Four different button implementations.**
- Gradient headings (`bg-clip-text`) pasted 11× with the same inline `WebkitBackgroundClip` hack.
- 13 raw `<input>`/`<textarea>` elements with the same ~200-character class string and a **height ladder that goes backwards** (`xl:h-[50px] 2xl:h-[42px]`).
- Props APIs are almost nonexistent: only `SectionWrapper({children})`, `Face({scrollProgress})`, `InfiniteScrollNodes*({direction, baseSpeed})`, `Particles({count})`. No `PropTypes`, no TypeScript.

### 4.5 Typography and fonts: 🟠
- `index.html` loads **six Google font families** (Orbitron, Poppins at 18 weights/styles, Roboto, Ubuntu, Work Sans, DM Sans) in two render-blocking requests; I found only Poppins and Garota Sans used in the JSX. Plus **Font Awesome 7 from a CDN** (full CSS + webfonts, duplicated in a commented copy) for a handful of icons, **plus `lucide-react`**. Pick one icon system (lucide) and self-host fonts with `font-display: swap`.
- Garota Sans files are named `...-FFP.ttf` and shipped with a `FREE_FOR_PERSONAL_USE_ONLY` licence PDF in the repo. Using them on a commercial agency site is a **licence risk**; buy the licence or replace the font.
- `@font-face` is declared in six files (see B9). `Contact.css` declares Bold, while the rest declare Regular only, so `font-bold`/`font-semibold` on `font-garotaSans` elements (`MainSection.jsx:30`) renders **faux bold** anywhere Bold isn't loaded. **(confirm)**

### 4.6 Responsive strategy: 🟠
- Responsiveness is split three ways: Tailwind prefixes (`sm` 132, `md` 317, `lg` 133, `xl` 67, `2xl` 104 uses), the 15 arbitrary media ranges, and JS width checks. **JS thresholds 768/1024/1536 happen to match `md/lg/2xl`, but 400, 500, 1280 and 1560 do not.**
- The contact form container computes inline `borderRadius`/layout from `windowWidth <= 400/500/640/1024/1280/1560` (`Contact.jsx:~267`, `ContactPage.jsx:~660`). That is five thresholds that CSS should handle.
- `Menu.jsx:106` renders `isMobile ? hamburger : desktop links` as a JS fork instead of `md:hidden`/`hidden md:flex`. First paint can flash the wrong layout.
- `Body.jsx:241-254` has its own resize handler purely to compute sidebar `left/top` from `window.innerWidth >= 1024 ? "10vw" : "32px"`, which is one `lg:` class.
- Heavy `vh`/`vw` sizing for text boxes (`h-[6vh]`, `w-[25vw]`); `h-screen` on the hero instead of `dvh` (mobile address-bar jump). `Blogs.jsx` cards use `w-[30%]` with no mobile breakpoint, so on phones each card shrinks to 30% width. Fixed `h-[450px]` cards will clip longer text.
- **Fix:** one `useMediaQuery`/breakpoint source, mostly CSS, no JS forks for layout.

### 4.7 Animation architecture: 🟠
Four unrelated motion systems with no shared config:
1. **framer-motion:** ~62 `motion.*` elements and 22 `whileInView` blocks, plus the imperative `animate()`.
2. **CSS keyframes** (`border-rotate`, `scroll-left/right`, `moveGrid`, `gridDrift`, `shake` …).
3. **Media:** GIF/WebM/MOV, plus a **Framer-exported site embedded as an `<iframe>`** (`Face.jsx:33` → `public/framerFace.html`, 182 KB) coupled to React by an untyped `postMessage` contract and fade ranges hard-coded per device bucket.
4. **three.js** (`PixelCubeScene.jsx`), dead code, never imported.

Problems:
- Durations/easings are scattered literals (`duration: 0.6` ×14, `0.5` ×8, `"easeOut"` ×27 …). There are no shared transition presets, and no central variants.
- **Scroll-jacking:** `Base.jsx:~86` drives `window.scrollTo` with framer's `animate()` for ~2.3 s after the intro video ends. Users lose control of their scroll.
- **Zero `prefers-reduced-motion` handling.** The only matches in `src` are the unused Vite template `App.css`. The infinite marquees can't be paused (no keyboard/touch pause; they pause on mouse-enter only), which is a WCAG 2.2.2 issue. Add `<MotionConfig reducedMotion="user">` and a CSS `@media (prefers-reduced-motion: reduce)` block.
- JS timers where CSS would do: `setInterval(..., 1400)` rotating headline words (`Body.jsx:~297`).
- Performance: up to 20 px `backdrop-blur` and `blur()` on 11+ cards (`Services.jsx:73-91`), five simultaneous infinite marquees, a doubled item array inside an already hand-duplicated list (`InfiniteScrollNodes.jsx:44-84` then `[...items, ...items]`).
- A second animation runtime (Framer's published runtime) plus `framer-motion` plus three.js is a lot of weight for a marketing site.

---

## 5. Accessibility 🟠/🔴

| Issue | Where | Fix |
|---|---|---|
| **Focus indicators removed globally** (`outline: none !important; box-shadow: none !important` on every input/textarea/select, again for `:focus`/`:focus-visible`), with a comment claiming it is "accessibility-safe". I found **0** `focus:ring`/`focus-visible:` styles anywhere. Keyboard users cannot see where they are in any form. | `src/index.css:3-31` | Delete the reset; add a visible `:focus-visible` ring token. |
| **Clickable `<i>` as buttons.** The mobile menu open/close controls are `<i class="fa-solid …" onClick>`: not focusable, no role, no label, no `aria-expanded`. The close icon even uses `class=` (`Menu.jsx:113`). | `Menu.jsx:112-139` | Real `<button aria-label aria-expanded aria-controls>`, Escape to close, focus trap. |
| **`<p>` used as links/buttons:** in-page nav items are `<motion.p onClick={scrollIntoView}>` (`Body.jsx:~260-270`); "Contact Us" is a `motion.p` inside a `Link`. | `Body.jsx`, `Menu.jsx:~120` | `<a href="#id">`/`<button>`. |
| **No landmarks.** 0 `<main>`, 0 `<nav>`, 0 `<header>`, 0 `<footer>` in the app; no skip link. | whole app | Add semantic landmarks in the layout. |
| **Heading structure broken.** Section titles are styled `<p>`. Home, About, Services, ServiceInfo, Contact, FAQ have **no `<h1>`**; `/blogs` has **six** `<h1>`s (one per card). | all pages | One `<h1>` per page, `<h2>/<h3>` for sections. |
| **Forms have no labels.** 14 inputs, 1 `<label>` (the file upload). Placeholders carry the meaning; `*` is the only "required" signal; no `required`/`aria-required`/`aria-invalid`/`aria-describedby`; errors are a red border + shake + toast only. | `Contact.jsx`, `ContactPage.jsx`, `Footer.jsx:225`, `Blogs.jsx:20` | `<label>` per field, inline error text linked via `aria-describedby`. |
| **Accordions without ARIA.** FAQ buttons lack `aria-expanded`/`aria-controls`; collapsed panels stay in the reading order (`max-h-0 overflow-hidden`); open panels are capped at `max-h-40` and **clip long answers**. State is shown by swapping an `up`/`down` `<img>` with no alt. | `Faq.jsx:90-116`, `ServiceInfoPage.jsx:~1480-1520` | `<details>` or a proper disclosure pattern. |
| **Icon-only links with no accessible name** and `target="_blank"` without `rel="noopener noreferrer"`: LinkedIn/Instagram (`Footer.jsx:258-281`), WhatsApp float (`WhatsAppFloat.jsx:5-14`). | | `aria-label`, `rel`. |
| **Weak alt text:** all six blog banners share one alt ("Why Every Business Needs a Website in 2026"); `alt="Profile"` for every team member; `alt="send"` on a clickable image; `alt="phone"`/`"email"`; three `<img>` with no alt at all (`Faq.jsx:105,110`, `ServiceInfoPage.jsx:~1506,1508`). | | Describe or mark decorative (`alt=""`). |
| **Contrast.** `#6A6185` on `#101820` ≈ 3.1:1 (fails AA for normal text; it is the end-stop of most gradient headings); `#818181` ≈ 4.5:1 (borderline) is the input and body text color; a `bg-gray-400 text-gray-600` disabled button ≈ 2.7:1; the 7-11 px text is too small regardless. | | Re-pick tokens against WCAG AA. |
| **Modal/popup without dialog semantics:** no `role="dialog"`, `aria-modal`, focus trap or Escape handling. | `Body.jsx:~458` | Moot if you delete the dead popup; otherwise use a proper dialog. |
| **Hidden 1×1 Google Maps iframe** with no title inside a `height:0` wrapper loads a third-party page for nothing visible. | `ContactPage.jsx:~990-996` | Remove, or render a real map. |
| **Hero iframe** is tabbable and gets `scale(1.1/1.2)` cropping hacks on mobile. | `Face.jsx` | `tabIndex={-1}`/`aria-hidden`, or replace with a `<video>`. |
| `index.html` is malformed: a stray `<title class="">`, and a second full `<html>…` document inside a comment block at the bottom. | `index.html:~100, 108-172` | See §7. |

---

## 6. Performance and assets 🟠

- **`client/public/` is 87 MB and `src/assets` is 20 MB.**
  - Three GIFs of ~20 MB each (`bgVideoGif2.gif`, `gifMobile.gif`, `portrate.gif`), an 8 MB `.mov`, and WebMs of ~7 MB, where `bgVideoWebMPortrait.webm` and `portrate.webm` are the exact same size (probable duplicates **(confirm with a hash)**). `src/` doesn't reference the GIFs/MOV directly; check whether `framerFace.html` does, and delete what's unused.
  - PNGs of 1-3.9 MB in `src/assets` (`whyVedapixelBG.png` 3.9 MB, `aboutEntireSectionImg.png` 3.4 MB, team photos ~1.1-1.3 MB, six blog banners ~1.1-1.25 MB each). No WebP/AVIF, no `srcset`, no `width`/`height` (layout shift), and `loading="lazy"` is used almost nowhere.
  - A 297 KB PNG is the favicon, the logo and the JSON-LD image (and the logo exists twice: `public/` and `src/assets/`).
  - These binaries are **committed to git**, so every clone downloads them forever. Compress, convert, host media on a CDN, or use Git LFS.
- **Dead/unused dependencies:** `three`, `@react-three/fiber`, `@react-three/drei` (used only by an unimported file), `react-flags-select` (never imported), and `react-intersection-observer` (imported once, unused). Tailwind packages in `dependencies`. `@types/react@19` / `@types/react-dom@19` in a JS project on React 18.
- **No code splitting** (§3.2), no `manualChunks`, no compression plugin.
- **Render-blocking third-party:** six Google font families, Font Awesome CSS, and GTM placed before `<meta charset>`.
- **Unused imported assets:** `Footer.jsx:4-12` imports `emaill`, `phone`, `whatsapp`, referenced only in comments; `Menu.jsx:7-8` imports `email`/`phone` unused; likely orphaned files (`bg-face.png`, `helloBG.png`, `whyVpBG.png`, `aboutbg.png`, `react.svg`, `Social Icons.png`, `vite.svg`) **(confirm with a bundle analysis)**.
- **Hosting config (`vercel.json`):** the `/(.*)` → `/` rewrite makes any missing asset return `index.html` with 200; `.webm` gets a `Content-Type` header but no `Cache-Control`/immutable caching; no security headers.

---

## 7. SEO 🟠

- Per-page `<Helmet>` exists on 5 of 7 pages (`AboutPage`, `Body`, `ContactPage`, `Faq` (crashes, B1), `Services`). **`Blogs` and `ServiceInfoPage` have none**, so they inherit the home title and description.
- **Canonical, Open Graph, Twitter and `theme-color` tags exist only inside a ~65-line commented-out copy of the HTML document at the bottom of `index.html`** (it even contains its own `<!DOCTYPE>`/`<html>`). The live head has none of them. The per-page `canonical` lines are commented out too. The OG image URL it references (`/og-image.jpg`) doesn't exist in `public/`.
- JSON-LD has placeholder values (B6); its `sameAs` links don't match the social links in the footer.
- Twelve service pages share a single URL (`/serviceInfo`), so they can't be indexed or shared individually (§3.2).
- `sitemap.xml` lists five URLs, has no `lastmod`, and omits `/blogs` and every service. Domain is inconsistent: `www.vedapixel.com` (sitemap/robots/JSON-LD) vs `vedapixel.com` (the commented canonical).
- Client-side rendering only: crawlers other than Google's see an empty `<div id="root">`. For a marketing site, prerender (e.g. `vite-ssg`/`vite-plugin-prerender`) or move to a meta-framework.
- GA: the ID is hard-coded in `index.html` (×2) and `AnalyticsTracker.jsx` (×1); first page view double-counts; there is no cookie-consent step (relevant if you have EU/UK visitors).

---

## 8. Security and privacy 🟠

- **Three public, unauthenticated Google Apps Script endpoints are hard-coded in client code**, with **no CAPTCHA, honeypot or rate limit**. Anyone can spam them. Put the URLs in `VITE_*` env vars, add a honeypot + Turnstile/reCAPTCHA, and enforce limits server-side. (An Apps Script URL is public by design; the control must live on the script side.)
- **Career form uploads the resume as base64 in `FormData`** (`ContactPage.jsx:~421-448`) with no visible size/type validation; Apps Script has payload limits, so large files will fail silently. Validate type and size client-side and provide real error feedback.
- `.gitignore` ignores `*.local` but not `.env`, `.env.*` or `.env.production`. Add them before anyone creates one.
- `public/Services content 1.0.docx` (an internal content draft) is publicly downloadable at `/Services content 1.0.docx`.
- `dangerouslySetInnerHTML` of a pasted Framer HTML dump in `pages/page.jsx:83` (injects external scripts into `document.head`). The file is dead, so delete it.
- No security headers in `vercel.json` (CSP, `X-Frame-Options`/`frame-ancestors`, `Referrer-Policy`, `X-Content-Type-Options`).
- `postMessage` handler without `event.origin` check (`Base.jsx:75-98`).
- Contact details are inconsistent and duplicated: footer phone `+91 9036354261` (×4 in `Footer.jsx`) vs WhatsApp `919036354263` (`WhatsAppFloat.jsx:5`, with a leftover "replace with your number" comment). Put contact data in one constant.
- Third-party content with a licence/ToS question: the Garota Sans fonts (§4.5), the Framer export (`framerFace.html` is titled "My Framer Site" and loads `framerusercontent.com` scripts at runtime).
- `npm run dev` uses `vite --host`, which exposes the dev server to the LAN by default. Use it only when you need it.

---

## 9. Dead code and hygiene 🟡 (but large)

**Delete (no importer found):**
- `src/pages/Sample.html` (5,056 lines), `Sample2.html` (5,118), `BackUp.html`, `text.txt`, `Front.jsx` (0 bytes)
- `src/pages/page.jsx` (a Framer paste; also imports `../styles/page.css`, a folder that doesn't exist)
- `src/pages/OurProcess.jsx`, `PixelCubeScene.jsx`, `AnimatedGridBackground.jsx` (+ its CSS)
- `src/App.css` (Vite template), `CSS/Front.css` (883 lines, Framer dump), `CSS/page.css` (798), `CSS/Services.css`
- `public/vite.svg`, `src/assets/react.svg`, the `.docx`

**Console noise:** `Contact.jsx:56,97`, `ContactPage.jsx:98,101,408,462`, `ServiceInfoPage.jsx:46,49`. The `console.warn("No service received in state")` fires on every normal visit.

**Commented-out code (remove, git remembers):** `Body.jsx:160-186, 234-281, 480-570`; `AboutPage.jsx:10-56, 154-224` (the Mission/Vision/Story cards were commented out, so the page no longer delivers what its meta description promises); `Footer.jsx`, `Menu.jsx`, `Services.jsx`, `LandingPage.jsx`, `Base.jsx`, `ContactPage.jsx`, `ServiceInfoPage.jsx`, and the bottom 65 lines of `index.html`.

**Unused imports/variables** (hidden by the lint config, §10): `LandingPage.jsx` (`Menu`, `Body`, `Contact`, `ContactPage`, `Blogs`, `ServiceInfoPage` …), `Base.jsx` (`ServiceInfoPage`), `MainSection.jsx` (`AboutPage`), `main.jsx` (`Router`, `Route`), `Menu.jsx` (`SectionWrapper`, `email`, `phone`), `Body.jsx` (`isDisabled` branches, team imports).

**Style:** `import React from "react"` in 36 files (unnecessary with the modern JSX transform); emoji in comments (`// ❌ If user already scrolled → DO NOTHING`, `// 👈 custom fix`); mixed quotes/indentation; typos in user-facing copy ("Solve real Business Problems systems that", "How do you manage changes during app development" with no `?`, "Iot Development", `WEB DEVELOPMENTS`); Instagram link carries `igsh=…&utm_source=qr` tracking params; copyright year hard-coded.

**Footgun:** `ScrollToTop.jsx` scrolls to `top: 1` (not 0) and comments "smoothly" while using `behavior: "instant"`.

---

## 10. Tooling and quality gates 🟠

- **ESLint is the stock Vite template.** `no-unused-vars` is set with `varsIgnorePattern: '^[A-Z_]'`, which **silences every unused component import** and is why §9's unused imports survive. `ecmaVersion: 2020` conflicts with `parserOptions` `'latest'`. Missing: `react/jsx-uses-vars`/`no-undef` for JSX (would have caught B1), `jsx-a11y`, `no-console`, `react/prop-types` (or TypeScript).
- No Prettier, EditorConfig, Husky/lint-staged, tests (no runner, no `test` script, no spec files), CI, TypeScript/`jsconfig`, or path aliases (everything is `../../`).
- `package.json`: `name: "client"`, `version: "0.0.0"`, no `engines`. `client/README.md` is the untouched Vite template and there is no root README: no setup, env or deploy notes.
- `.env.example` absent; `import.meta.env` unused.

---

## 11. Prioritised roadmap

**Phase 0: hotfixes (same day)**
B1 (Faq import), B3 (form `onSubmit`), B4 (newsletter: wire or remove), B5 (add `<footer>`, drop the polling), B6 (JSON-LD placeholders), B7, B10 (`gtag` guard). Add `.env*` to `.gitignore`.

**Phase 1: clean and slim (1-2 days)**
Delete everything in §9. Remove `react-flags-select`, the three.js packages, `@types/react*`; move Tailwind to `devDependencies`. Move Apps Script URLs and GA ID to `VITE_*` env vars + `.env.example`. Remove/compress the GIFs, MOV and duplicate WebMs; convert PNGs to WebP with explicit dimensions and `loading="lazy"`; drop unused Google font families and the Font Awesome CDN.

**Phase 2: design system (2-3 days)**
`@theme` tokens (color roles, type scale, radii, shadows, z-index, breakpoints). Fix or remove `tailwind.config.js`. Build `Container`, `Heading`, `Button`, `Card`, `Field`, `Accordion`. Merge `InfiniteScrollNodes*` into `Marquee`, `Contact`/`ContactPage` forms into `features/contact`. Replace the seven `isMobile` states with CSS (and one `useMediaQuery` where truly needed). Delete the 15 media-query hacks and per-component global CSS.

**Phase 3: architecture (3-5 days)**
`router.jsx` with a layout route, 404, lazy routes, `ErrorBoundary`; `/services/:slug`; kebab-case routes; split `Base`/`Body`/`ContactPage`/`ServiceInfoPage`; extract `data/`; add `services/` + `react-hook-form` + `zod`; replace scroll listeners and DOM-style effects with `IntersectionObserver`/`useScroll`; validate `postMessage` origin or drop the iframe.

**Phase 4: accessibility, motion, SEO (2-3 days)**
Restore focus rings; real buttons/links; landmarks; one `<h1>` per page; labels + error text; accordion ARIA; alt text; contrast tokens; `MotionConfig reducedMotion="user"`, a CSS reduced-motion block and marquee pause; Helmet on every page; move canonical/OG/Twitter into the live head; fix sitemap; prerender; cookie consent for GA.

**Phase 5: guardrails**
ESLint (a11y, `no-undef`, unused-vars without the capital-letter escape, `no-console`), Prettier, EditorConfig, Vitest + Testing Library smoke tests per route, Husky + lint-staged, CI (lint + build + test), real README, `engines`, optional TypeScript migration.

---

## 12. Caveats and items to confirm
- Static review only. Please run `npm run build` and `npm run lint`; I expect many lint errors.
- **Confirm:** Tailwind v4 is ignoring `tailwind.config.js` (check whether `lg` really is 1025px in the built CSS); which `@font-face` declaration wins (B9); whether `bgVideoWebMPortrait.webm` and `portrate.webm` are byte-identical; which `public/` media and `src/assets` files are actually unreferenced (run a bundle analysis); whether the career/collaborate Apps Script calls fail on CORS in the browser.
- Counts (hex colors, arbitrary classes, media-query ranges, line counts) come from grep-style scans of `pages/`, `components/` and `CSS/`; treat them as accurate to within a few percent.
