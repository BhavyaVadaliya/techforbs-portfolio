# TechForbs Portfolio Web Application

A full-stack Next.js portfolio showcase and backend CMS built for **TechForbs** (`portfolio.techforbs.com`).

## Features

- **Categorized Project Portfolio:** Filter projects across Shopify & Shopify Plus, WordPress & WooCommerce, Custom Web Apps & SaaS, AI & Automation, Performance & Tech SEO, and UI/UX Flagships.
- **Complete Project Case Studies:** Problem statements, engineering solutions, KPI outcomes, deliverables, and tech stack tags.
- **Photo Gallery & Lightbox:** Multi-view galleries (`Desktop`, `Mobile`, `Architecture`) with keyboard-navigable lightbox.
- **PageSpeed Insights (Before / After):** Lighthouse score rings, Core Web Vitals comparison table, and interactive Before/After screenshot comparison slider.
- **Technical Audit Documentation:** Interactive searchable audit table plus one-click `.XLSX` and `.CSV` exports.
- **Backend Admin CMS (`/admin`):** Add, edit, publish/draft, and delete projects, manage categories, upload gallery & PageSpeed screenshots, and upload `.XLSX`/`.CSV` Tech Audit spreadsheets with automatic row parsing.
- **13 Selectable UI Layouts:** Switch anytime from the header **Design** selector (`Canvas Lookbook`, `Command Workspace`, `Atlas Split`, `Swiss Broadsheet`, `Sticky Deck`, `Timeline Spine`, `Kinetic Zig-Zag`, `Bento Scroll-Spy`, `Showcase`, `Studio Ledger`, `TechForbs Theme`, `Light Editorial`, `Minimal Dark`).

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (and `http://localhost:3000/admin` for the Admin CMS; default local credentials: `admin@techforbs.com` / `TechForbs@2026`).

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for subdomain DNS and production environment setup.
