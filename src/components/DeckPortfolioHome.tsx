"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import {
  ScrollAnimatedBar,
  ScrollAnimatedMetric,
  ScrollProgressBar,
} from "./ScrollReveal";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function DeckPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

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

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-deck-index"));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
    );

    const els = document.querySelectorAll("[data-deck-index]");
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredProjects]);

  const activeProject =
    filteredProjects[Math.min(activeIndex, Math.max(0, filteredProjects.length - 1))] ||
    filteredProjects[0];

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-[#f4f4f5]">
      <ScrollProgressBar accentColor="#0077ff" />

      {/* Clean Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0c0c0e]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] text-white/45">
              / Deck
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
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 hover:border-white/35"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#0077ff] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1a85ff]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Sticky Left Control Panel + Right Sticky Stacking Card Deck */}
      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Control Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#141418] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-white/50">
                  SCROLL DECK
                </span>
                <span className="font-mono text-xs font-bold tabular-nums text-[#3b82f6]">
                  {String(Math.min(activeIndex + 1, Math.max(1, filteredProjects.length))).padStart(2, "0")}{" "}
                  / {String(filteredProjects.length).padStart(2, "0")}
                </span>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Filter deck..."
                  className="w-full rounded-lg border border-white/10 bg-[#0c0c0e] py-2 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:border-[#0077ff] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setActiveIndex(0);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === "all"
                      ? "bg-white text-[#0c0c0e]"
                      : "bg-[#0c0c0e] text-white/65 hover:text-white"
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
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setActiveIndex(0);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        selectedCategory === cat.slug
                          ? "bg-white text-[#0c0c0e]"
                          : "bg-[#0c0c0e] text-white/65 hover:text-white"
                      }`}
                    >
                      {cat.name} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {activeProject && (
              <div className="hidden lg:block rounded-2xl border border-white/10 bg-[#141418] p-5 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                  CURRENTLY IN VIEW
                </p>
                <p className="font-display text-base font-bold text-white">
                  {activeProject.title}
                </p>
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/55">PageSpeed Score</span>
                    <span className="font-mono font-semibold text-emerald-400">
                      {activeProject.pagespeed.after.performance}/100
                    </span>
                  </div>
                  <ScrollAnimatedBar
                    percent={activeProject.pagespeed.after.performance}
                    color="#10b981"
                  />
                </div>
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#3b82f6] hover:underline"
                >
                  Open Case Study <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </aside>

          {/* Right Column: Sticky Stacking Card Deck */}
          <div className="lg:col-span-8 space-y-8 pb-24">
            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#141418] p-12 text-center text-sm text-white/60">
                No matching projects in deck.
              </div>
            ) : (
              filteredProjects.map((project, idx) => {
                const beforeScore = project.pagespeed?.before?.performance || 0;
                const afterScore = project.pagespeed?.after?.performance || 0;
                const topOffset = 84 + Math.min(idx, 4) * 16;

                return (
                  <div
                    key={project.id}
                    data-deck-index={idx}
                    style={{ top: `${topOffset}px` }}
                    className="lg:sticky rounded-2xl border border-white/15 bg-[#141418] shadow-[0_-18px_40px_rgba(0,0,0,0.65)] overflow-hidden transition-transform duration-300"
                  >
                    <div className="grid md:grid-cols-12">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="md:col-span-6 block aspect-[16/11] md:aspect-auto overflow-hidden bg-[#0a0a0d]"
                      >
                        <img
                          src={project.heroImage || project.gallery[0]?.url}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </Link>

                      <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-7 space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-semibold text-[#3b82f6]">
                              {String(idx + 1).padStart(2, "0")} ·{" "}
                              {project.categoryName}
                            </span>
                            <span className="text-white/50">{project.year}</span>
                          </div>

                          <Link href={`/projects/${project.slug}`} className="block">
                            <h2 className="font-display text-xl font-bold text-white hover:text-[#3b82f6] transition-colors">
                              {project.title}
                            </h2>
                          </Link>

                          <p className="line-clamp-3 text-xs leading-relaxed text-white/70 sm:text-sm">
                            {project.briefDescription}
                          </p>
                        </div>

                        <div className="space-y-3 border-t border-white/10 pt-4">
                          <div className="grid grid-cols-2 gap-3 text-xs">
                            <div>
                              <p className="text-[10px] uppercase text-white/45">
                                PageSpeed Uplift
                              </p>
                              <p className="font-mono text-base font-bold tabular-nums text-emerald-400">
                                {beforeScore} →{" "}
                                <ScrollAnimatedMetric value={`${afterScore}`} />
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase text-white/45">
                                {project.impactMetrics[0]?.label || "Client"}
                              </p>
                              <p className="font-mono text-base font-bold tabular-nums text-white">
                                {project.impactMetrics[0]?.value ||
                                  project.clientName}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-white/50">
                              {project.techStack.slice(0, 3).join(" · ")}
                            </span>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0c0c0e] hover:bg-white/90"
                            >
                              Open <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
