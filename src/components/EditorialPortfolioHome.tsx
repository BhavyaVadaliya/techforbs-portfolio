"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { EditorialAddProjectDrawer } from "./EditorialAddProjectDrawer";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

type EditorialFilterKey =
  | "all"
  | "ecommerce"
  | "webapps"
  | "wordpress"
  | "speed";

const EDITORIAL_TABS: { key: EditorialFilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ecommerce", label: "E-Commerce" },
  { key: "webapps", label: "Web Apps" },
  { key: "wordpress", label: "WordPress & CMS" },
  { key: "speed", label: "Speed & Audits" },
];

function matchesEditorialTab(project: Project, tab: EditorialFilterKey): boolean {
  if (tab === "all") return true;
  const slug = (project.categorySlug || "").toLowerCase();
  const name = (project.categoryName || "").toLowerCase();
  if (tab === "ecommerce") {
    return slug.includes("shopify") || name.includes("commerce");
  }
  if (tab === "wordpress") {
    return slug.includes("wordpress") || name.includes("woocommerce");
  }
  if (tab === "speed") {
    return slug.includes("performance") || name.includes("seo") || name.includes("audit");
  }
  if (tab === "webapps") {
    return (
      slug.includes("custom-web") ||
      slug.includes("ai") ||
      slug.includes("ui-ux")
    );
  }
  return true;
}

function LightUiPreviewFrame({ project }: { project: Project }) {
  // If user uploaded a custom non-SVG photo/screenshot, render it cleanly
  if (
    project.heroImage &&
    !project.heroImage.endsWith(".svg")
  ) {
    return (
      <img
        src={project.heroImage}
        alt={project.title}
        className="h-full w-full object-cover"
      />
    );
  }

  const m0 = project.impactMetrics[0] || { label: "Performance", value: "96/100" };
  const m1 = project.impactMetrics[1] || {
    label: "Mobile LCP",
    value: project.pagespeed?.after?.lcp || "1.3s",
  };
  const beforeScore = project.pagespeed?.before?.performance || 38;
  const afterScore = project.pagespeed?.after?.performance || 97;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F8F9FA] p-4 text-[#111315]">
      {/* Top minimal interface bar */}
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5 text-[11px]">
        <span className="font-medium text-[#111315] truncate">
          {project.clientName}
        </span>
        <span className="tabular-nums text-[#525866]">
          {project.pagespeed?.testedUrl
            ? project.pagespeed.testedUrl.replace(/^https?:\/\//, "").split("/")[0]
            : `${project.year}`}
        </span>
      </div>

      {/* Actual UI metric & audit layout preview */}
      <div className="my-auto grid grid-cols-2 gap-2.5 py-3">
        <div className="rounded-md border border-[#E5E7EB] bg-white p-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#525866]">
            {m0.label}
          </p>
          <p className="mt-1 tabular-nums text-lg font-semibold tracking-tight text-[#111315]">
            {m0.value}
          </p>
        </div>

        <div className="rounded-md border border-[#E5E7EB] bg-white p-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#525866]">
            {m1.label}
          </p>
          <p className="mt-1 tabular-nums text-lg font-semibold tracking-tight text-[#1D4ED8]">
            {m1.value}
          </p>
        </div>
      </div>

      {/* Bottom Lighthouse & Audit summary strip */}
      <div className="flex items-center justify-between rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-[11px]">
        <span className="text-[#525866]">Lighthouse</span>
        <span className="tabular-nums font-medium text-[#111315]">
          {beforeScore} → <span className="text-[#047857]">{afterScore}</span>
          <span className="mx-1.5 text-[#CBD5E1]">|</span>
          <span className="text-[#525866]">
            {project.techAudit?.rows?.length || 0} audit checks
          </span>
        </span>
      </div>
    </div>
  );
}

export function EditorialPortfolioHome({
  initialProjects,
  categories,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [activeTab, setActiveTab] = useState<EditorialFilterKey>("all");
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (!matchesEditorialTab(p, activeTab)) return false;
      if (q) {
        const hay = [
          p.title,
          p.clientName,
          p.briefDescription,
          p.categoryName || "",
          ...p.techStack,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, activeTab, search]);

  return (
    <div className="font-editorial min-h-screen bg-[#FFFFFF] text-[#111315]">
      {/* Minimal Single-Row Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border-l border-[#E5E7EB] pl-3 text-xs font-medium text-[#525866]">
              portfolio.techforbs.com
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#525866]">
            <a href="#work" className="text-[#111315]">
              Work
            </a>
            <a
              href={`${MAIN_SITE_URL}/#solutions-section`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              Capabilities
            </a>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="light"
            />

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </button>
          </div>
        </div>
      </header>

      {/* Integrated Filter Bar */}
      <main id="work" className="mx-auto max-w-6xl px-5 md:px-8">
        <section className="py-6 border-b border-[#E5E7EB]">
          {/* Filter Tabs & Subtle Search */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {EDITORIAL_TABS.map((tab) => {
                const count = projects.filter((p) =>
                  matchesEditorialTab(p, tab.key)
                ).length;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#111315] text-white"
                        : "bg-[#F1F3F5] text-[#525866] hover:text-[#111315]"
                    }`}
                  >
                    {tab.label}{" "}
                    <span className="tabular-nums opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#525866]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search client, stack, or scope..."
                className="w-full rounded-md border border-[#E5E7EB] bg-[#F8F9FA] py-2 pl-8 pr-3 text-xs text-[#111315] placeholder:text-[#525866] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Project Index Grid */}
        <section className="py-12 md:py-14">
          {filteredProjects.length === 0 ? (
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-12 text-center space-y-3">
              <p className="text-base font-semibold text-[#111315]">
                No matching projects
              </p>
              <p className="text-sm text-[#525866]">
                Clear your search input or switch category tabs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("all");
                  setSearch("");
                }}
                className="rounded-md border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-medium text-[#111315]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const beforeLcp = project.pagespeed?.before?.lcp;
                const afterLcp = project.pagespeed?.after?.lcp;
                const metricText =
                  beforeLcp && afterLcp && beforeLcp !== "—"
                    ? `Mobile LCP ${beforeLcp} → ${afterLcp}`
                    : project.impactMetrics[0]
                    ? `${project.impactMetrics[0].label}: ${project.impactMetrics[0].value}`
                    : `PSI ${project.pagespeed.before.performance} → ${project.pagespeed.after.performance}`;

                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] transition-colors hover:border-[#111315]"
                  >
                    {/* Preview Frame */}
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB]">
                      <LightUiPreviewFrame project={project} />
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                          {project.categoryName}
                        </span>
                        <span className="tabular-nums text-[11px] text-[#525866]">
                          {project.year}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-[#111315] group-hover:text-[#1D4ED8] transition-colors">
                        {project.title}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525866]">
                        {project.briefDescription}
                      </p>

                      {/* Max 3 Tech Stack Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 text-[11px] font-medium text-[#525866]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Concrete Metric Footer */}
                      <div className="mt-auto pt-4">
                        <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-xs">
                          <span className="tabular-nums font-medium text-[#111315]">
                            {metricText}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#525866] group-hover:text-[#1D4ED8]">
                            Details <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Clean Light Editorial Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-8 text-xs text-[#525866] sm:flex-row sm:items-center md:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/images/techforbs-logo.png"
              alt="TechForbs"
              className="h-5 w-auto object-contain"
            />
            <span>·</span>
            <span>E-1219, Ganesh Glory 11, Ahmedabad · info@techforbs.com</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/admin" className="hover:text-[#111315]">
              Full Admin CMS
            </Link>
            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111315]"
            >
              TechForbs.com
            </a>
          </div>
        </div>
      </footer>

      <EditorialAddProjectDrawer
        open={drawerOpen}
        categories={categories}
        onClose={() => setDrawerOpen(false)}
        onCreated={(newProj) => {
          setProjects((prev) => [newProj, ...prev]);
        }}
      />
    </div>
  );
}
