# Yari Cabs Web

Premium **vehicle rental** marketing site and **catalogue** — cars, motorcycles, tempo travellers, Volvo-class coaches, chauffeur options, and related copy. Built with **Next.js 16** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run production server
npm run lint    # eslint
```

---

## What this project does

| Area | Description |
|------|----------------|
| **Home (`/`)** | Hero slider, trust marquee, offers, value props, featured fleet, tour packages, testimonials, CTA band — composed in `src/components/home/home-page.tsx`. |
| **Rentals (`/rentals`)** | Full vehicle catalogue with filters and cards (`RentalsCatalog`). Titles, CTAs, and SEO strings are driven by `rentalsCatalog` in `src/config/site.ts`. |
| **Auth** | `/sign-in`, `/sign-up`, `/sign-out` — OTP-style flows with **demo** persistence in `localStorage` (`AuthProvider` in `src/context/auth-context.tsx`). Not a production auth backend. |

Global layout: **`SiteShell`** (sticky glass header, footer). **Mobile** uses a **line hamburger** control opening a sheet **anchored under the header** (`absolute` + `relative` header); page scroll is **not** locked when the menu is open.

---

## System design

### Stack

- **Next.js 16** — App Router, RSC by default, `metadata` API.
- **React 19** — Client components only where needed (`"use client"`).
- **Tailwind v4** — `@import "tailwindcss"` in `src/app/globals.css`; design tokens as CSS variables (`--color-canvas`, `--color-accent`, `--color-hero-gold`, `--hero-chrome`, …).
- **Fonts** — Inter + Outfit via `next/font` (`layout.tsx`).

### Layout & chrome

```
RootLayout
  └── AuthProvider
        └── SiteShell
              ├── glass-header (sticky, overflow-visible)
              │     └── SiteHeader (logo, md+ nav pills, phone, Sign in, Book now, mobile menu)
              ├── {children}   ← page content
              └── SiteFooter
```

- **Hero viewport** (`.hero-viewport`) subtracts `--hero-chrome` so the home hero fits under one sticky header row.
- **Config-driven copy** — Prefer `src/config/site.ts` and `src/config/hero-slides.ts` over duplicating marketing strings.

### Data & auth (current)

- **No database** in-repo for v1 marketing flows.
- **Auth:** client-only session + optional profile map in `localStorage`; demo OTP constant in `auth-context.tsx`.

---

## Project structure (abbreviated)

```
src/
  app/                 # Routes, layout, globals.css
  components/
    home/              # Homepage sections + hero-slider
    layout/            # Shell, header, footer, mobile menu
    auth/              # AuthPageShell, forms
    rentals/           # Catalogue UI
    ui/                # Button, CTA class exports
  config/              # site.ts, hero-slides.ts
  context/             # auth-context.tsx
  lib/                 # utils, phone
```

Path alias: **`@/`** → `src/`.

---

## For AI assistants & contributors

- **`AGENTS.md`** — Full handbook: routes, auth, UI rules, directory map, checklists. **Attach or paste this file** when opening a session with any coding agent.
- **`agent.md`** — Same content as `AGENTS.md`, kept in sync for teams that prefer that filename when sharing instructions externally.

---

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run stitch:pull` | Optional Google Stitch design export helper |

---

## Deploy

Deploy like any Next.js app (e.g. [Vercel](https://vercel.com)). Set environment variables when you add a real API or auth provider; none are required for the current demo UI.

---

## Licence

Private project (`"private": true` in `package.json`). Add a licence file if you open-source the repo.
