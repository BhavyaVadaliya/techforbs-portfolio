"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { ScrollProgressBar, ScrollReveal } from "./ScrollReveal";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function KineticPortfolioHome({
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

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#f4f4f5]">
      <ScrollProgressBar accentColor="#3b82f6" />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0c10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs text-white/45">
              Portfolio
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
              <Plus className="h-3.5 w-3.5" />
              Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#2563eb] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Direct Category Strip + Alternating Zig-Zag Showcase */}
      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 space-y-12">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-white text-[#0b0c10]"
                  : "bg-white/[0.05] text-white/65 hover:text-white"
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
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedCategory === cat.slug
                      ? "bg-white text-[#0b0c10]"
                      : "bg-white/[0.05] text-white/65 hover:text-white"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search case studies..."
              className="w-full rounded-lg border border-white/10 bg-[#14161c] py-2 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:border-[#3b82f6] focus:outline-none"
            />
          </div>
        </div>

        {/* Alternating Zig-Zag Split Rows with Directional Scroll Reveal */}
        <div className="space-y-16 md:space-y-24">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;
            const num = String(idx + 1).padStart(2, "0");

            const imagePane = (
              <ScrollReveal
                direction={isReversed ? "right" : "left"}
                className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#14161c]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.heroImage || project.gallery[0]?.url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              </ScrollReveal>
            );

            const copyPane = (
              <ScrollReveal
                direction={isReversed ? "left" : "right"}
                delayMs={80}
                className={`lg:col-span-5 flex flex-col justify-center space-y-5 ${
                  isReversed ? "lg:order-1" : ""
                }`}
              >
                <div className="flex items-center gap-3 font-mono text-xs text-white/50">
                  <span className="text-[#3b82f6] font-semibold">{num}</span>
                  <span>/</span>
                  <span>{project.categoryName}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </div>

                <Link href={`/projects/${project.slug}`} className="group block">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#3b82f6] sm:text-3xl">
                    {project.title}
                  </h2>
                </Link>

                <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                  {project.briefDescription}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                  <div>
                    <p className="text-[11px] text-white/45">
                      PageSpeed (Mobile)
                    </p>
                    <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-emerald-400">
                      {beforeScore} → {afterScore}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/45">
                      {project.impactMetrics[0]?.label || "LCP Improvement"}
                    </p>
                    <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-white">
                      {project.impactMetrics[0]?.value ||
                        project.pagespeed.after.lcp}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-white/50">
                    {project.techStack.slice(0, 3).join(" · ")}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0b0c10] hover:bg-white/90"
                  >
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            );

            return (
              <article
                key={project.id}
                className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {imagePane}
                {copyPane}
              </article>
            );
          })}
        </div>
      </main>

      <footer className="mt-20 border-t border-white/10 py-8 text-center text-xs text-white/45">
        © 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com
      </footer>
    </div>
  );
}
