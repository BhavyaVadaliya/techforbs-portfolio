"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileSpreadsheet,
  Gauge,
  Images,
  Plus,
  Search,
} from "lucide-react";
import type { Category, EngagementType, Project } from "@/lib/types";
import { Footer } from "./Footer";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

const SEGMENTS: ("All" | EngagementType)[] = [
  "All",
  "Enterprise",
  "SMEs & Scaleups",
  "Agencies",
  "Startups",
];

export function TechForbsPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSegment, setSelectedSegment] = useState<"All" | EngagementType>("All");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialProjects.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (selectedSegment !== "All" && p.engagementType !== selectedSegment) {
        return false;
      }
      if (q) {
        const hay = [
          p.title,
          p.clientName,
          p.clientIndustry,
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
  }, [initialProjects, selectedCategory, selectedSegment, search]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      {/* TechForbs Website Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101010]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[78rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block rounded-full border border-[#00a3ff]/35 bg-[#0077ff]/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#00e5ff]">
              portfolio.techforbs.com
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/75">
            <a href="#work" className="text-white">
              Portfolio
            </a>
            <a
              href={`${MAIN_SITE_URL}/#solutions-section`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href={`${MAIN_SITE_URL}/about`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Company
            </a>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin CMS
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />

            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#00e5ff]/50"
            >
              <Plus className="h-3.5 w-3.5 text-[#00e5ff]" />
              Add Project
            </Link>

            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#00b4ff]/50 bg-gradient-to-r from-[#0077ff] to-[#0099ff] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(0,119,255,0.35)] hover:brightness-110"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Split Category Rail + Diagonal Project Cards (TechForbs .solutions__tabs + .build-for__card) */}
      <section
        id="work"
        className="mx-auto max-w-[78rem] px-5 py-8 md:px-8 lg:py-10"
      >
        {/* heading_combined signature header */}
        <div className="flex flex-col gap-3 border-b border-white/10 pb-8 md:flex-row md:items-start md:gap-10">
          <div className="w-36 shrink-0 pt-1.5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
              OUR WORK
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                {activeCategoryObj
                  ? activeCategoryObj.name
                  : "All engineered client projects"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-white/65">
                {activeCategoryObj
                  ? activeCategoryObj.description
                  : "Select a category on the left or search by technology, client, or industry."}
              </p>
            </div>
            <span className="tabular-nums text-xs font-semibold text-white/55">
              Showing {filteredProjects.length} of {initialProjects.length} builds
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Rail (TechForbs .solutions__tabs-nav style) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project, client, or stack..."
                className="w-full rounded-tl-xl rounded-br-xl border border-white/12 bg-[#13141f] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[#00e5ff] focus:outline-none"
              />
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`relative flex w-full items-center justify-between py-3.5 pl-4 pr-2 text-left text-sm transition-colors ${
                  selectedCategory === "all"
                    ? "font-semibold text-[#00e5ff]"
                    : "font-medium text-white/60 hover:text-white"
                }`}
              >
                {selectedCategory === "all" && (
                  <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
                )}
                <span>All Categories</span>
                <span className="tabular-nums text-xs opacity-75">
                  {initialProjects.length}
                </span>
              </button>

              {categories.map((cat) => {
                const count = initialProjects.filter(
                  (p) => p.categorySlug === cat.slug
                ).length;
                const active = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`relative flex w-full items-center justify-between py-3.5 pl-4 pr-2 text-left text-sm transition-colors ${
                      active
                        ? "font-semibold text-[#00e5ff]"
                        : "font-medium text-white/60 hover:text-white"
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
                    )}
                    <span>{cat.name}</span>
                    <span className="tabular-nums text-xs opacity-75">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Segment Filter */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
                Who We Build For
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SEGMENTS.map((seg) => (
                  <button
                    key={seg}
                    type="button"
                    onClick={() => setSelectedSegment(seg)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      selectedSegment === seg
                        ? "border-[#00e5ff]/60 bg-[#0077ff]/25 text-white"
                        : "border-white/10 bg-[#13141f] text-white/65 hover:text-white"
                    }`}
                  >
                    {seg}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Column: Asymmetric Diagonal TechForbs Project Cards */}
          <div className="lg:col-span-8 space-y-6">
            {filteredProjects.length === 0 ? (
              <div className="rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] p-12 text-center space-y-3">
                <p className="font-display text-lg font-semibold text-white">
                  No projects match your current filter
                </p>
                <p className="text-sm text-white/60">
                  Reset filters to view all TechForbs case studies.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedSegment("All");
                    setSearch("");
                  }}
                  className="rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-white hover:border-[#00e5ff]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredProjects.map((project) => {
                const beforeScore = project.pagespeed?.before?.performance || 0;
                const afterScore = project.pagespeed?.after?.performance || 0;

                return (
                  <article
                    key={project.id}
                    className="group relative overflow-hidden rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] transition-all duration-300 hover:border-[#00a3ff]/55"
                  >
                    {/* Subtle TechForbs bottom-blue hover wash */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        backgroundImage:
                          "linear-gradient(transparent 20%, rgba(0, 119, 255, 0.16) 100%)",
                      }}
                    />

                    <div className="relative z-10 grid gap-6 p-6 md:grid-cols-12 md:items-center">
                      {/* Image Preview */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="md:col-span-5 block overflow-hidden rounded-tl-xl rounded-br-xl border border-white/10 bg-[#0e0e16]"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={project.heroImage || project.gallery[0]?.url}
                            alt={project.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      </Link>

                      {/* Card Details */}
                      <div className="md:col-span-7 space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#00e5ff]">
                            {project.categoryName}
                          </span>
                          <span className="text-white/55">
                            {project.clientName} · {project.engagementType} ·{" "}
                            {project.year}
                          </span>
                        </div>

                        <Link href={`/projects/${project.slug}`} className="block">
                          <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#00e5ff]">
                            {project.title}
                          </h3>
                        </Link>

                        <p className="line-clamp-2 text-sm leading-relaxed text-white/70">
                          {project.briefDescription}
                        </p>

                        {/* Highlighted Problem -> Outcome Strip */}
                        <div className="rounded-tr-xl rounded-bl-xl bg-white/[0.06] px-3.5 py-2.5 text-xs text-white/85">
                          <span className="font-semibold text-[#00e5ff]">
                            Challenge solved:{" "}
                          </span>
                          <span className="line-clamp-1">
                            {project.problemStatement}
                          </span>
                        </div>

                        {/* Bottom Bar: PSI + Gallery/Audit + Link */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a0eeb0]/30 bg-[#1e2620] px-2.5 py-1 font-semibold tabular-nums text-[#a0eeb0]">
                              <Gauge className="h-3.5 w-3.5" />
                              PSI {beforeScore} → {afterScore}
                            </span>
                            <span className="inline-flex items-center gap-1 text-white/60">
                              <Images className="h-3.5 w-3.5 text-[#00e5ff]" />
                              {project.gallery.length}
                            </span>
                            <span className="inline-flex items-center gap-1 text-white/60">
                              <FileSpreadsheet className="h-3.5 w-3.5 text-[#00e5ff]" />
                              {project.techAudit.rows.length} checks
                            </span>
                          </div>

                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#00e5ff]"
                          >
                            View Case Study
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* TechForbs CTA Banner */}
      <section className="mx-auto max-w-[78rem] px-5 pb-16 md:px-8">
        <div
          className="flex flex-col justify-between gap-6 rounded-tl-3xl rounded-br-3xl border border-white/10 p-8 sm:flex-row sm:items-center sm:p-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,119,255,0.16) 0%, rgba(0,229,255,0.05) 100%)",
          }}
        >
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
              READY TO BUILD?
            </p>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s build your next digital flagship together.
            </h2>
          </div>
          <a
            href={`${MAIN_SITE_URL}/#contact-section`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#00b4ff]/50 bg-gradient-to-r from-[#0077ff] to-[#0099ff] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_26px_rgba(0,119,255,0.38)] hover:brightness-110"
          >
            Book a Call
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
