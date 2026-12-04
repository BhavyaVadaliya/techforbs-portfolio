"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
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

export function CanvasPortfolioHome({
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
    <div className="font-editorial min-h-screen bg-[#f9f8f6] text-[#18181b]">
      {/* Warm Ivory Header */}
      <header className="sticky top-0 z-50 border-b border-[#e7e5e0] bg-[#f9f8f6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border-l border-[#dfddd6] pl-3 text-xs font-medium text-[#71717a]">
              Case Studies
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="light"
            />
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#e7e5e0] bg-white px-3 py-1.5 text-xs font-medium text-[#18181b] hover:border-[#18181b]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#18181b] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#27272a]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Direct Category Pills + Lookbook Cards */}
      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#18181b] text-white"
                  : "border border-[#e7e5e0] bg-white text-[#52525b] hover:text-[#18181b]"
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
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    selectedCategory === cat.slug
                      ? "bg-[#18181b] text-white"
                      : "border border-[#e7e5e0] bg-white text-[#52525b] hover:text-[#18181b]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search work..."
              className="w-full rounded-full border border-[#e7e5e0] bg-white py-2 pl-9 pr-4 text-xs text-[#18181b] placeholder:text-[#71717a] focus:border-[#18181b] focus:outline-none"
            />
          </div>
        </div>

        {/* Lookbook 2-Column Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#e7e5e0] bg-white p-14 text-center text-sm text-[#71717a]">
            No projects match your current filter.
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project, idx) => {
              const beforeScore = project.pagespeed?.before?.performance || 0;
              const afterScore = project.pagespeed?.after?.performance || 0;

              return (
                <ScrollReveal
                  key={project.id}
                  direction="up"
                  delayMs={(idx % 2) * 80}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e7e5e0] bg-white transition-all duration-300 hover:border-[#a1a1aa] hover:shadow-[0_12px_32px_rgba(24,24,27,0.06)]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#e7e5e0] bg-[#f1f5f9]">
                      <img
                        src={project.heroImage || project.gallery[0]?.url}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-[#71717a]">
                          <span className="font-semibold text-[#18181b]">
                            {project.categoryName}
                          </span>
                          <span className="tabular-nums">
                            {project.clientName} · {project.year}
                          </span>
                        </div>

                        <h2 className="font-display text-xl font-bold tracking-tight text-[#18181b] group-hover:text-[#1d4ed8] transition-colors">
                          {project.title}
                        </h2>

                        <p className="line-clamp-2 text-sm leading-relaxed text-[#52525b]">
                          {project.briefDescription}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#f1f0eb] pt-4 text-xs">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 tabular-nums font-semibold text-emerald-700">
                          PageSpeed {beforeScore} → {afterScore}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#18181b] group-hover:text-[#1d4ed8]">
                          Read Case Study <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </main>

      <footer className="mt-14 border-t border-[#e7e5e0] py-8 text-center text-xs text-[#71717a]">
        © 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com
      </footer>
    </div>
  );
}
