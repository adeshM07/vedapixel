# Architecture Fix Plan (8 findings)

Goal: move the codebase from "clean but uneven" to a consistent, industrial React structure, **without changing how the site looks or behaves**.

## Rules
- No visual or behaviour change. Every phase is compared against a snapshot taken before Phase 1.
- Team section markup and photos stay untouched.
- Legacy `src/CSS/` files stay untouched.
- Frozen values (endpoints, GA ID, phone, email, links) never change.
- One commit (or a few) per phase on `dev`, author `adeshM07`. `main` is merged only by the owner.

## Phases

| Phase | Finding | Change | Done when |
|---|---|---|---|
| 1 | Hero talks through `window.postMessage` | Pass an `onEnd` callback from the layout to the hero | No `postMessage` / `message` listener in `src/` |
| 2 | Form logic repeated in components | One `useFormSubmit` hook (state, validation, in-flight guard, toasts) | All three forms use it; hook has tests |
| 3 | Four near-identical scroll rows | One `MarqueeRow` component driven by data | One component, same rows on screen |
| 4 | `Body.jsx` does everything | Split into section components and hooks; remove the unread state | `Body.jsx` only composes (team block stays inline) |
| 5 | Direct DOM manipulation | Process-step highlight driven by React state/props | No `.style.x =` writes in hooks or components |
| 6 | Uneven folder structure | `features/<name>/` for each page area, `layout/` holds only layout; move page logic into hooks | Every route lives in a feature folder |
| 7 | `ui/` primitives unused | Use `Container`, `Heading`, `Button`, `Card` where they reproduce the current styles exactly | Primitives used; snapshot unchanged |
| 8 | Mostly untyped JavaScript | Move `src/` to TypeScript, typed props, services and content | `tsc -b` clean with no `.jsx` left (team code included as is) |

## Verification for every phase
1. `npm run lint`, `npm run typecheck`, `npm test`, `npm run verify:frozen`, `npm run build`.
2. Snapshot compare against the pre-Phase-1 baseline:
   - layout and computed styles of every text, image and field on 8 routes at 375, 800 and 1440px;
   - home scroll states (side navigation, process highlight) every 200px;
   - side-navigation clicks and the intro auto-scroll;
   - all three forms with a **mocked** network, success and failure.

## Status
| Phase | Status | Notes |
|---|---|---|
| 1 | Done | Callback instead of postMessage |
| 2 | Done | useFormSubmit, with tests |
| 3 | Done | One MarqueeRow |
| 4 | Done | Body.jsx split into sections and hooks; team block unchanged |
| 5 | Done | Highlight driven by state |
| 6 | Done | One folder per feature |
| 7 | Done, changed | Container and SubmitButton are used, plus a BlogCard. The unused Button and Card primitives were removed: using them would have changed the design |
| 8 | Done, one exception | src/ is TypeScript. src/config/site.js stays JavaScript on purpose: it holds the frozen values and the guard script imports it directly |

The empty <SectionWrapper> at the top of the home page is intentional: it provides 16px of spacing.
