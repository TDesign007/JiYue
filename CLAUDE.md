# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

保质期 (Warranty Tracker) — a mobile-first warranty/membership management PWA built with Vue 3, TypeScript, and Vite. Tracks product warranties, expiry dates, and provides calendar-based reminders. All data persists to localStorage (no backend).

## Commands

```bash
npm run dev       # Start dev server (Vite)
npm run build     # Type-check with vue-tsc then build with Vite
npm run preview   # Preview production build
```

No test runner or linter is configured.

## Architecture

**Single-page app without Vue Router.** Navigation is handled by a reactive `currentTab` ref in the store — `App.vue` conditionally renders page components (`HomePage`, `DashboardPage`, `DiscoverPage`, `SettingsPage`) based on this value.

**Store pattern (`src/store.ts`):** All application state is exported as individual `ref()`s and `computed()`s from a single store module. There is no Vuex/Pinia. Components import these directly. A deep watcher auto-saves to `localStorage` under key `warranty_app`.

**Key types (`src/types.ts`):** `Product`, `Category`, `Template`, `ThemeConfig`. Also exports utility functions `getProductStatus()` and `getDaysRemaining()` used across components for expiry status calculations.

**Component structure:**
- `App.vue` — shell with tab bar, modals (add/edit, delete confirm, scan, template confirm), toast system. Uses Vue `provide`/`inject` to pass modal state to child components.
- `HomePage.vue` — search, stats cards, calendar view, expiring-soon product lists
- `DashboardPage.vue` — analytics/overview
- `DiscoverPage.vue` — templates and themes
- `SettingsPage.vue` — reminder config, theme customization, category management
- `ProductForm.vue` — add/edit product modal
- `ProductDetail.vue` — product detail view modal
- `CalendarDetail.vue` — date detail modal

**Mock data (`src/mock/`):** Contains mock data files for printers/teams/users — appears to be from a separate feature branch or template, not integrated into the main warranty app.

**Design system:** See `DESIGN.md` for the Figma-inspired design language. Key points:
- Strictly black-and-white interface chrome (`#000000`, `#ffffff`)
- Pill (50px radius) and circular (50%) button geometry
- CSS lives in `src/style.css` (single global stylesheet, no scoped styles in components)
- Chinese language UI throughout

## Data Model

Products have `purchaseDate` and `expiryDate` (ISO date strings). Status is computed dynamically: `expired` (< 0 days), `today` (0), `soon` (1-7), `upcoming` (8-30), `normal` (> 30). Categories are preset (10 defaults) plus user-created ones.
