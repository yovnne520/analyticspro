# AnalyticsPro — SaaS Analytics Dashboard

A production-style analytics dashboard built with **React 18 + Vite + Tailwind CSS**. It covers the full surface of a small SaaS product: marketing landing page, simulated authentication, a member dashboard with role-scoped data, and a separate admin console.

**Live demo:** [Open AnalyticsPro](https://analyticspro-dashboard.app.workbuddy.host/analytics/index.html?sharecode=TDRTRW74MF)

> The demo is hosted behind an access code, which the link above already includes. Use **Explore dashboard** or **Enter as admin** on the landing page for a one-click tour.

---

## Features

**Landing page**
- Product overview, feature grid, pricing summary
- One-click demo entry, sign-in route

**Authentication (simulated)**
- Email-based sign-in with two seeded roles
- Session persisted in `localStorage` and restored on reload
- Guarded routes — unauthenticated visitors are redirected to `/login`

**Member dashboard**
- Revenue trend chart — hand-built SVG area chart, no charting library
- KPI stat cards with inline sparklines and delta indicators
- Traffic-source breakdown with proportional bars
- Recent team activity feed

**Admin console**
- Cross-team view of all member data
- Member list with role and plan badges
- Access restricted to `role === 'admin'`

**Row-level scoping**
- Members see only the rows they own
- Admins see the full dataset

**Bilingual UI**
- English and Simplified Chinese, toggled from the header
- Language choice persisted in `localStorage`

**Responsive layout**
- Sidebar + topbar shell collapses cleanly on narrow viewports
- Keyboard-focusable controls throughout

---

## Demo accounts

Password is not validated in the demo — any value works.

| Email | Role | Plan |
|---|---|---|
| `alex@demo.com` | member | monthly |
| `jordan@demo.com` | admin | yearly |

---

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 18 — function components and hooks |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 6 (`HashRouter`) |
| Charts | Hand-written SVG — zero charting dependencies |
| State | `useState` + `localStorage` |

No UI kit, no component library, no icon package. Every icon and chart is inline SVG, so the bundle carries no visual dependencies.

---

## Project structure

```
.
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src
    ├── main.jsx      # root render + router
    ├── index.css     # Tailwind layers and design tokens
    └── App.jsx       # components, routes, seed data, i18n
```

`App.jsx` holds the whole application: the icon set, the design-token object `C`, seed data, chart components, the four route-level views (`Landing`, `Login`, `Dashboard`, `Admin`), and the bilingual copy dictionary.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # serve the production build
```

Node 18 or newer is recommended.

---

## Notes and scope

This is a front-end demonstration project, and the code says so plainly:

- **No backend.** All data is seeded in the client and persisted to `localStorage`.
- **Authentication is simulated.** No password check, no server session, no token.
- **Payments are not wired.** Billing screens show the intended flow only.
- **Data resets** when `localStorage` is cleared, or on sign-out.

Real production versions of this dashboard would replace the seeded store with an API layer, swap the simulated session for real auth, and add server-side authorisation for the row-level scoping currently enforced in the client.

---

© 2026 Fen Yin
