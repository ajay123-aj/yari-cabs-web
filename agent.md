# Agent handbook (agent.md)

**Maintainers:** Keep this file aligned with **`AGENTS.md`** in the repo root (same handbook; either file can be attached for AI sessions).

---

# AGENTS.md — Handbook for AI coding assistants (Yari Cabs Web)

Use this document when working in this repository (Cursor, Copilot, CLI agents, or any pasted context). It summarizes **product intent**, **system design**, **routes**, **auth**, **UI conventions**, and **rules** so you can ship changes without rediscovering the codebase.

---

## 1. Product overview

**Yari** (`src/config/site.ts`) is a marketing + catalogue web app for premium **vehicle rentals** (cars, bikes, tempo travellers, Volvo-class coaches, chauffeur options, etc.). The tone is luxury/concierge; the UI is dark, glassmorphism, gold + ember accents.

- **Primary catalogue route:** `/rentals` — `rentalsCatalog` in `site.ts` centralizes labels, CTAs, breadcrumb copy, and metadata.
- **Homepage** (`/`): hero carousel, trust strip, offers, value props, featured fleet, tours, testimonials, CTA band. Section anchors align with `navLinks` (`#destinations`, `#offers`, `#support` where used).
- **Auth flows** (`/sign-in`, `/sign-up`, `/sign-out`): OTP-style UX backed by **client-only demo auth** (localStorage). Not production security.

---

## 2. Tech stack

| Layer | Choice |
|--------|--------|
| Framework | **Next.js 16** (App Router) |
| UI | **React 19**, **TypeScript 5** |
| Styling | **Tailwind CSS v4** (`@import "tailwindcss"` in `globals.css`) |
| Fonts | **next/font** — Inter (`--font-inter`), Outfit (`--font-outfit`) |
| Package manager | npm (see `package.json`) |

**Important:** Next 16 may differ from older training data. Prefer this repo’s patterns and `eslint-config-next` over generic Next 13/14 snippets.

---

## 3. Repository map

```
src/
  app/                    # App Router: layouts, pages, global CSS
    layout.tsx            # Root layout: fonts, AuthProvider, SiteShell, metadata
    page.tsx              # Home → HomePage
    globals.css           # Design tokens, glass, hero viewport, utilities
    rentals/page.tsx      # Vehicle catalogue
    sign-in|sign-up|sign-out/page.tsx
  components/
    home/                 # Homepage sections + hero-slider (client)
    layout/               # SiteShell, SiteHeader, footer, mobile menu (client)
    auth/                 # Forms + AuthPageShell (requires variant prop)
    rentals/              # RentalsCatalog, filters, cards
    ui/                   # Button, shared CTA classes
  config/
    site.ts               # site, navLinks, fleet, rentalsCatalog, hero copy, etc.
    hero-slides.ts        # Hero slide definitions
  context/
    auth-context.tsx      # AuthProvider, DEMO_OTP, localStorage session
  lib/                    # utils, phone helpers
```

- **`@/`** is the TypeScript path alias to `src/` (see `tsconfig.json`).

---

## 4. Routes & user-facing behaviour

| Path | Purpose |
|------|---------|
| `/` | Marketing home (`HomePage` composition in `components/home/home-page.tsx`) |
| `/rentals` | Full rentals catalogue (`RentalsCatalog`), SEO metadata from `rentalsCatalog` |
| `/sign-in` | Sign-in form; `AuthPageShell` **`variant="sign-in"`** |
| `/sign-up` | Sign-up + OTP; **`variant="sign-up"`** |
| `/sign-out` | Sign-out confirm; **`variant="sign-out"`** |

**Navigation**

- **Desktop (`md+`):** inline pill nav in `SiteHeader` from `navLinks`.
- **Mobile (`<md`):** hamburger / menu control in `SiteHeaderMobileMenu` — sheet is **`absolute`** under the **`<header>`** (which is `relative isolate`); dimmer is **`fixed`** below the sticky bar. **Do not** set `document.body.style.overflow = 'hidden'` for this menu unless product explicitly requires it (scrolling the page while the menu is open is intentional).

**Header chrome**

- `SiteShell` wraps pages with `glass-header` (**`overflow-visible`** so dropdowns are not clipped).
- **Sign up link was removed from the header**; sign-in remains. Footer may still link to sign-up.

---

## 5. Auth (demo)

- **`AuthProvider`** wraps the app in `layout.tsx`.
- Session: **`localStorage`** key `yari_auth_session`; profiles map `yari_user_profiles`.
- **`DEMO_OTP`** in `auth-context.tsx` (e.g. `123456`) for local flows until a real SMS API exists.
- **`completeSignIn` / `completeSignUp` / `signOut`** mutate client state + storage.

Agents: when touching auth pages, ensure **`AuthPageShell`** receives a valid **`variant`** (`"sign-in" | "sign-up" | "sign-out"`) — TypeScript requires it.

---

## 6. Design system (high level)

- **Tokens:** CSS variables in `globals.css` (`--color-canvas`, `--color-accent`, `--color-hero-gold`, `--hero-chrome`, etc.).
- **Surfaces:** `.glass`, `.glass-panel`, `.glass-header` — frosted gradients + blur.
- **Hero height:** `.hero-viewport` uses `--hero-chrome` so the hero clears the sticky header (single row on mobile after second bar removal).
- **Smooth scroll:** `@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }` in `globals.css`.

Prefer **existing components and tokens** over introducing new design systems.

---

## 7. Configuration as source of truth

- **`src/config/site.ts`:** `site`, `navLinks`, `fleet`, `rentalsCatalog`, trust copy, etc. Marketing text and nav hrefs should be edited here when possible — avoid hardcoding the same strings in multiple components.
- **`src/config/hero-slides.ts`:** Hero carousel content consumed by `HeroSlider`.

---

## 8. Coding rules (project + user expectations)

1. **Scope:** Change only what the task requires. No drive-by refactors or unrelated files.
2. **Consistency:** Match local naming, imports, Tailwind patterns, and component style.
3. **Server vs client:** Default to Server Components. Add **`"use client"`** only when you need hooks, browser APIs, or event handlers in that module.
4. **RSC boundaries:** Do not import server-only modules into client files incorrectly; use composition (e.g. pass server-rendered children into client wrappers) when needed.
5. **Accessibility:** Preserve `aria-*`, labels, focus styles, and `inert` where used on menus/dialogs.
6. **Markdown:** Do not add unsolicited README/docs unless the user asks (this file and README are exceptions requested by the team).

---

## 9. Commands

```bash
npm run dev      # Next dev server
npm run build    # Production build
npm run start    # Run production build
npm run lint     # ESLint
npm run stitch:pull   # Optional: Stitch design sync script
```

---

## 10. Checklist before you finish a task

- [ ] `npm run lint` clean for touched files (and `npm run build` for larger changes).
- [ ] No regressions on **mobile** header/menu and **desktop** nav.
- [ ] Auth pages include **`variant`** on `AuthPageShell` if you touch them.
- [ ] Copy or nav changes consider **`site.ts`** / **`rentalsCatalog`** single source.

---

## 11. Optional diagram (mental model)

```mermaid
flowchart TB
  subgraph app [Next App Router]
    L[layout.tsx]
    L --> AP[AuthProvider]
    AP --> SS[SiteShell]
    SS --> H[SiteHeader + MobileMenu]
    SS --> P[Page: / or /rentals or auth]
    SS --> F[SiteFooter]
  end
  CFG[config/site.ts] --> H
  CFG --> P
```

---

*End of AGENTS.md — keep this file updated when architecture or product rules change materially.*
