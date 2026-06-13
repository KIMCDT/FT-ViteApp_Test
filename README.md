# Deloitte. — Finance Transformation Overview

A small Vite + React + TypeScript app that doubles as:

1. A **practice overview** for the Deloitte Finance Transformation capability — Close & Consolidation, FP&A, Treasury, Tax, ERP Transformation, EPM, and Risk & Controls.
2. A **tech demo** of web capabilities that justify a real React build pipeline over a single static `index.html`.

> **Disclaimer.** Independent personal tech demo. Not an official Deloitte communication. All metrics, case studies, and client labels are fictional and illustrative.

---

## What's being demoed

| # | Capability | Where to see it |
|---|---|---|
| 1 | **Routing + code splitting** | All non-Home routes are `React.lazy()`. Open DevTools → Network → JS and navigate around — each route fetches its own chunk. |
| 2 | **Interactive data viz** | Charts on Home, Industries, and every Capability detail page. The Industries pie click-filters the adjacent area chart. Capability detail pages include a slider-driven ROI/payback chart. |
| 3 | **Animations + theme** | Framer Motion page transitions, scroll-triggered reveals, animated number tiles. Light/dark toggle persists to localStorage and respects `prefers-color-scheme` on first load (no flash). |
| 4 | **Filter/search + dynamic form** | Case Studies filters live by industry, capability, and region, with debounced free-text search — all synced to the URL (copy/paste a link and the filters come with). Contact form uses React Hook Form + Zod with field-level validation. |

---

## Stack

- **Vite 6** + **React 18** + **TypeScript 5**
- **Tailwind CSS v4** via `@tailwindcss/vite` (theme tokens live in CSS `@theme`)
- **React Router v6** with `React.lazy()` per route
- **Recharts** for charts
- **Framer Motion** for transitions/reveals
- **React Hook Form + Zod** for form state and validation

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
npm run typecheck  # tsc -b --noEmit
```

---

## Project layout

```
src/
├── main.tsx                 # entry
├── App.tsx                  # ThemeProvider + RouterProvider
├── router.tsx               # lazy route definitions
├── index.css                # Tailwind v4 + theme tokens
├── components/
│   ├── layout/              # Layout, Nav, Footer, PageTransition
│   ├── ui/                  # Card, Badge, Section, MetricTile, ChartCard,
│   │                        # FilterBar, SearchInput, Reveal, Skeleton,
│   │                        # ThemeToggle, Wordmark
│   └── charts/              # 5 Recharts wrappers
├── routes/                  # Home (eager) + 6 lazy routes
├── data/                    # static typed content (capabilities, industries, etc.)
├── hooks/                   # useTheme, useUrlFilters, useDebouncedValue,
│                            # usePrefersReducedMotion
├── lib/                     # theme provider, cn(), Zod schema, format helpers
└── types/domain.ts          # Capability, Industry, CaseStudy, Metric
```

---

## Verification checklist

Open DevTools alongside the app and walk through:

- **Lazy loading.** Network → JS → clear. Visit `/` → `/capabilities` → `/contact`. Each first visit fetches a new `assets/*-[hash].js` chunk. The Home route is in the initial bundle; everything else is split.
- **Routing + deep links.** Hit `/capabilities/fpa` directly in a new tab — renders correctly. Back button returns. Unknown path → branded 404.
- **Theme.** Toggle the sun/moon. `<html>` gains/loses `.dark`. Refresh — choice persists. In a private window with system set to dark, the first paint is already dark (no flash).
- **Charts.** Hover any chart for tooltips. On `/industries`, click a pie slice — URL gains `?industry=…` and the adjacent trend chart filters. On `/capabilities/erp-transformation`, drag the ROI sliders — the payback line + break-even marker update live.
- **Filter URL state.** On `/case-studies`, toggle a few facets and type in the search box. URL updates; copy to a new tab and the filters survive.
- **Form.** On `/contact`, tab through fields blank — errors appear on touch. Submit button stays disabled until the Zod schema is satisfied. Submit shows a 700ms loading state, then success.

---

## Notes

- **No real Deloitte logo.** The wordmark is plain text (`Deloitte.`) — the period is the brand's actual signature. Favicon is a small green dot.
- **No backend.** Contact form simulates a 700ms async submit and shows a success state. The whole app is static-deployable (e.g., to Netlify, Vercel, or any object store).
- **Tailwind v4.** All theme tokens (colors, fonts, shadows) live in `src/index.css` under `@theme`. No `tailwind.config.ts` content scanning is needed.
- **Recharts.** Pinned to v2.x. v3 has a different migration path; v2 is stable and ships everything used here.
