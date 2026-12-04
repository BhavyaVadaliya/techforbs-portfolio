"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function ChroniclePortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<number>(initialProjects[0]?.id || 0);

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
    <div className="min-h-screen bg-[#f5f2eb] text-[#16302b]">
      {/* Parchment Header */}
      <header className="sticky top-0 z-50 border-b border-[#d9d4c7] bg-[#f5f2eb]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-serif-display italic text-lg text-[#9c702b]">
              Chronicle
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
              className="hidden sm:inline-flex items-center gap-1 rounded-md border border-[#cfc9ba] bg-white/60 px-3 py-1.5 text-xs font-medium text-[#16302b] hover:border-[#16302b]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-[#16302b] px-4 py-1.5 text-xs font-semibold text-[#f5f2eb] hover:bg-[#1e4039]"
            >
              Inquire <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Filter Strip + Expandable Roman Folio */}
      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 space-y-6">
        <div className="flex flex-col gap-4 border-b border-[#d9d4c7] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`pb-1 transition-colors ${
                selectedCategory === "all"
                  ? "border-b-2 border-[#b8863b] font-semibold text-[#16302b]"
                  : "text-[#586b66] hover:text-[#16302b]"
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
                      ? "border-b-2 border-[#b8863b] font-semibold text-[#16302b]"
                      : "text-[#586b66] hover:text-[#16302b]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#586b66]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search folio..."
              className="w-full rounded-md border border-[#d9d4c7] bg-white/70 py-1.5 pl-8 pr-3 text-xs text-[#16302b] placeholder:text-[#586b66] focus:border-[#16302b] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Roman Numeral Accordion Folio */}
        <div className="divide-y divide-[#d9d4c7] border-b border-[#d9d4c7]">
          {filteredProjects.map((project, idx) => {
            const isOpen = openId === project.id;
            const numeral = ROMAN[idx] || String(idx + 1);
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;

            return (
              <article key={project.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? 0 : project.id)}
                  className="flex w-full items-center justify-between gap-4 text-left group"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="w-7 shrink-0 font-serif-display italic text-xl text-[#9c702b]">
                      {numeral}
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#586b66]">
                        {project.clientName} · {project.categoryName} ·{" "}
                        {project.year}
                      </p>
                      <h2 className="mt-1 font-serif-display text-2xl text-[#16302b] group-hover:text-[#9c702b] transition-colors sm:text-3xl">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden sm:inline-block rounded-full border border-[#cfc9ba] bg-white/70 px-3 py-1 font-mono text-[11px] font-semibold tabular-nums text-[#16302b]">
                      PSI {beforeScore} → {afterScore}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#cfc9ba] text-[#16302b] group-hover:border-[#16302b]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-6 grid gap-6 rounded-xl border border-[#d9d4c7] bg-white p-5 sm:p-7 md:grid-cols-12 md:items-center">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="md:col-span-6 block overflow-hidden rounded-lg border border-[#e5e0d5]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={project.heroImage || project.gallery[0]?.url}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </div>
                    </Link>

                    <div className="md:col-span-6 space-y-4">
                      <p className="text-sm leading-relaxed text-[#394d48]">
                        {project.briefDescription}
                      </p>

                      <div className="rounded-lg border border-[#ebe6da] bg-[#faf8f3] p-4 space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9c702b]">
                          Challenge Addressed
                        </p>
                        <p className="text-xs leading-relaxed text-[#394d48]">
                          {project.problemStatement}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="text-xs text-[#586b66]">
                          {project.techStack.slice(0, 3).join(" · ")}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#16302b] px-4 py-2 text-xs font-semibold text-[#f5f2eb] hover:bg-[#1e4039]"
                        >
                          Read Monograph <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-xs text-[#586b66] sm:flex-row sm:items-center md:px-8">
        <span>© 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com</span>
        <div className="flex items-center gap-5">
          <Link href="/admin" className="hover:text-[#16302b]">
            Admin CMS
          </Link>
          <a href={MAIN_SITE_URL} target="_blank" rel="noreferrer" className="hover:text-[#16302b]">
            TechForbs.com
          </a>
        </div>
      </footer>
    </div>
  );
}
