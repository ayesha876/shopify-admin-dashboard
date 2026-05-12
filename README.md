# ShopAdmin — Shopify-Style Admin Dashboard

> 🚀 **[Live Demo](https://shopify-admin-dashboard-gray.vercel.app)** · 📦 **[Source Code](https://github.com/ayesha876/shopify-admin-dashboard)**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000?style=flat-square&logo=vercel)](https://shopify-admin-dashboard-gray.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repo-181717?style=flat-square&logo=github)](https://github.com/ayesha876/shopify-admin-dashboard)

---

I built this to explore the Shopify admin pattern using the Next.js App Router. I've worked with the Shopify platform before and wanted to see how closely I could replicate the merchant dashboard experience using a fully custom stack — no templates, no component kits out of the box.

It covers the core sections a real merchant would use day-to-day: an overview dashboard, product management with bulk actions, an orders list, and a customer roster.

![Dashboard Overview](screenshot-dashboard.png)

---

## What's inside

The **dashboard** has KPI cards (total products, active listings, drafts, total orders), a 6-month revenue trend chart, a top products leaderboard, a recent orders table, and store health metrics with progress bars.

The **products page** is the most built-out: live search, status filtering, row-level edit, checkboxes with bulk status changes and bulk delete, an add/edit modal with full form validation, and skeleton loading states. Changes persist across navigation because state lives in Redux.

The **orders** and **customers** pages show the core data tables with proper status badges and formatted dates/currency.

![Products Table](screenshot-products.png)
![Add Product Modal](screenshot-product-modal.png)

---

## Tech decisions

**Next.js App Router** — I wanted hands-on time with the App Router patterns (route groups, nested layouts, the `(main)` group wrapping products/orders/customers while the dashboard root sits outside it).

**Redux Toolkit instead of Context** — the products page has bulk selection, multi-filter state, and mutations that all need to stay in sync across re-renders. Context with useReducer would've worked but RTK's slice pattern kept it clean and the devtools make debugging selections trivial.

**shadcn/ui for secondary pages, MUI v9 for the dashboard** — the dashboard is dense and data-heavy, MUI's Grid, Card, and chip components handle that layout well. The product/order/customer pages use shadcn because the table and form primitives are more composable for that kind of work.

**React Hook Form + Zod** — straightforward choice. The product form has number coercion, conditional validation, and needs to pre-populate on edit. RHF handles all of that without re-render overhead; Zod keeps the schema co-located with the form.

**Tailwind CSS v4** — first project using v4. The CSS-first config is a big improvement over the JS config file.

---

## Getting started

```bash
git clone https://github.com/ayesha876/shopify-admin-dashboard.git
cd shopify-admin-dashboard
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

---

## What I'd improve next

- Add real pagination to the products table — right now it loads everything into Redux at once, which is fine for a demo but wouldn't scale
- Dark mode on the dashboard page (MUI side) — the shadcn pages respect `next-themes` already, the MUI dashboard needs a dynamic theme switch wired up
- Customers and orders are static data right now; I'd connect them to the Redux store and add filtering like the products page has
- Some test coverage — at minimum for the Redux slice reducers and the Zod schema edge cases
- Proper error boundaries around the Chart.js canvas

---

## Stack

Next.js 16 · TypeScript · Tailwind CSS v4 · Material UI v9 · shadcn/ui · Redux Toolkit · React Hook Form · Zod · Chart.js · Lucide React · Sonner · next-themes

---

## License

MIT

---

*Built by Ayesha batool — Frontend Developer*
