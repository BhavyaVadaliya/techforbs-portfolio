"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FileSpreadsheet,
  Images,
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

export function StudioPortfolioHome({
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
  }, [initialProjects, selectedCategory, search]);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-50 border-b border-[#222227] bg-[#09090b]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[82rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#71717a]">
              / portfolio-index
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
              className="hidden sm:inline-flex items-center gap-1 rounded-md border border-[#222227] bg-[#111114] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] hover:border-[#3f3f46]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </Link>

            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-[#2563eb] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
            >
              Contact
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[82rem] px-5 py-6 md:px-8">
        {/* Compact Architectural Filter Toolbar (No Hero) */}
        <section className="flex flex-col gap-4 rounded-xl border border-[#222227] bg-[#0e0e11] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#f4f4f5] font-semibold text-[#09090b]"
                  : "border border-[#222227] bg-[#111114] text-[#a1a1aa] hover:text-white"
              }`}
            >
              ALL ({initialProjects.length})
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
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "bg-[#f4f4f5] font-semibold text-[#09090b]"
                      : "border border-[#222227] bg-[#111114] text-[#a1a1aa] hover:text-white"
                  }`}
                >
                  {cat.name.toUpperCase()} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by client, stack, or scope..."
              className="w-full rounded-lg border border-[#222227] bg-[#111114] py-2 pl-9 pr-3 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
        </section>

        {/* Architectural Project Ledger */}
        <section className="mt-6 space-y-3">
          <div className="flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
            <span>
              PROJECT DIRECTORY ({filteredProjects.length})
            </span>
            <span className="hidden md:inline">PAGESPEED · GALLERY · AUDIT</span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-[#222227] bg-[#0e0e11] p-12 text-center space-y-3">
              <p className="text-base font-semibold text-[#fafafa]">
                No matching projects
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearch("");
                }}
                className="rounded-md border border-[#27272a] bg-[#141418] px-4 py-1.5 text-xs font-medium text-[#fafafa]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#222227] overflow-hidden rounded-xl border border-[#222227] bg-[#0e0e11]">
              {filteredProjects.map((project, index) => {
                const beforeScore = project.pagespeed?.before?.performance || 0;
                const afterScore = project.pagespeed?.after?.performance || 0;
                const num = String(index + 1).padStart(2, "0");

                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    onClick={() => {}}
                    className="group grid gap-4 p-5 transition-colors hover:bg-[#141418] md:grid-cols-12 md:items-center md:gap-6 md:px-6 md:py-5"
                  >
                    {/* Index & Category */}
                    <div className="md:col-span-3 flex items-start gap-4">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#52525b] group-hover:text-[#3b82f6]">
                        {num}
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-medium text-[#3b82f6]">
                          {project.categoryName}
                        </p>
                        <p className="mt-0.5 text-xs text-[#a1a1aa]">
                          {project.clientName} · {project.year}
                        </p>
                      </div>
                    </div>

                    {/* Title, Description & Stack */}
                    <div className="md:col-span-5 space-y-1.5">
                      <h3 className="font-display text-base font-semibold text-[#fafafa] group-hover:text-white">
                        {project.title}
                      </h3>
                      <p className="line-clamp-1 text-xs text-[#a1a1aa]">
                        {project.briefDescription}
                      </p>
                      <p className="font-mono text-[11px] text-[#71717a]">
                        {project.techStack.slice(0, 4).join(" · ")}
                      </p>
                    </div>

                    {/* PageSpeed Bar */}
                    <div className="md:col-span-2 space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                        <span className="text-[#71717a]">{beforeScore}</span>
                        <span className="font-semibold text-emerald-400">
                          {afterScore}/100
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#222227]">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all"
                          style={{ width: `${afterScore}%` }}
                        />
                      </div>
                    </div>

                    {/* Docs & Action */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4 text-xs">
                      <div className="flex items-center gap-3 font-mono text-[11px] text-[#71717a]">
                        <span className="inline-flex items-center gap-1">
                          <Images className="h-3 w-3" />
                          {project.gallery.length}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileSpreadsheet className="h-3 w-3" />
                          {project.techAudit.rows.length}
                        </span>
                      </div>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#222227] bg-[#111114] text-[#a1a1aa] transition-colors group-hover:border-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Clean Studio Footer */}
      <footer className="mt-12 border-t border-[#222227] bg-[#09090b]">
        <div className="mx-auto flex max-w-[82rem] flex-col justify-between gap-4 px-5 py-7 text-xs text-[#71717a] sm:flex-row sm:items-center md:px-8">
          <p>
            © 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com
          </p>
          <div className="flex items-center gap-5">
            <Link href="/admin" className="hover:text-[#fafafa]">
              Admin CMS
            </Link>
            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#fafafa]"
            >
              TechForbs.com
            </a>
            <a href="mailto:info@techforbs.com" className="hover:text-[#fafafa]">
              info@techforbs.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
