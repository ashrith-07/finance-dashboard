# Finance Dashboard

A premium SaaS finance dashboard built with React 19, Zustand, Recharts, and Tailwind CSS v4. It demonstrates role-based access control, real-time data filtering, chart-driven analytics, and full CRUD operations — all within a polished dark-mode UI designed around OKLCH color science.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Running Locally](#setup--running-locally)
- [Architecture Approach](#architecture-approach)
- [Design System](#design-system)

---

## Overview

This dashboard simulates a real-world SaaS company's financial ledger. It ships with 25 realistic mock transactions (payroll, SaaS subscriptions, ad spend, contractor fees, revenue entries) and gives two distinct user roles different levels of control over that data.

The goal was to build something that feels production-grade: snappy interactions, thoughtful empty states, consistent typography, and a design that communicates financial data clearly without visual clutter.

---

## Features

### Role-Based Access Control

| Capability | Viewer | Admin |
|---|---|---|
| View transactions | ✅ | ✅ |
| Search & filter | ✅ | ✅ |
| Export data | ✅ | ✅ |
| Add transactions | ❌ | ✅ |
| Edit transactions | ❌ | ✅ |
| Delete transactions | ❌ | ✅ |

Switching roles via the top-right toggle immediately shows or hides admin controls. In Admin mode, a persistent indigo banner anchors to the top of the page as a clear visual signal of elevated access.

### Transaction Management (Admin)

- **Add** — slide-over panel with type toggle (Income / Expense), amount, date, category, and optional note fields. Inline validation prevents empty or invalid submissions.
- **Edit** — same panel pre-filled with the transaction's current values.
- **Delete** — confirmation dialog before removal (no accidental deletes).
- All mutations are instant — Zustand updates the store and every derived view (charts, summary cards, count) re-computes automatically with no refresh.

### Filtering & Search

- **Free-text search** — matches against transaction name and category simultaneously.
- **Sort** — by date (newest/oldest) or amount (largest/smallest).
- **Active filter pills** — visible chips show what's active; each has an individual dismiss button. A "Clear all" shortcut resets everything.
- **Smart empty states** — distinguish between "no data at all" and "no results matching your current filters", with actionable prompts in each case.

### Data Export

The Export dropdown (always visible, even in Viewer mode) exports the **currently filtered** list — not the full dataset — so what you download matches exactly what you see on screen.

- **CSV** — header row + one row per transaction, all string values properly quoted.
- **JSON** — pretty-printed array of transaction objects.

Files are automatically named `ledger-export-YYYY-MM-DD.csv/.json`.

### Analytics

- **Balance Trend** (line chart) — cumulative running balance over the last 30 days, built by walking transactions forward in time. Reference line at zero makes deficit periods immediately obvious. Custom tooltip shows the exact balance on hover.
- **Spending Breakdown** (donut chart) — expense totals grouped by category, sorted largest-first. Shows up to 7 categories in the legend with percentage shares and a total spend figure.

Both charts use Recharts with custom-styled tooltips that match the dashboard's dark-mode palette.

### Summary Cards

Three headline metrics computed live from the full transaction set:

- **Net Balance** — total income minus total expenses (green when positive, red when negative)
- **Total Income** — sum of all income entries
- **Total Expenses** — sum of all expense entries (absolute value)

Each card includes a proportional fill bar as a quick visual ratio indicator.

### Responsive Layout

- **Desktop** — full table with Date / Transaction / Category / Type / Amount / Actions columns
- **Tablet** — Category and Type columns collapse; layout remains readable
- **Mobile** — table converts to a card-list layout where each transaction is a stacked block. Admin action buttons are always visible on touch (no hover required)
- Navigation collapses search behind an icon button on small screens; sort control appears inline when search is open

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React 19 | Latest stable; concurrent features available |
| Build tool | Vite 8 | Sub-second HMR, fast production builds |
| State management | Zustand 5 | Minimal boilerplate, no context drilling |
| Charts | Recharts 3 | Composable, responsive, good SVG output |
| Styling | Tailwind CSS v4 | `@theme` tokens for OKLCH design system |
| Fonts | Inter (variable) | Optical sizing, `tnum` feature for tabular figures |

---

## Project Structure

```
src/
├── App.jsx                        # Root shell — wires stores, manages modal state
├── index.css                      # Global design tokens (@theme), base resets
│
├── store/
│   ├── index.js                   # Barrel export for all stores + selectors
│   ├── mockData.js                # 25 realistic seed transactions
│   ├── selectors.js               # Pure filter/sort/aggregate functions
│   ├── useAuthStore.js            # Role state (Viewer | Admin), persisted to localStorage
│   ├── useFilterStore.js          # Search, sort, category, type filter state
│   └── useTransactionStore.js     # Transaction CRUD + Zustand devtools
│
├── components/
│   ├── layout/
│   │   └── TopNav.jsx             # Navigation, search, sort, role toggle, admin banner
│   │
│   ├── cards/
│   │   └── SummaryCard.jsx        # Net Balance / Income / Expense metric cards
│   │
│   ├── charts/
│   │   ├── BalanceTrendChart.jsx  # 30-day cumulative line chart
│   │   └── SpendingDonutChart.jsx # Category breakdown donut chart
│   │
│   ├── table/
│   │   └── TransactionTable.jsx   # Responsive desktop table + mobile card list
│   │
│   └── ui/
│       ├── Badge.jsx              # Income / Expense / Neutral / Accent pill
│       ├── EmptyState.jsx         # No-data and no-results states
│       ├── ExportMenu.jsx         # CSV / JSON export dropdown
│       └── TransactionFormModal.jsx  # Add / Edit slide-over panel
```

---

## Setup & Running Locally

### Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later (bundled with Node)

### Install

```bash
git clone <repo-url>
cd finance-dashboard
npm install
```

### Development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (port may vary — check terminal output).

### Production build

```bash
npm run build
npm run preview
```

The build outputs to `dist/`. The `preview` command serves the production bundle locally for final verification before deployment.

### Lint

```bash
npm run lint
```

---

## Architecture Approach

### State — three independent Zustand stores

Rather than one monolithic store, state is split by concern:

- `useTransactionStore` — owns the transaction array and all mutations (add/update/delete). This is the source of truth.
- `useFilterStore` — owns UI filter state (search query, sort key, type filter, category filter). It has no knowledge of transactions.
- `useAuthStore` — owns the current user role, persisted to `localStorage` via Zustand's `persist` middleware so role survives page refresh.

**Selectors are pure functions** (`selectors.js`), not Zustand selectors. They take state slices and return derived values — fully testable in isolation, with no store dependency. `App.jsx` calls them after subscribing to each store, then passes computed results down as props.

This means:
- A filter change triggers only the filter store's subscribers to re-render
- Transaction mutations don't re-subscribe everything
- Selectors can be unit tested with plain objects, no mocking required

### Data flow

```
useTransactionStore → transactions[]
useFilterStore      → filters{}
                          ↓
                  selectVisibleTransactions(transactions, filters)
                          ↓
               TransactionTable / ExportMenu
```

Charts and summary cards receive the raw `transactions[]` (unfiltered) — they always show the full dataset regardless of what filters are active.

### No prop drilling

`useAuthStore` is consumed directly in components that need it (`TopNav`, `TransactionTable`, `TransactionFormModal`). Only data that's genuinely shared upward flows through props.

---

## Design System

All color tokens are defined in `src/index.css` under `@theme` using **OKLCH** — a perceptually uniform color space that makes it trivial to build accessible, harmonious palettes.

```css
--color-neutral-950: oklch(11% 0.008 240);  /* page background */
--color-neutral-800: oklch(22% 0.012 240);  /* borders */
--color-accent-600:  oklch(55% 0.22 265);   /* indigo — interactive elements */
--color-up:          oklch(65% 0.18 145);   /* green — income */
--color-down:        oklch(62% 0.20 25);    /* red — expense */
```

The `0.008–0.013 chroma` on neutral tones gives every background a subtle cool-slate tint rather than flat grey — this tinted-neutral approach is what makes dark-mode dashboards feel cohesive rather than muddy.

**Typography** uses Inter as a variable font (`opsz 14..32`) with `font-feature-settings: 'tnum'` (tabular numerals) enforced via the `.tabular` utility class on all financial figures — this ensures currency amounts align perfectly in columns regardless of digit count.

Three semantic CSS utilities are defined globally to enforce hierarchy consistency:

- `.section-label` — 0.6875rem, 600 weight, 0.11em tracking, uppercase
- `.th-label` — 0.6875rem, 600 weight, 0.10em tracking, uppercase (table headers)
- `.chart-subhead` — 0.75rem, 400 weight, subdued color (chart sub-titles)
