# Zorvyn Finance Dashboard

> A premium, production-grade financial dashboard built with React, Vite, and Zustand. 

This project bridges beautiful, data-forward design with robust front-end architecture. Inspired by the **[Zorvyn](https://zorvyn.io/)** fintech aesthetic, it demonstrates advanced state management, role-based access control, real-time data visualisations, and persistent local data layers—all orchestrated within a high-performance React SPA.

---

## 📸 Overview

The dashboard simulates a real-world SaaS company's financial ledger, delivering a deeply interactive experience through three dedicated views:

1. **Dashboard:** High-level overview displaying live balance arrays, 30-day cumulative trend lines, and category spending distributions.
2. **Transactions:** A data-dense, fully sortable, and filterable transaction matrix representing 6 months of historical data. Includes CSV export functionality.
3. **Insights:** Deep analytical breakdowns featuring savings rate calculations, automated 6-month historical comparisons, and largest-expenditure tracking.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser to `http://localhost:5173` to view the application.

---

## 🏗️ Technical Architecture

This application is built focusing on cleanly separated concerns, modular component design, and predictable data flow.

### Core Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Component-driven UI rendering and DOM reconciliation. |
| **Vite** | Blazing-fast HMR and optimised production bundling. |
| **Zustand** | Unopinionated, un-layered global state management. |
| **Chart.js (`react-chartjs-2`)** | Canvas-based rendering for buttery-smooth financial visualisations. |

### Application Structure

```text
src/
├── App.jsx                        # Root shell wrapper (Wires Sidebar, TopBar, logic router)
├── index.css                      # Global UI design system (CSS Custom Properties, OKLCH colours)
│
├── store/                         # 🧠 Global State Management
│   ├── index.js                   # Barrel export for all states / selectors
│   ├── mockData.js                # 25 synthetic transactions spanning a 6-month history
│   ├── selectors.js               # Pure functions for sorting, filtering, and aggregating metrics
│   ├── useAppStore.js             # Global UI state (Active tabs, Sidebar toggles, Toast engine)
│   ├── useAuthStore.js            # Role state (Viewer vs Admin) – Persisted locally
│   ├── useFilterStore.js          # Transient search, sort, and table filter states
│   └── useTransactionStore.js     # Transaction CRUD mutations – Persisted locally
│
├── components/
│   ├── layout/                    # Layout skeletons
│   │   ├── Sidebar.jsx            # App navigation and Role Switcher
│   │   └── TopBar.jsx             # Search bar, Export utility, Add Transaction trigger
│   │
│   ├── pages/                     # Primary Route Views
│   │   ├── Dashboard.jsx          # Live stat grid and high-level charts
│   │   ├── Transactions.jsx       # Robust data table and filter configurations
│   │   └── Insights.jsx           # Analytical breakdowns and 6-month histories
│   │
│   ├── charts/                    # Chart.js Abstractions
│   │   ├── TrendChart.jsx         # Time-series line chart (7d, 30d, 90d)
│   │   ├── CategoryChart.jsx      # Doughnut expense breakdown
│   │   └── IncomeExpenseChart.jsx # 6-month bar comparison
│   │
│   └── ui/                        # Reusable Atomic Elements
│       ├── ToastContainer.jsx     # Global notification renderer
│       └── TransactionFormModal.jsx # Add/Edit slide-over modal
```

---

## ⚙️ In-Depth Feature Breakdown

### 1. State Management & Data Flow
Rather than creating a monolithic global context, state is modularised by concern using **Zustand**:
- `useTransactionStore` owns the transaction dataset and handles mutations (Create, Update, Delete). It is tied to Zustand's `persist` middleware, ensuring data permanently survives browser reloads.
- `useFilterStore` holds purely transient UI parameters (search queries, sorts). It is completely decoupled from the data pipeline, avoiding unnecessary re-renders when data shifts. 
- Separation allows **Selectors** (pure functions) to predictably compute exact values—like calculating net balances or deriving visible table rows based on filter state.

### 2. Role-Based Access Control (RBAC) 
The dashboard enforces strict visual and functional parity based upon a user's defined Role.
- **Admin**: Has explicit capability to trigger the "Add Transaction" modal, and sees "Edit/Delete" actions appended to the transactions data matrix.
- **Viewer**: Forced into a strict Read-Only mode. Destructive actions and mutation elements are unmounted from the DOM entirely.

### 3. Analytics & Financial Visualisation
Relying on `Chart.js`, the platform renders highly customisable canvas graphics explicitly themed to fit the dark mode palette.
- **Lookback Spans:** The Dashboard trend chart computes dynamic sub-arrays natively in the frontend to show 7-day, 30-day, or 90-day granular balances.
- **Historical Scaling:** The Insights tab programmatically traverses 6 months of relative historical data (dynamically pegged to the current system date) to provide deep visual comparative analyses.

### 4. Custom Design System
Following the premium design aesthetics of modern fintech apps, the UI has been built from the ground up without relying on heavy component libraries:
- **Colour Science:** Powered purely by raw CSS variables structured using OKLCH colours for extremely balanced borders, lit glows, and surface contrasts.
- **Typography Matrix:** Utilises Google Fonts to establish distinct visual hierarchy. `Syne` for powerful display titles, `Instrument Sans` for body copy, `DM Mono` for utility labels, and `Sora` rigidly applied to all financial numbers for a highly geometric, easily scannable look.

### 5. Utilities
- **Global Toast Engine:** A seamlessly integrated notification queue managed via the `useAppStore` alerting users to successful exports, form validations, or destructive edits.
- **CSV Data Export:** A natively implemented export script iterating across the currently filtered data matrix, generating and downloading a locally parsed `.csv` representation of the ledger.

---

## 🧹 Code Quality & Expansion 
This dashboard acts as a deeply extensible foundation:
- The `mockData.js` engine relies on relative time shifts natively ensuring data is continuously generated looking backwards from the present day - eliminating "stale demo" syndromes.
- To connect a real database (e.g. Firebase, Supabase, or PostgreSQL via an Express backend), one simply needs to swap the synchronous actions inside `useTransactionStore.js` with asynchronous data-fetching hooks (like `fetch` or `axios`), and remove the `persist` localStorage wrappers.

---
_Designed and strictly typed for developers who value pixel-perfect implementations and robust frontend architecture._
