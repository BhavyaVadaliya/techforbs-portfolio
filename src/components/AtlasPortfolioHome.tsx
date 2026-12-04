"use client";

import React, { useEffect, useMemo, useState } from "react";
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

export function AtlasPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number>(
    initialProjects[0]?.id || 0
  );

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

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedId) ||
      filteredProjects[0] ||
      null
    );
  }, [filteredProjects, selectedId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        filteredProjects.length === 0
      ) {
        return;
      }
      const idx = filteredProjects.findIndex((p) => p.id === activeProject?.id);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = filteredProjects[(idx + 1) % filteredProjects.length];
        if (next) setSelectedId(next.id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev =
          filteredProjects[
            (idx - 1 + filteredProjects.length) % filteredProjects.length
          ];
        if (prev) setSelectedId(prev.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filteredProjects, activeProject?.id]);

  return (
    <div className="min-h-screen bg-[#111214] text-[#ecece9]">
      {/* Flat Architectural Top Bar */}
      <header className="sticky top-0 z-50 border-b border-[#24262b] bg-[#111214]">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs text-[#7a7d85]">
              Index · Use ↑/↓ keys or hover to inspect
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
              className="hidden sm:inline-flex items-center gap-1 border border-[#2c2f36] px-3 py-1.5 text-xs font-medium text-[#ecece9] hover:border-[#ecece9]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 bg-[#f3f2ee] px-3.5 py-1.5 text-xs font-semibold text-[#111214] hover:bg-white"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Full-Width Split-Viewport Monograph */}
      <main className="mx-auto max-w-[90rem] lg:grid lg:min-h-[calc(100vh-56px)] lg:grid-cols-12">
        {/* LEFT PANE: Typography-Only Index */}
        <section className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#24262b] flex flex-col">
          {/* Underline Filter Tabs & Search */}
          <div className="border-b border-[#24262b] px-5 py-4 space-y-3 md:px-7">
            <div className="relative">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7a7d85]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search client, technology, or scope..."
                className="w-full border-b border-[#24262b] bg-transparent py-1.5 pl-6 pr-2 text-xs text-[#ecece9] placeholder:text-[#7a7d85] focus:border-[#ecece9] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`pb-1 transition-colors ${
                  selectedCategory === "all"
                    ? "border-b border-[#f3f2ee] font-semibold text-[#f3f2ee]"
                    : "text-[#7a7d85] hover:text-[#ecece9]"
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
                    className={`pb-1 transition-colors ${
                      selectedCategory === cat.slug
                        ? "border-b border-[#f3f2ee] font-semibold text-[#f3f2ee]"
                        : "text-[#7a7d85] hover:text-[#ecece9]"
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pure Typographic List */}
          <div className="divide-y divide-[#24262b]">
            {filteredProjects.length === 0 ? (
              <p className="p-8 text-xs text-[#7a7d85]">
                No matching projects.
              </p>
            ) : (
              filteredProjects.map((project, idx) => {
                const isSelected = activeProject?.id === project.id;
                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setSelectedId(project.id)}
                    onClick={() => setSelectedId(project.id)}
                    className={`cursor-pointer px-5 py-5 transition-colors md:px-7 ${
                      isSelected
                        ? "bg-[#1a1c20]"
                        : "hover:bg-[#151619]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 text-[11px] text-[#7a7d85]">
                          <span className="tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{project.clientName}</span>
                          <span>·</span>
                          <span>{project.categoryName}</span>
                        </div>
                        <h2
                          className={`font-display text-base font-semibold tracking-tight sm:text-lg ${
                            isSelected ? "text-white" : "text-[#d0d1ce]"
                          }`}
                        >
                          {project.title}
                        </h2>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="tabular-nums text-xs text-[#7a7d85]">
                          {project.year}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          aria-label={`Open ${project.title}`}
                          className="inline-flex h-7 w-7 items-center justify-center border border-[#2c2f36] text-[#ecece9] hover:border-white"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* RIGHT PANE: Interactive Preview Stage */}
        <section className="lg:col-span-7 bg-[#15161a]">
          <div className="lg:sticky lg:top-14 p-6 sm:p-10 space-y-7">
            {activeProject ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24262b] pb-4 text-xs">
                  <span className="text-[#9ea2aa]">
                    {activeProject.clientName} — {activeProject.clientIndustry}
                  </span>
                  <span className="tabular-nums text-[#ecece9]">
                    {activeProject.timeline} · {activeProject.engagementType}
                  </span>
                </div>

                {/* Edge-to-Edge Frame */}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="block overflow-hidden border border-[#2a2d34] bg-[#0e0f11]"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={
                        activeProject.heroImage ||
                        activeProject.gallery[0]?.url
                      }
                      alt={activeProject.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>
                </Link>

                {/* Asymmetric Two-Column Summary */}
                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-7 space-y-3">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#a8abb3]">
                      {activeProject.briefDescription}
                    </p>
                    <p className="border-l-2 border-[#4a4e58] pl-3 text-xs leading-relaxed text-[#8d919a]">
                      {activeProject.problemStatement}
                    </p>
                  </div>

                  <div className="md:col-span-5 flex flex-col justify-between space-y-5 border-t md:border-t-0 md:border-l border-[#24262b] pt-5 md:pt-0 md:pl-6">
                    <div className="space-y-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#7a7d85]">
                          PageSpeed Insights
                        </p>
                        <p className="mt-1 tabular-nums text-xl font-bold text-[#f3f2ee]">
                          {activeProject.pagespeed.before.performance} →{" "}
                          <span className="text-[#88c096]">
                            {activeProject.pagespeed.after.performance}
                          </span>
                        </p>
                        <p className="tabular-nums text-xs text-[#7a7d85]">
                          LCP {activeProject.pagespeed.before.lcp} →{" "}
                          {activeProject.pagespeed.after.lcp}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#7a7d85]">
                          Documentation
                        </p>
                        <p className="mt-1 tabular-nums text-xs text-[#ecece9]">
                          {activeProject.gallery.length} gallery views ·{" "}
                          {activeProject.techAudit.rows.length} audit checks
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/projects/${activeProject.slug}`}
                      className="inline-flex items-center justify-between bg-[#f3f2ee] px-4 py-3 text-xs font-semibold text-[#111214] hover:bg-white transition-colors"
                    >
                      <span>Open Full Dossier</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              <p className="py-20 text-center text-sm text-[#7a7d85]">
                Select a project from the index.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
