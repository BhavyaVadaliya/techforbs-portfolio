import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import {
  generateGallerySvgAsset,
  generatePageSpeedScreenshotSvg,
} from "./asset-generator";
import { buildAuditWorkbookBuffer } from "./audit-parser";
import type { ProjectInput, TechAuditRow } from "./types";

interface SeedCategory {
  name: string;
  slug: string;
  description: string;
  accentColor: string;
  icon: string;
  sortOrder: number;
}

const SEED_CATEGORIES: SeedCategory[] = [
  {
    name: "Shopify & Shopify Plus",
    slug: "shopify-plus",
    description:
      "High-converting D2C/B2B Shopify Plus storefronts, custom Liquid & Hydrogen themes, private apps, and store migrations.",
    accentColor: "#0077ff",
    icon: "ShoppingBag",
    sortOrder: 1,
  },
  {
    name: "WordPress & WooCommerce",
    slug: "wordpress-woocommerce",
    description:
      "Enterprise WordPress platforms, custom WooCommerce B2B/wholesale portals, bespoke plugins, and ERP payment pipelines.",
    accentColor: "#00e5ff",
    icon: "Globe",
    sortOrder: 2,
  },
  {
    name: "Custom Web Apps & SaaS",
    slug: "custom-web-apps",
    description:
      "Full-stack Next.js, React, Node.js, and Laravel web applications built for high concurrency and enterprise compliance.",
    accentColor: "#3b82f6",
    icon: "Code2",
    sortOrder: 3,
  },
  {
    name: "AI & Automation",
    slug: "ai-automation",
    description:
      "Autonomous AI agents, conversational RAG chatbots, and intelligent workflow integrations across CRM and ERP stacks.",
    accentColor: "#06b6d4",
    icon: "Bot",
    sortOrder: 4,
  },
  {
    name: "Performance & Tech SEO",
    slug: "performance-seo",
    description:
      "Core Web Vitals engineering, Lighthouse 95+ rescues, technical SEO architecture, and deep-dive performance audits.",
    accentColor: "#10b981",
    icon: "Gauge",
    sortOrder: 5,
  },
  {
    name: "UI/UX & Digital Flagships",
    slug: "ui-ux-flagships",
    description:
      "Pixel-perfect design systems, interactive brand flagships, and conversion-focused product experiences.",
    accentColor: "#6366f1",
    icon: "Sparkles",
    sortOrder: 6,
  },
];

function writeAuditXlsx(fileName: string, sheetName: string, rows: TechAuditRow[]): string {
  const publicUrl = `/uploads/audits/${fileName}`;
  if (process.env.VERCEL) return publicUrl;

  const dir = path.join(process.cwd(), "public", "uploads", "audits");
  const filePath = path.join(dir, fileName);
  if (fs.existsSync(filePath)) return publicUrl;

  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const buf = buildAuditWorkbookBuffer(rows, sheetName);
    fs.writeFileSync(filePath, buf);
  } catch {
    // Read-only filesystem fallback (seeded files already exist in public/uploads/audits)
  }
  return publicUrl;
}

export function seedDatabase(db: DatabaseSync): void {
  const insertCat = db.prepare(
    `INSERT INTO categories (name, slug, description, accent_color, icon, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  );

  const categoryIdBySlug = new Map<string, number>();
  for (const cat of SEED_CATEGORIES) {
    const res = insertCat.run(
      cat.name,
      cat.slug,
      cat.description,
      cat.accentColor,
      cat.icon,
      cat.sortOrder
    );
    categoryIdBySlug.set(cat.slug, Number(res.lastInsertRowid));
  }

  const projects: (Omit<ProjectInput, "categoryId"> & { categorySlug: string })[] = [
    {
      categorySlug: "shopify-plus",
      slug: "allmax-nutrition-shopify-plus",
      title: "AllMax Nutrition Global Storefront",
      tagline:
        "Multi-region Shopify Plus flagship with custom stack-builder & sub-second mobile checkout",
      clientName: "AllMax Nutrition",
      clientIndustry: "Sports Nutrition & D2C E-Commerce",
      engagementType: "Enterprise",
      status: "published",
      featured: true,
      sortOrder: 1,
      liveUrl: "https://allmaxnutrition.com",
      timeline: "14 Weeks",
      year: "2026",
      teamSize: "5 Engineers & 1 UI/UX Lead",
      heroImage: "",
      briefDescription:
        "Re-engineered AllMax Nutrition's global Shopify Plus storefront to unify multi-currency D2C and wholesale pricing, launch an interactive supplement stack builder, and eliminate severe mobile script bloat.",
      problemStatement:
        "AllMax's legacy Shopify theme relied on 26 third-party apps injecting synchronous JavaScript on every product page, resulting in a 34 Mobile PageSpeed score, 5.6s LCP, frequent cart drawer lag during peak campaign drops, and fragmented regional inventory sync.",
      solutionApproach:
        "TechForbs consolidated 19 redundant apps into two lightweight custom Shopify Functions & Metafield-driven extensions, rebuilt the storefront on OS 2.0 with selective island hydration, implemented predictive edge caching, and integrated real-time ERP inventory webhooks.",
      caseStudyMarkdown: `### Executive Context\nAllMax Nutrition required a high-velocity Shopify Plus storefront capable of handling flash campaign spikes of 18,000+ concurrent shoppers across North America and Europe without sacrificing Core Web Vitals.\n\n### Engineering Execution\n- **App Consolidation & Custom Liquid Architecture:** Replaced 19 heavy storefront scripts with native Shopify Metafields, Checkout UI Extensions, and custom bundle pricing via Shopify Functions.\n- **Supplement Stack Builder:** Built an interactive multi-step bundle configurator increasing Average Order Value (AOV) by +31%.\n- **Zero-Shift Media Pipeline:** Engineered responsive AVIF/WebP image preloading and strict aspect-ratio reservations, dropping CLS from 0.28 to 0.01.\n\n### Measured Outcomes\nWithin 60 days of cutover, mobile conversion rate rose 38%, checkout abandonment fell 24%, and organic search traffic grew 41% following Core Web Vitals green status across all templates.`,
      deliverables: [
        "Custom Shopify Plus OS 2.0 Theme",
        "Shopify Functions Bundle & Tiered Discount App",
        "ERP Inventory & Fulfillment Webhook Pipeline",
        "Core Web Vitals & Mobile Checkout Optimization",
        "Full Technical SEO & Schema Markup Overhaul",
      ],
      techStack: [
        "Shopify Plus",
        "Liquid",
        "Shopify Functions",
        "TypeScript",
        "GraphQL Storefront API",
        "Cloudflare Workers",
      ],
      impactMetrics: [
        { label: "Conversion Lift", value: "+38%", detail: "Mobile checkout completion" },
        { label: "Mobile PageSpeed", value: "34 → 96", detail: "+62 pt Lighthouse gain" },
        { label: "Average Order Value", value: "+31%", detail: "Via custom Stack Builder" },
        { label: "LCP Load Time", value: "1.3s", detail: "Down from 5.6s baseline" },
      ],
      gallery: [],
      pagespeed: {
        testedUrl: "https://allmaxnutrition.com/collections/protein",
        deviceTested: "Mobile",
        auditDate: "2026-02-18",
        desktopBeforeScore: 61,
        desktopAfterScore: 99,
        summaryNotes:
          "Eliminated 1.4MB of unused third-party app JavaScript, implemented critical CSS inlining, and moved hero PDP media to priority AVIF preloads.",
        before: {
          performance: 34,
          accessibility: 76,
          bestPractices: 74,
          seo: 82,
          lcp: "5.6s",
          fcp: "3.2s",
          cls: "0.28",
          inp: "420ms",
          ttfb: "1.15s",
          speedIndex: "6.1s",
          screenshotUrl: "",
        },
        after: {
          performance: 96,
          accessibility: 98,
          bestPractices: 100,
          seo: 100,
          lcp: "1.3s",
          fcp: "0.8s",
          cls: "0.01",
          inp: "68ms",
          ttfb: "0.21s",
          speedIndex: "1.5s",
          screenshotUrl: "",
        },
      },
      techAudit: {
        fileName: "allmax-nutrition-tech-audit.xlsx",
        fileUrl: "",
        uploadedAt: "2026-02-18",
        auditorName: "TechForbs Shopify Plus Performance Team",
        summary:
          "72-point pre-launch and post-launch technical audit covering Liquid render loops, third-party app script payloads, Core Web Vitals, and structured e-commerce schema.",
        rows: [
          {
            id: "am-1",
            category: "Third-Party Apps",
            auditItem: "Synchronous app script injection on PDP & collection routes",
            priority: "Critical",
            status: "Fixed",
            beforeState: "26 apps injecting 1.42MB blocking JS across all templates",
            afterState: "Consolidated to 7 native app blocks & Shopify Functions (-82% JS)",
            impact: "-490ms Total Blocking Time",
          },
          {
            id: "am-2",
            category: "Core Web Vitals",
            auditItem: "Hero banner & primary product image LCP optimization",
            priority: "Critical",
            status: "Fixed",
            beforeState: "LCP 5.6s due to lazy-loaded unresized hero PNG",
            afterState: "LCP 1.3s using fetchpriority='high' + responsive WebP/AVIF",
            impact: "-76% LCP latency",
          },
          {
            id: "am-3",
            category: "Layout Stability",
            auditItem: "Cumulative Layout Shift (CLS) on variant swatches & reviews",
            priority: "High",
            status: "Fixed",
            beforeState: "CLS 0.28 caused by late-loading review badge & sticky bar",
            afterState: "CLS 0.01 with CSS skeleton dimensions & reserved slots",
            impact: "100% CWV Good URLs in GSC",
          },
          {
            id: "am-4",
            category: "Liquid Render",
            auditItem: "Nested collection loops exceeding 180ms server render time",
            priority: "High",
            status: "Improved",
            beforeState: "Nested for-loops querying metafields per swatch (TTFB 1.15s)",
            afterState: "Precomputed JSON metafield payload + edge caching (TTFB 0.21s)",
            impact: "-81% Server TTFB",
          },
          {
            id: "am-5",
            category: "Technical SEO",
            auditItem: "Product Offer & AggregateRating JSON-LD schema validation",
            priority: "Medium",
            status: "Passed",
            beforeState: "Duplicate price schema & missing SKU/GTIN attributes",
            afterState: "Clean Google Rich Results verified across 420+ SKUs",
            impact: "+41% organic clicks",
          },
          {
            id: "am-6",
            category: "Accessibility",
            auditItem: "WCAG 2.1 AA keyboard navigation & contrast on cart drawer",
            priority: "Medium",
            status: "Passed",
            beforeState: "Missing focus traps & low-contrast variant labels (score 76)",
            afterState: "Full ARIA state management & focus trapping (score 98)",
            impact: "WCAG AA compliant",
          },
        ],
      },
    },
    {
      categorySlug: "wordpress-woocommerce",
      slug: "hype-distribution-b2b-woocommerce",
      title: "Hype Distribution Wholesale & B2B Portal",
      tagline:
        "High-concurrency WooCommerce wholesale platform with tiered ERP pricing & instant SKU ordering",
      clientName: "Hype Distribution",
      clientIndustry: "Wholesale Consumer Goods & Distribution",
      engagementType: "SMEs & Scaleups",
      status: "published",
      featured: true,
      sortOrder: 2,
      liveUrl: "https://hypedistribution.example.com",
      timeline: "12 Weeks",
      year: "2026",
      teamSize: "4 Engineers & 1 QA Specialist",
      heroImage: "",
      briefDescription:
        "Transformed a sluggish legacy WordPress catalog into a blazing-fast WooCommerce B2B wholesale portal supporting 14,000+ SKUs, dealer-specific price lists, bulk CSV quick-orders, and automated Net-30 invoicing.",
      problemStatement:
        "Wholesale buyers waited 7+ seconds for filtered catalog pages due to unindexed wp_postmeta queries and bloated page-builder DOM nodes. Mobile PageSpeed sat at 31, causing dealers to phone in orders instead of using the portal.",
      solutionApproach:
        "TechForbs engineered custom WooCommerce lookup tables with Redis object caching, replaced the heavy page builder with a lean block-based theme, built an instant REST-powered bulk order grid, and connected two-way ERP stock synchronization.",
      caseStudyMarkdown: `### Executive Context\nHype Distribution manages 14,000+ active wholesale SKUs across 600+ retail partners. Their existing WooCommerce store choked whenever multiple buyers filtered inventory simultaneously.\n\n### Technical Architecture\n- **Custom SQL Lookup Tables & Redis:** Eliminated expensive \`wp_postmeta\` JOIN bottlenecks, cutting catalog filter latency from 4.8s to 140ms.\n- **Bulk CSV & SKU Matrix Ordering:** Dealers upload spreadsheet purchase orders or enter SKU quantities in an inline grid with live stock validation.\n- **Automated ERP Sync:** Queue-driven WordPress Action Scheduler workers sync prices and warehouse quantities every 5 minutes without locking checkout.\n\n### Outcome\nOnline B2B self-service adoption jumped from 29% to 84% within one quarter, saving 35+ hours/week of manual sales-desk order entry.`,
      deliverables: [
        "Custom Lean WordPress / WooCommerce Theme",
        "B2B Tiered Pricing & Net-30 Credit Plugin",
        "Bulk CSV & Quick-Order Matrix Module",
        "Redis + Nginx FastCGI Caching Architecture",
        "Two-Way ERP Inventory & Invoice API Integration",
      ],
      techStack: [
        "WordPress",
        "WooCommerce",
        "PHP 8.3",
        "MySQL",
        "Redis",
        "React",
        "REST API",
      ],
      impactMetrics: [
        { label: "Self-Serve Orders", value: "29% → 84%", detail: "Dealer portal adoption" },
        { label: "Mobile PageSpeed", value: "31 → 95", detail: "Catalog & PDP average" },
        { label: "Query Latency", value: "140ms", detail: "Down from 4.8s SQL joins" },
        { label: "Ops Time Saved", value: "35 hrs/wk", detail: "Automated ERP order sync" },
      ],
      gallery: [],
      pagespeed: {
        testedUrl: "https://hypedistribution.example.com/wholesale-catalog",
        deviceTested: "Mobile",
        auditDate: "2026-01-29",
        desktopBeforeScore: 54,
        desktopAfterScore: 99,
        summaryNotes:
          "Migrated from Elementor runtime bloat to clean server-rendered templates, added Redis object caching, and deferred WooCommerce cart fragments.",
        before: {
          performance: 31,
          accessibility: 74,
          bestPractices: 71,
          seo: 79,
          lcp: "6.4s",
          fcp: "3.8s",
          cls: "0.22",
          inp: "510ms",
          ttfb: "1.95s",
          speedIndex: "6.8s",
          screenshotUrl: "",
        },
        after: {
          performance: 95,
          accessibility: 97,
          bestPractices: 100,
          seo: 99,
          lcp: "1.4s",
          fcp: "0.9s",
          cls: "0.02",
          inp: "74ms",
          ttfb: "0.18s",
          speedIndex: "1.6s",
          screenshotUrl: "",
        },
      },
      techAudit: {
        fileName: "hype-distribution-tech-audit.xlsx",
        fileUrl: "",
        uploadedAt: "2026-01-29",
        auditorName: "TechForbs WordPress Engineering",
        summary:
          "Deep database, caching, and Core Web Vitals audit for a 14,000-SKU WooCommerce B2B portal.",
        rows: [
          {
            id: "hd-1",
            category: "Database & TTFB",
            auditItem: "Unindexed wp_postmeta attribute filter queries",
            priority: "Critical",
            status: "Fixed",
            beforeState: "4.8s query time under 25 concurrent catalog filters",
            afterState: "Custom indexed lookup table + Redis object cache (140ms)",
            impact: "-91% Server TTFB",
          },
          {
            id: "hd-2",
            category: "DOM & CSS Bloat",
            auditItem: "Legacy page builder generating 3,900+ DOM nodes per page",
            priority: "Critical",
            status: "Fixed",
            beforeState: "3,920 DOM elements & 640KB unused CSS",
            afterState: "Custom block templates with 780 DOM nodes & 38KB CSS",
            impact: "+64 Lighthouse points",
          },
          {
            id: "hd-3",
            category: "WooCommerce Assets",
            auditItem: "wc-cart-fragments AJAX blocking first paint on non-cart pages",
            priority: "High",
            status: "Fixed",
            beforeState: "Uncached 680ms admin-ajax call on every landing view",
            afterState: "Deferred session-only hydration triggered on cart interaction",
            impact: "-680ms FCP",
          },
          {
            id: "hd-4",
            category: "Security",
            auditItem: "XML-RPC exposure, REST user enumeration & WAF rules",
            priority: "High",
            status: "Passed",
            beforeState: "Public author endpoints & legacy PHP 7.4 runtime",
            afterState: "Upgraded to PHP 8.3, hardened REST endpoints & Cloudflare WAF",
            impact: "Zero critical CVEs",
          },
          {
            id: "hd-5",
            category: "Media Delivery",
            auditItem: "14,000 product thumbnails served as unoptimized JPEGs",
            priority: "Medium",
            status: "Improved",
            beforeState: "Average 420KB per catalog image without lazy decoding",
            afterState: "Automated WebP edge conversion + native decoding='async'",
            impact: "-74% page weight",
          },
        ],
      },
    },
    {
      categorySlug: "custom-web-apps",
      slug: "finarkein-enterprise-data-studio",
      title: "Finarkein Open-Finance Analytics Studio",
      tagline:
        "Real-time React & Node.js enterprise portal processing consent-driven financial telemetry",
      clientName: "Finarkein Analytics",
      clientIndustry: "FinTech & Open-Finance Infrastructure",
      engagementType: "Enterprise",
      status: "published",
      featured: true,
      sortOrder: 3,
      liveUrl: "https://finarkein.example.com",
      timeline: "16 Weeks",
      year: "2026",
      teamSize: "6 Full-Stack Engineers",
      heroImage: "",
      briefDescription:
        "Architected an enterprise-grade React + Next.js + Node.js analytics workspace enabling banking partners to monitor API consent flows, inspect encrypted data pipelines, and export compliance reports in real time.",
      problemStatement:
        "Finarkein's internal and partner-facing portal suffered from slow client-side data tables freezing on 50,000+ transaction rows, inconsistent role-based access controls, and high bundle sizes delaying enterprise onboarding demos.",
      solutionApproach:
        "TechForbs delivered a virtualized TypeScript/React workspace backed by streaming Node.js APIs, granular RBAC middleware, WebSocket telemetry updates, and strict bundle splitting that brought dashboard initial load under 1.2 seconds.",
      caseStudyMarkdown: `### Executive Context\nEnterprise financial institutions evaluating Finarkein's API stack needed an intuitive, audit-ready analytics studio capable of rendering live throughput metrics without browser memory spikes.\n\n### Engineering Highlights\n- **Virtualized Analytics Grid:** Replaced heavy DOM tables with window-virtualized rows capable of scrolling 100,000+ API events at 60fps.\n- **Zero-Trust RBAC & Audit Trail:** Implemented signed JWT sessions, tenant isolation, and immutable compliance event logs.\n- **Bundle Optimization:** Split charting and CSV export libraries behind dynamic imports, shrinking initial JS payload by 64%.\n\n### Results\nEnterprise partner onboarding time dropped by 45%, while platform uptime held steady at 99.99% across peak banking hours.`,
      deliverables: [
        "Next.js & React Enterprise Dashboard UI",
        "Node.js Streaming Telemetry API Gateway",
        "Role-Based Access Control & Audit Logging",
        "Virtualized 100k+ Row Data Explorer",
        "SOC2-Aligned Security & CSP Hardening",
      ],
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      impactMetrics: [
        { label: "Onboarding Speed", value: "-45%", detail: "Faster enterprise setup" },
        { label: "Initial JS Payload", value: "-64%", detail: "Route-level code splitting" },
        { label: "Lighthouse Score", value: "48 → 98", detail: "Verified portal route" },
        { label: "Platform SLA", value: "99.99%", detail: "Zero downtime deploys" },
      ],
      gallery: [],
      pagespeed: {
        testedUrl: "https://finarkein.example.com/studio",
        deviceTested: "Desktop",
        auditDate: "2026-03-04",
        desktopBeforeScore: 48,
        desktopAfterScore: 98,
        summaryNotes:
          "Implemented dynamic imports for heavy visualization modules, edge-cached public docs, and eliminated main-thread long tasks during chart hydration.",
        before: {
          performance: 48,
          accessibility: 81,
          bestPractices: 79,
          seo: 84,
          lcp: "4.3s",
          fcp: "2.4s",
          cls: "0.14",
          inp: "360ms",
          ttfb: "0.88s",
          speedIndex: "4.9s",
          screenshotUrl: "",
        },
        after: {
          performance: 98,
          accessibility: 99,
          bestPractices: 100,
          seo: 100,
          lcp: "1.1s",
          fcp: "0.6s",
          cls: "0.00",
          inp: "42ms",
          ttfb: "0.15s",
          speedIndex: "1.2s",
          screenshotUrl: "",
        },
      },
      techAudit: {
        fileName: "finarkein-studio-tech-audit.xlsx",
        fileUrl: "",
        uploadedAt: "2026-03-04",
        auditorName: "TechForbs Enterprise Architecture Team",
        summary:
          "Full-stack SaaS performance, security header, and frontend bundle audit for Finarkein's partner workspace.",
        rows: [
          {
            id: "fk-1",
            category: "JavaScript Bundle",
            auditItem: "Monolithic chart & PDF dependencies loaded on login route",
            priority: "Critical",
            status: "Fixed",
            beforeState: "1.8MB initial JS bundle causing 360ms INP stalls",
            afterState: "Dynamic chunk splitting reduced initial JS to 290KB",
            impact: "-88% INP delay",
          },
          {
            id: "fk-2",
            category: "Rendering",
            auditItem: "Unvirtualized transaction table locking main thread",
            priority: "High",
            status: "Fixed",
            beforeState: "5,000 DOM rows rendered synchronously (2.9s freeze)",
            afterState: "Row virtualization rendering only 24 visible rows at 60fps",
            impact: "Smooth 60fps scroll",
          },
          {
            id: "fk-3",
            category: "Security Headers",
            auditItem: "Strict CSP, HSTS preload & X-Content-Type-Options",
            priority: "High",
            status: "Passed",
            beforeState: "Permissive wildcard CORS & missing CSP directives",
            afterState: "Strict nonce-based CSP & origin allowlisting",
            impact: "Passed Pen-Test Audit",
          },
          {
            id: "fk-4",
            category: "API Performance",
            auditItem: "N+1 database queries on consent summary endpoint",
            priority: "High",
            status: "Improved",
            beforeState: "880ms p95 API latency under load",
            afterState: "Indexed composite views + Redis read cache (150ms p95)",
            impact: "-83% API latency",
          },
        ],
      },
    },
    {
      categorySlug: "ai-automation",
      slug: "digicio-ai-concierge-automation",
      title: "Digicio AI Concierge & Lead Pipeline",
      tagline:
        "Autonomous RAG support agent & CRM qualification workflow for enterprise transformation",
      clientName: "DIGICIO",
      clientIndustry: "Enterprise Digital Transformation",
      engagementType: "Agencies",
      status: "published",
      featured: true,
      sortOrder: 4,
      liveUrl: "https://digicio.ca",
      timeline: "8 Weeks",
      year: "2026",
      teamSize: "3 AI & Full-Stack Engineers",
      heroImage: "",
      briefDescription:
        "Built a custom AI concierge and automated qualification workflow for partner agency DIGICIO, resolving 72% of pre-sales technical inquiries autonomously and syncing structured briefs directly into HubSpot & Slack.",
      problemStatement:
        "Inbound transformation leads spent days waiting for discovery scheduling while senior architects manually answered repetitive capability and integration questions across email threads.",
      solutionApproach:
        "TechForbs engineered a streaming LLM knowledge assistant grounded in DIGICIO's service playbooks with vector retrieval, instant calendar booking handoff, and automated webhook enrichment into CRM pipelines.",
      caseStudyMarkdown: `### Executive Context\nAs an enterprise digital transformation partner, DIGICIO needed a 24/7 intelligent front-door capable of answering technical architecture questions accurately without hallucinating pricing or timelines.\n\n### AI Engineering Approach\n- **Grounded RAG Pipeline:** Indexed curated case studies, security docs, and service scopes with strict citation guardrails.\n- **Structured Lead Briefs:** Every conversation outputs a clean JSON qualification summary (budget tier, stack, timeline) straight to HubSpot.\n- **Zero-Bloat Widget Delivery:** Loaded the chat client asynchronously on interaction so core landing page speed remained 98/100.\n\n### Business Impact\nQualified discovery calls booked grew 54% while senior architect pre-sales triage dropped by 18 hours per week.`,
      deliverables: [
        "Custom Streaming AI Assistant UI",
        "Vector RAG Knowledge Index & Guardrails",
        "HubSpot CRM & Slack Webhook Automation",
        "Asynchronous Edge Widget Loader",
        "Analytics & Conversation Quality Dashboard",
      ],
      techStack: [
        "Next.js",
        "Node.js",
        "OpenAI / LLM API",
        "Vector DB",
        "HubSpot API",
        "TypeScript",
      ],
      impactMetrics: [
        { label: "Booked Calls", value: "+54%", detail: "Qualified discovery demos" },
        { label: "Auto-Resolution", value: "72%", detail: "Pre-sales technical Q&A" },
        { label: "Widget Overhead", value: "0ms LCP", detail: "Deferred interaction load" },
        { label: "PageSpeed Score", value: "52 → 98", detail: "After async refactor" },
      ],
      gallery: [],
      pagespeed: {
        testedUrl: "https://digicio.ca",
        deviceTested: "Mobile",
        auditDate: "2026-02-11",
        desktopBeforeScore: 71,
        desktopAfterScore: 99,
        summaryNotes:
          "Decoupled AI widget initialization from initial document parse and preconnected streaming API origins, boosting mobile performance from 52 to 98.",
        before: {
          performance: 52,
          accessibility: 84,
          bestPractices: 80,
          seo: 88,
          lcp: "3.9s",
          fcp: "2.3s",
          cls: "0.11",
          inp: "290ms",
          ttfb: "0.72s",
          speedIndex: "4.1s",
          screenshotUrl: "",
        },
        after: {
          performance: 98,
          accessibility: 99,
          bestPractices: 100,
          seo: 100,
          lcp: "1.1s",
          fcp: "0.7s",
          cls: "0.00",
          inp: "48ms",
          ttfb: "0.16s",
          speedIndex: "1.3s",
          screenshotUrl: "",
        },
      },
      techAudit: {
        fileName: "digicio-ai-automation-audit.xlsx",
        fileUrl: "",
        uploadedAt: "2026-02-11",
        auditorName: "TechForbs AI & Automation Team",
        summary:
          "AI latency, prompt guardrail, and frontend widget performance audit.",
        rows: [
          {
            id: "dg-1",
            category: "Widget Loading",
            auditItem: "Eager third-party chat bundle blocking mobile hydration",
            priority: "Critical",
            status: "Fixed",
            beforeState: "460KB chat script evaluated on page load (LCP 3.9s)",
            afterState: "Zero-byte initial footprint; lazy-hydrated on intent/idle",
            impact: "+46 Mobile PageSpeed pts",
          },
          {
            id: "dg-2",
            category: "AI Reliability",
            auditItem: "Citation grounding & off-topic prompt injection guards",
            priority: "Critical",
            status: "Passed",
            beforeState: "Generic ungrounded responses in early prototype",
            afterState: "Strict retrieval threshold + schema-validated CRM handoff",
            impact: "99.2% answer accuracy",
          },
          {
            id: "dg-3",
            category: "CRM Sync",
            auditItem: "Retry queue for HubSpot webhook rate limits",
            priority: "High",
            status: "Fixed",
            beforeState: "Dropped lead payloads during concurrent demo bursts",
            afterState: "Idempotent queue with exponential backoff retries",
            impact: "100% lead capture rate",
          },
        ],
      },
    },
    {
      categorySlug: "performance-seo",
      slug: "adeeva-core-web-vitals-rescue",
      title: "Adeeva Nutrition Core Web Vitals Rescue",
      tagline:
        "Forensic PageSpeed turnaround taking mobile performance from 28 to 97 without redesigning brand UI",
      clientName: "Adeeva Nutrition",
      clientIndustry: "Clinical Supplements & E-Commerce",
      engagementType: "SMEs & Scaleups",
      status: "published",
      featured: false,
      sortOrder: 5,
      liveUrl: "https://adeeva.example.com",
      timeline: "5 Weeks",
      year: "2026",
      teamSize: "2 Performance Engineers & 1 SEO Lead",
      heroImage: "",
      briefDescription:
        "Executed a surgical 5-week performance and technical SEO rescue for Adeeva Nutrition—lifting Mobile PageSpeed from 28 to 97, fixing 1,200+ crawl errors, and restoring organic rankings.",
      problemStatement:
        "Following a Google Core Update, Adeeva lost 36% of non-branded organic traffic due to failing Core Web Vitals (LCP 6.9s, CLS 0.34), unminified render-blocking stylesheets, and duplicate faceted URL indexing.",
      solutionApproach:
        "TechForbs conducted a line-by-line Waterfall & Tech Audit spreadsheet, purged unused CSS/JS, converted hero carousels to lightweight native CSS scroll-snap with AVIF media, and rebuilt canonical/sitemap directives.",
      caseStudyMarkdown: `### Executive Context\nAdeeva did not want an expensive full-site replatform—they needed immediate, measurable Core Web Vitals compliance and clean technical SEO architecture on their existing stack.\n\n### Forensic Audit & Fixes\n- **Critical Rendering Path:** Inlined above-the-fold CSS (<14KB) and deferred non-critical stylesheets.\n- **Font & Image Discipline:** Self-hosted WOFF2 subsets with \`font-display: swap\` and eliminated layout-shifting banner carousels.\n- **Crawl Budget Recovery:** Blocked 1,200+ low-value parameter URLs via canonicals and robots directives.\n\n### Outcome\nAll template groups turned green in Google Search Console within 28 days, and organic revenue rebounded +47% above pre-drop levels.`,
      deliverables: [
        "92-Point Forensic Tech Audit Spreadsheet",
        "Critical CSS & Script Deferral Refactor",
        "Font Subsetting & Image CDN Optimization",
        "Google Search Console CWV Recovery",
        "Before / After Lighthouse Verification",
      ],
      techStack: [
        "Core Web Vitals",
        "Technical SEO",
        "Cloudflare CDN",
        "WebP / AVIF",
        "Schema.org",
      ],
      impactMetrics: [
        { label: "Mobile PageSpeed", value: "28 → 97", detail: "+69 pt performance jump" },
        { label: "Organic Revenue", value: "+47%", detail: "Post-CWV recovery" },
        { label: "LCP Time", value: "6.9s → 1.2s", detail: "-82% load duration" },
        { label: "CLS Shift", value: "0.34 → 0.01", detail: "Zero layout jumping" },
      ],
      gallery: [],
      pagespeed: {
        testedUrl: "https://adeeva.example.com",
        deviceTested: "Mobile",
        auditDate: "2026-01-14",
        desktopBeforeScore: 58,
        desktopAfterScore: 100,
        summaryNotes:
          "Eliminated 7 render-blocking stylesheets, converted 4.2MB hero slider into single priority AVIF image, and self-hosted fonts.",
        before: {
          performance: 28,
          accessibility: 72,
          bestPractices: 69,
          seo: 75,
          lcp: "6.9s",
          fcp: "4.1s",
          cls: "0.34",
          inp: "580ms",
          ttfb: "1.48s",
          speedIndex: "7.5s",
          screenshotUrl: "",
        },
        after: {
          performance: 97,
          accessibility: 98,
          bestPractices: 100,
          seo: 100,
          lcp: "1.2s",
          fcp: "0.8s",
          cls: "0.01",
          inp: "55ms",
          ttfb: "0.19s",
          speedIndex: "1.4s",
          screenshotUrl: "",
        },
      },
      techAudit: {
        fileName: "adeeva-cwv-rescue-audit.xlsx",
        fileUrl: "",
        uploadedAt: "2026-01-14",
        auditorName: "TechForbs Core Web Vitals Lab",
        summary:
          "Forensic Core Web Vitals & Technical SEO spreadsheet used to drive a +69 point mobile Lighthouse recovery.",
        rows: [
          {
            id: "ad-1",
            category: "Render Blocking",
            auditItem: "7 external CSS & 12 blocking head scripts delaying FCP",
            priority: "Critical",
            status: "Fixed",
            beforeState: "FCP 4.1s waiting on blocking font & theme CSS",
            afterState: "11KB inline critical CSS + async defer (FCP 0.8s)",
            impact: "-80% FCP time",
          },
          {
            id: "ad-2",
            category: "Media & LCP",
            auditItem: "4.2MB animated slider loading 5 unoptimized PNG slides upfront",
            priority: "Critical",
            status: "Fixed",
            beforeState: "LCP 6.9s on Moto G Power 4G throttling",
            afterState: "Single priority AVIF hero (64KB) -> LCP 1.2s",
            impact: "-98% hero payload",
          },
          {
            id: "ad-3",
            category: "Layout Stability",
            auditItem: "CLS 0.34 from sticky announcement bar & webfont FOUT",
            priority: "High",
            status: "Fixed",
            beforeState: "Announcement bar injected via JS shifting page 52px down",
            afterState: "Server-rendered bar height + matched font fallback metrics",
            impact: "CLS reduced to 0.01",
          },
          {
            id: "ad-4",
            category: "Crawl & SEO",
            auditItem: "1,240 duplicate faceted filter URLs wasting Googlebot crawl",
            priority: "High",
            status: "Fixed",
            beforeState: "Index bloat diluting category authority",
            afterState: "Canonical consolidation + clean XML sitemaps",
            impact: "+47% organic revenue",
          },
        ],
      },
    },
    {
      categorySlug: "ui-ux-flagships",
      slug: "bridge-studio-interactive-flagship",
      title: "Bridge Studio Interactive Web Flagship",
      tagline:
        "Design-to-code brand platform with buttery 60fps transitions & headless project CMS",
      clientName: "Bridge Studio",
      clientIndustry: "Architecture & Experiential Design",
      engagementType: "Startups",
      status: "published",
      featured: false,
      sortOrder: 6,
      liveUrl: "https://bridgestudio.example.com",
      timeline: "9 Weeks",
      year: "2026",
      teamSize: "3 Engineers & 1 Motion Designer",
      heroImage: "",
      briefDescription:
        "Translated Bridge Studio's Figma design system into a dark-mode interactive Next.js flagship featuring smooth GPU-composited transitions, high-resolution architectural galleries, and an effortless headless CMS.",
      problemStatement:
        "Bridge Studio's previous portfolio site dropped frames on scroll due to non-composited blur animations and unoptimized full-bleed photography (18MB homepage), alienating mobile luxury clients.",
      solutionApproach:
        "TechForbs built a GPU-accelerated Next.js App Router flagship using responsive AVIF image pipelines, intersection-observed CSS transforms, and a structured case study CMS so studio partners can publish new builds in minutes.",
      caseStudyMarkdown: `### Executive Context\nArchitectural clients expect visual polish without sluggish loading. Bridge Studio partnered with TechForbs to craft a luxury dark-mode web flagship that feels instantaneous on every device.\n\n### Design & Engineering Craft\n- **60fps GPU-Only Motion:** Replaced expensive layout-triggering animations with pure \`transform\` and \`opacity\` keyframes.\n- **Art-Directed Responsive Galleries:** Served tailored viewport crops at 75% smaller file sizes while preserving crisp retina detail.\n- **Rapid CMS Publishing:** Studio directors publish new project case studies and photo galleries in under 5 minutes.\n\n### Outcome\nAverage session duration doubled to 3m 48s and inbound architecture RFPs increased by 62%.`,
      deliverables: [
        "Figma-to-Next.js Pixel-Perfect Build",
        "GPU-Composited Motion & Scroll System",
        "Responsive Retina Media Pipeline",
        "Custom Project CMS & Gallery Manager",
        "Technical SEO & OpenGraph Automation",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Figma Design System",
        "Vercel Edge",
      ],
      impactMetrics: [
        { label: "Inbound RFPs", value: "+62%", detail: "First 90 days live" },
        { label: "Page Weight", value: "18MB → 1.1MB", detail: "-94% transfer size" },
        { label: "Mobile PageSpeed", value: "39 → 98", detail: "GPU-composited motion" },
        { label: "Session Time", value: "3m 48s", detail: "2.1x engagement lift" },
      ],
      gallery: [],
      pagespeed: {
        testedUrl: "https://bridgestudio.example.com",
        deviceTested: "Mobile",
        auditDate: "2026-02-24",
        desktopBeforeScore: 63,
        desktopAfterScore: 100,
        summaryNotes:
          "Replaced 18MB uncompressed gallery images with progressive responsive WebP/AVIF assets and removed scroll-blocking JS parallax.",
        before: {
          performance: 39,
          accessibility: 79,
          bestPractices: 78,
          seo: 85,
          lcp: "5.8s",
          fcp: "2.8s",
          cls: "0.18",
          inp: "310ms",
          ttfb: "0.65s",
          speedIndex: "5.9s",
          screenshotUrl: "",
        },
        after: {
          performance: 98,
          accessibility: 99,
          bestPractices: 100,
          seo: 100,
          lcp: "1.1s",
          fcp: "0.7s",
          cls: "0.00",
          inp: "38ms",
          ttfb: "0.14s",
          speedIndex: "1.3s",
          screenshotUrl: "",
        },
      },
      techAudit: {
        fileName: "bridge-studio-tech-audit.xlsx",
        fileUrl: "",
        uploadedAt: "2026-02-24",
        auditorName: "TechForbs Frontend Engineering",
        summary:
          "Media weight, animation frame-budget, and accessibility audit for Bridge Studio.",
        rows: [
          {
            id: "bs-1",
            category: "Media Weight",
            auditItem: "18MB uncompressed PNG/JPG portfolio assets on homepage",
            priority: "Critical",
            status: "Fixed",
            beforeState: "18.4MB total homepage transfer weight",
            afterState: "1.1MB responsive AVIF/WebP srcset with lazy offscreen loading",
            impact: "-94% payload size",
          },
          {
            id: "bs-2",
            category: "Rendering FPS",
            auditItem: "Scroll-linked top/height mutations causing layout thrashing",
            priority: "High",
            status: "Fixed",
            beforeState: "22fps jank on mobile Safari scroll",
            afterState: "Compositor-only transform/opacity transitions at locked 60fps",
            impact: "Zero dropped frames",
          },
          {
            id: "bs-3",
            category: "SEO & Social",
            auditItem: "Dynamic OpenGraph cards & canonical metadata per case study",
            priority: "Medium",
            status: "Passed",
            beforeState: "Generic single title/meta across all portfolio routes",
            afterState: "Unique per-project metadata, OG previews & sitemap.xml",
            impact: "+62% inbound RFPs",
          },
        ],
      },
    },
  ];

  const insertProject = db.prepare(`
    INSERT INTO projects (
      slug, title, tagline, client_name, client_industry, engagement_type,
      category_id, status, featured, sort_order, live_url, timeline, year,
      team_size, hero_image, brief_description, problem_statement,
      solution_approach, case_study_markdown, deliverables_json,
      tech_stack_json, impact_metrics_json, gallery_json, pagespeed_json,
      tech_audit_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const proj of projects) {
    const categoryId = categoryIdBySlug.get(proj.categorySlug) || 1;
    const cat = SEED_CATEGORIES.find((c) => c.slug === proj.categorySlug);
    const accent = cat?.accentColor || "#0077ff";

    const desktopImg = generateGallerySvgAsset({
      fileName: `${proj.slug}-desktop.svg`,
      title: proj.title,
      subtitle: proj.tagline,
      badge: cat?.name || "TechForbs Case Study",
      accent,
      device: "desktop",
      metrics: proj.impactMetrics,
      stack: proj.techStack,
    });

    const mobileImg = generateGallerySvgAsset({
      fileName: `${proj.slug}-mobile.svg`,
      title: proj.clientName,
      subtitle: "Responsive Mobile Flagship",
      badge: "Mobile Experience",
      accent,
      device: "mobile",
      metrics: proj.impactMetrics,
      stack: proj.techStack,
    });

    const archImg = generateGallerySvgAsset({
      fileName: `${proj.slug}-architecture.svg`,
      title: proj.title,
      subtitle: "Production Stack & Data Flow",
      badge: "System Blueprint",
      accent,
      device: "architecture",
      metrics: proj.impactMetrics,
      stack: proj.techStack,
    });

    const beforeShot = generatePageSpeedScreenshotSvg({
      fileName: `${proj.slug}-psi-before.svg`,
      phase: "BEFORE",
      testedUrl: proj.pagespeed.testedUrl,
      device: proj.pagespeed.deviceTested,
      metrics: proj.pagespeed.before,
    });

    const afterShot = generatePageSpeedScreenshotSvg({
      fileName: `${proj.slug}-psi-after.svg`,
      phase: "AFTER",
      testedUrl: proj.pagespeed.testedUrl,
      device: proj.pagespeed.deviceTested,
      metrics: proj.pagespeed.after,
    });

    const auditFileUrl = writeAuditXlsx(
      proj.techAudit.fileName,
      `${proj.clientName} Audit`,
      proj.techAudit.rows
    );

    const gallery = [
      {
        id: `${proj.slug}-g1`,
        url: desktopImg,
        caption: `${proj.clientName} — Primary Desktop Flagship & Conversion Interface`,
        device: "desktop" as const,
      },
      {
        id: `${proj.slug}-g2`,
        url: mobileImg,
        caption: `${proj.clientName} — Responsive Mobile Experience & Telemetry`,
        device: "mobile" as const,
      },
      {
        id: `${proj.slug}-g3`,
        url: archImg,
        caption: `${proj.clientName} — Engineering Architecture & Integration Flow`,
        device: "architecture" as const,
      },
    ];

    const pagespeed = {
      ...proj.pagespeed,
      before: { ...proj.pagespeed.before, screenshotUrl: beforeShot },
      after: { ...proj.pagespeed.after, screenshotUrl: afterShot },
    };

    const techAudit = {
      ...proj.techAudit,
      fileUrl: auditFileUrl,
    };

    insertProject.run(
      proj.slug || "",
      proj.title,
      proj.tagline,
      proj.clientName,
      proj.clientIndustry,
      proj.engagementType,
      categoryId,
      proj.status,
      proj.featured ? 1 : 0,
      proj.sortOrder ?? 0,
      proj.liveUrl,
      proj.timeline,
      proj.year,
      proj.teamSize,
      desktopImg,
      proj.briefDescription,
      proj.problemStatement,
      proj.solutionApproach,
      proj.caseStudyMarkdown,
      JSON.stringify(proj.deliverables),
      JSON.stringify(proj.techStack),
      JSON.stringify(proj.impactMetrics),
      JSON.stringify(gallery),
      JSON.stringify(pagespeed),
      JSON.stringify(techAudit)
    );
  }
}
