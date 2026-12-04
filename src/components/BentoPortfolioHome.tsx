"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { ScrollReveal } from "./ScrollReveal";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function BentoPortfolioHome({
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
    <div className="min-h-screen bg-[#0e0f12] text-[#f4f4f5]">
      {/* Clean Header */}
      <header className="sticky top-0 z-50 border-b border-[#232630] bg-[#0e0f12]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block rounded bg-[#181b22] px-2 py-0.5 text-[11px] font-medium text-[#9ca3af]">
              Bento Grid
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
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#232630] bg-[#16181e] px-3 py-1.5 text-xs font-medium text-white/85 hover:border-[#3f4454]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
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

      {/* No Hero — Straight to Compact Toolbar + Asymmetric Bento Mosaic */}
      <main className="mx-auto max-w-7xl px-5 py-7 md:px-8 space-y-7">
        <div className="flex flex-col gap-3 rounded-2xl border border-[#232630] bg-[#16181e] p-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#0077ff] text-white"
                  : "bg-[#0e0f12] text-[#9ca3af] hover:text-white"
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
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedCategory === cat.slug
                      ? "bg-[#0077ff] text-white"
                      : "bg-[#0e0f12] text-[#9ca3af] hover:text-white"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7280]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter bento tiles..."
              className="w-full rounded-xl border border-[#232630] bg-[#0e0f12] py-2 pl-8 pr-3 text-xs text-white placeholder:text-[#6b7280] focus:border-[#0077ff] focus:outline-none"
            />
          </div>
        </div>

        {/* Asymmetric 6-Column Bento Mosaic */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {filteredProjects.map((project, idx) => {
            const pattern = idx % 4;
            const spanClass =
              pattern === 0
                ? "md:col-span-4"
                : pattern === 1
                ? "md:col-span-2"
                : "md:col-span-3";
            const isWide = pattern === 0;
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;

            return (
              <ScrollReveal
                key={project.id}
                direction="scale"
                delayMs={(idx % 4) * 70}
                className={spanClass}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className={`group flex h-full overflow-hidden rounded-2xl border border-[#232630] bg-[#16181e] transition-all duration-300 hover:border-[#3b82f6]/60 ${
                    isWide ? "flex-col sm:flex-row" : "flex-col"
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-[#0b0c0f] ${
                      isWide
                        ? "sm:w-1/2 aspect-[16/10] sm:aspect-auto"
                        : "aspect-[16/10] w-full"
                    }`}
                  >
                    <img
                      src={project.heroImage || project.gallery[0]?.url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-5 ${
                      isWide ? "sm:w-1/2 sm:p-6" : ""
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[#60a5fa]">
                          {project.categoryName}
                        </span>
                        <span className="tabular-nums text-[#9ca3af]">
                          {project.year}
                        </span>
                      </div>
                      <h2 className="font-display text-lg font-bold leading-snug text-white group-hover:text-[#60a5fa] transition-colors">
                        {project.title}
                      </h2>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#9ca3af]">
                        {project.briefDescription}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#232630] pt-3 text-xs">
                      <span className="tabular-nums font-medium text-emerald-400">
                        PSI {beforeScore} → {afterScore}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-white/75 group-hover:text-white">
                        Open <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </main>

      <footer className="mt-12 border-t border-[#232630] py-7 text-center text-xs text-[#6b7280]">
        © 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com
      </footer>
    </div>
  );
}
