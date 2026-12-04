"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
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

export function BroadsheetPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialProjects.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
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
  }, [initialProjects, selectedCategory, search]);

  const leadProject = filteredProjects[0] || null;
  const secondaryProjects = filteredProjects.slice(1);

  return (
    <div className="min-h-screen bg-[#141311] text-[#e8e4dc]">
      {/* Masthead */}
      <header className="sticky top-0 z-50 border-b border-[#2a2824] bg-[#141311]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[84rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border-l border-[#2a2824] pl-3 text-[11px] uppercase tracking-[0.14em] text-[#9c9589]">
              Portfolio Spec Sheet
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1 border border-[#2a2824] px-3 py-1.5 text-xs font-medium text-[#e8e4dc] hover:border-[#d97757]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 bg-[#d97757] px-3.5 py-1.5 text-xs font-semibold text-[#141311] hover:bg-[#e58768]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Ruled Broadsheet Filter Strip */}
      <main className="mx-auto max-w-[84rem] px-5 py-6 md:px-8">
        <div className="flex flex-col gap-4 border-y border-[#2a2824] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`transition-colors ${
                selectedCategory === "all"
                  ? "font-semibold text-[#d97757] underline underline-offset-4"
                  : "text-[#9c9589] hover:text-[#e8e4dc]"
              }`}
            >
              All ({initialProjects.length})
            </button>
            {categories.map((cat) => {
              const count = initialProjects.filter(
                (p) => p.categorySlug === cat.slug
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`transition-colors ${
                    selectedCategory === cat.slug
                      ? "font-semibold text-[#d97757] underline underline-offset-4"
                      : "text-[#9c9589] hover:text-[#e8e4dc]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9c9589]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search spec archive..."
              className="w-full border border-[#2a2824] bg-[#1a1816] py-1.5 pl-8 pr-3 text-xs text-[#e8e4dc] placeholder:text-[#9c9589] focus:border-[#d97757] focus:outline-none"
            />
          </div>
        </div>

        {/* Broadsheet Newspaper Grid */}
        {!leadProject ? (
          <div className="border-b border-[#2a2824] py-16 text-center text-sm text-[#9c9589]">
            No projects match the current filter.
          </div>
        ) : (
          <div className="grid border-b border-[#2a2824] lg:grid-cols-12">
            {/* Lead Feature Column */}
            <article className="lg:col-span-6 lg:border-r lg:border-[#2a2824] py-8 lg:pr-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
                  <span className="font-semibold text-[#d97757]">
                    Lead Dossier · {leadProject.categoryName}
                  </span>
                  <span className="tabular-nums text-[#9c9589]">
                    {leadProject.clientName} · {leadProject.year}
                  </span>
                </div>

                <Link
                  href={`/projects/${leadProject.slug}`}
                  className="block overflow-hidden border border-[#2a2824] bg-[#100f0d]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={leadProject.heroImage || leadProject.gallery[0]?.url}
                      alt={leadProject.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                <Link href={`/projects/${leadProject.slug}`} className="block">
                  <h1 className="font-display text-2xl font-bold leading-tight text-[#e8e4dc] hover:text-[#d97757] transition-colors sm:text-3xl">
                    {leadProject.title}
                  </h1>
                </Link>

                <p className="text-sm leading-relaxed text-[#b8b1a6]">
                  {leadProject.briefDescription}
                </p>

                <div className="grid grid-cols-2 gap-4 border-t border-[#2a2824] pt-4 text-xs">
                  <div>
                    <p className="text-[#9c9589]">Problem</p>
                    <p className="mt-1 line-clamp-2 text-[#e8e4dc]">
                      {leadProject.problemStatement}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#9c9589]">PageSpeed Gain</p>
                    <p className="mt-1 tabular-nums text-lg font-bold text-[#7fa886]">
                      {leadProject.pagespeed.before.performance} →{" "}
                      {leadProject.pagespeed.after.performance}/100
                    </p>
                    <p className="tabular-nums text-[11px] text-[#9c9589]">
                      LCP {leadProject.pagespeed.before.lcp} →{" "}
                      {leadProject.pagespeed.after.lcp}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#2a2824] pt-4 text-xs">
                <span className="text-[#9c9589]">
                  {leadProject.techStack.slice(0, 4).join(" / ")}
                </span>
                <Link
                  href={`/projects/${leadProject.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#d97757] hover:underline"
                >
                  Open Spec Sheet <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            {/* Right Spec Columns */}
            <div className="lg:col-span-6 divide-y divide-[#2a2824] lg:pl-8">
              {secondaryProjects.length === 0 ? (
                <div className="py-12 text-xs text-[#9c9589]">
                  Only one project in this category.
                </div>
              ) : (
                secondaryProjects.map((proj, idx) => (
                  <Link
                    key={proj.id}
                    href={`/projects/${proj.slug}`}
                    className="group grid gap-4 py-6 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-4 overflow-hidden border border-[#2a2824] bg-[#100f0d]">
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={proj.heroImage || proj.gallery[0]?.url}
                          alt={proj.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-8 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[#d97757]">
                          {String(idx + 2).padStart(2, "0")} ·{" "}
                          {proj.categoryName}
                        </span>
                        <span className="tabular-nums text-[#7fa886] font-medium">
                          PSI {proj.pagespeed.before.performance} →{" "}
                          {proj.pagespeed.after.performance}
                        </span>
                      </div>
                      <h2 className="font-display text-base font-bold text-[#e8e4dc] group-hover:text-[#d97757] transition-colors">
                        {proj.title}
                      </h2>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#9c9589]">
                        {proj.briefDescription}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[11px] text-[#9c9589]">
                        <span>
                          {proj.clientName} ·{" "}
                          {proj.techStack.slice(0, 3).join(", ")}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#e8e4dc] group-hover:text-[#d97757]" />
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="mx-auto flex max-w-[84rem] flex-col justify-between gap-3 px-5 py-7 text-xs text-[#9c9589] sm:flex-row sm:items-center md:px-8">
        <span>© 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com</span>
        <div className="flex items-center gap-5">
          <Link href="/admin" className="hover:text-[#e8e4dc]">
            Admin CMS
          </Link>
          <a href={MAIN_SITE_URL} target="_blank" rel="noreferrer" className="hover:text-[#e8e4dc]">
            TechForbs.com
          </a>
        </div>
      </footer>
    </div>
  );
}
