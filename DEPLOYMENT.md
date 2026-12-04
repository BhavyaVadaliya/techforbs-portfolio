# TechForbs Portfolio — Subdomain Hosting & Operations Guide

## 1. Hosting Under the TechForbs Subdomain (`portfolio.techforbs.com`)

1. **DNS Configuration (at your domain registrar / Cloudflare):**
   - Add a `CNAME` record:
     - **Host / Name:** `portfolio` (or `work`)
     - **Target:** `cname.vercel-dns.com` (if deploying on Vercel) or your Node/Docker server IP (`A` record).
2. **Environment Variables (`.env.local` or hosting dashboard):**
   ```env
   NEXT_PUBLIC_APP_URL=https://portfolio.techforbs.com
   NEXT_PUBLIC_MAIN_SITE_URL=https://techforbs.vercel.app
   ADMIN_EMAIL=admin@techforbs.com
   ADMIN_PASSWORD=<strong-production-password>
   AUTH_SECRET=<random-64-char-secret>
   ```
3. **Link from Main TechForbs Website (`https://techforbs.vercel.app/`):**
   - Point the main navbar `Portfolio` link and homepage `"View All Case Studies"` CTA directly to `https://portfolio.techforbs.com`.
4. **Persistence Note for Production:**
   - This app uses Node 24's built-in `node:sqlite` (`DATABASE_PATH=./data/techforbs-portfolio.db`) and saves uploads to `public/uploads/`.
   - Deploy on a persistent Node.js host (VPS, Railway, Render, Fly.io, or Docker with a persistent volume mounted at `/app/data` and `/app/public/uploads`) so new projects and uploaded assets persist across restarts.
   - *(If deploying purely to ephemeral serverless like Vercel without a mounted disk, swap the storage helper in `src/lib/db.ts` and `/api/upload` to Turso/Postgres + Vercel Blob.)*

## 2. Managing Projects via Admin CMS (`/admin`)

- Navigate to `/admin`
- Default local login: `admin@techforbs.com` / `TechForbs@2026`
- Click **Add New Project** to fill out:
  1. **Basics & Categorization** (Category, Client Segment, Live URL, Cover Image)
  2. **Problem Statement, Solution & Case Study** (Impact KPIs, Tech Stack, Deliverables)
  3. **Photo Gallery** (Multi-image uploader with Desktop/Mobile/Architecture tags)
  4. **PageSpeed Insights (Before / After)** (Lighthouse scores, Core Web Vitals, & Before/After screenshots)
  5. **Tech Audit Spreadsheet** (Upload `.xlsx` or `.csv` to auto-parse rows, or download the sample `.xlsx` template)
