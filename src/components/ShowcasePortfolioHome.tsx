"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Plus,
  Search,
} from "lucide-react";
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

export function ShowcasePortfolioHome({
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
    <div className="min-h-screen bg-[#0c0d10] text-[#f5f5f7]">
      {/* Sleek Minimal Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0c0d10]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs text-white/40">
              / Portfolio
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
              className="hidden md:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/85 hover:bg-white/10"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </Link>

            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0c0d10] hover:bg-white/90"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content — Straight to Filter & Visual Showcase (No Hero) */}
      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8 space-y-8">
        {/* Clean Pill Filter + Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-white text-[#0c0d10]"
                  : "bg-[#15161c] text-white/65 hover:text-white"
              }`}
            >
              All ({initialProjects.length})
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
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-white text-[#0c0d10]"
                      : "bg-[#15161c] text-white/65 hover:text-white"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-full border border-white/10 bg-[#14151a] py-2 pl-9 pr-4 text-xs text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
            />
          </div>
        </div>

        {/* Visual-First 2-Column Showcase Cards */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#14151a] p-14 text-center space-y-3">
            <p className="text-base font-medium text-white">
              No projects match your selection
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearch("");
              }}
              className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-white/80 hover:text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const beforeScore = project.pagespeed?.before?.performance || 0;
              const afterScore = project.pagespeed?.after?.performance || 0;

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14151a] transition-colors hover:border-white/25"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#0a0b0e]">
                    <img
                      src={project.heroImage || project.gallery[0]?.url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-4 p-6">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-white/50">
                        {project.clientName} · {project.categoryName}
                      </p>
                      <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h2>
                      <p className="line-clamp-1 text-sm text-white/60">
                        {project.briefDescription}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-colors group-hover:bg-white group-hover:text-[#0c0d10]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      <span className="tabular-nums text-[11px] font-medium text-emerald-400">
                        PSI {beforeScore}→{afterScore}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="mt-12 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-7 text-xs text-white/45 sm:flex-row sm:items-center md:px-8">
          <span>© 2026 TechForbs · portfolio.techforbs.com</span>
          <div className="flex items-center gap-5">
            <Link href="/admin" className="hover:text-white">
              Admin CMS
            </Link>
            <a href={MAIN_SITE_URL} target="_blank" rel="noreferrer" className="hover:text-white">
              TechForbs.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
