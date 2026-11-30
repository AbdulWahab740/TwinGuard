# TwinGuard dashboard

## Run locally

Install dependencies with `npm install`, then start the Vite development server
with `npm run dev`. Open the local URL printed in the terminal (usually
`http://localhost:5173`).

Use the demo sign-in buttons, or sign in with `ali@apexpumps.demo` or
`hira@apexpumps.demo`. Both demo accounts use `demo1234`.

The interactive demo is browser-only and uses synthetic data. React mounts the
entire application in `src/main.jsx`. Application screens and state live in
`src/App.jsx`, demo data lives in `src/data/dashboardData.js`, and the
application styling lives in `src/styles.css` and `src/styles/app.css`.
Navigation uses React Router with browser URLs and protected dashboard routes.

## Responsive prototype

The public homepage at `/` introduces the platform workflow and primary
capabilities. Sign in to explore the role-aware dashboard at `/app/overview`
and the searchable, filterable product inventory at `/app/products`. The
prototype uses the existing TwinGuard palette and synthetic inventory data.

Key workflows:

- Review inventory status, freshness, and warehouse capacity.
- Propose an action, inspect its simulation and evidence, and route uncertain
  decisions for manager approval.
- Search and filter products by SKU, warehouse, category, and status.
- Review role-specific dashboard summaries and the audit history.

The homepage and inventory layout adapt from wide desktop to stacked mobile
cards. On smaller screens the dashboard navigation becomes a slide-out sidebar;
product rows become compact cards on phones. Responsive breakpoints are
defined in `src/styles/app.css` at 980px, 760px, and 480px.
