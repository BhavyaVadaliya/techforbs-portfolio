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

export function MonolithPortfolioHome({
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

  const marqueeItems = initialProjects.map(
    (p) =>
      `${p.clientName.toUpperCase()}  PSI ${p.pagespeed.before.performance}→${p.pagespeed.after.performance}  //  LCP ${p.pagespeed.after.lcp}`
  );

  return (
    <div className="min-h-screen bg-[#eae6df] text-[#111111]">
      {/* Architectural Brutalist Header */}
      <header className="sticky top-0 z-50 border-b-[1.5px] border-[#111111] bg-[#eae6df]">
        <div className="mx-auto flex h-16 max-w-[86rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border border-[#111111] bg-[#c8f135] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]">
              Archive 2026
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
              className="hidden sm:inline-flex items-center gap-1 border-[1.5px] border-[#111111] bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#111111] hover:bg-[#111111] hover:text-[#eae6df] transition-colors"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-[1.5px] border-[#111111] bg-[#c8f135] px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-[#111111] hover:bg-[#111111] hover:text-[#c8f135] transition-colors"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Kinetic Telemetry Marquee */}
      <div className="overflow-hidden border-b-[1.5px] border-[#111111] bg-[#111111] py-2 text-[#c8f135]">
        <div className="flex w-max animate-tf-marquee gap-10 whitespace-nowrap font-mono text-[11px] font-bold tracking-wider">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>

      {/* No Hero — Brutalist Filter Matrix + Exhibition Grid */}
      <main className="mx-auto max-w-[86rem] px-5 py-8 md:px-8 space-y-8">
        <div className="flex flex-col gap-4 border-[1.5px] border-[#111111] bg-[#f4f1eb] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`border-[1.5px] border-[#111111] px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#111111] text-[#c8f135]"
                  : "bg-white text-[#111111] hover:bg-[#c8f135]"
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
                  className={`border-[1.5px] border-[#111111] px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition-colors ${
                    selectedCategory === cat.slug
                      ? "bg-[#111111] text-[#c8f135]"
                      : "bg-white text-[#111111] hover:bg-[#c8f135]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#111111]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SEARCH..."
              className="w-full border-[1.5px] border-[#111111] bg-white py-1.5 pl-8 pr-3 font-mono text-xs font-medium text-[#111111] placeholder:text-[#555555] focus:outline-none"
            />
          </div>
        </div>

        {/* Exhibition Blocks with Ink-Flip Hover */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;
            const gain = afterScore - beforeScore;

            return (
              <ScrollReveal
                key={project.id}
                direction="scale"
                delayMs={(idx % 2) * 70}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col border-[1.5px] border-[#111111] bg-white transition-colors duration-300 hover:bg-[#111111] hover:text-[#eae6df]"
                >
                  <div className="flex items-center justify-between border-b-[1.5px] border-[#111111] px-5 py-3 font-mono text-[11px] font-bold uppercase">
                    <span>
                      [{String(idx + 1).padStart(2, "0")}] {project.categoryName}
                    </span>
                    <span className="border border-[#111111] bg-[#c8f135] px-2 py-0.5 text-[#111111]">
                      +{gain} PSI
                    </span>
                  </div>

                  <div className="aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-[#111111] bg-[#1a1a1a]">
                    <img
                      src={project.heroImage || project.gallery[0]?.url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2">
                      <p className="font-mono text-[11px] uppercase opacity-70">
                        {project.clientName} · {project.year}
                      </p>
                      <h2 className="font-syne text-2xl font-bold leading-tight">
                        {project.title}
                      </h2>
                      <p className="line-clamp-2 text-sm opacity-80">
                        {project.briefDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-current/20 pt-4 font-mono text-xs font-bold uppercase">
                      <span>
                        LCP {project.pagespeed.before.lcp} →{" "}
                        {project.pagespeed.after.lcp}
                      </span>
                      <span className="inline-flex items-center gap-1 group-hover:text-[#c8f135]">
                        INSPECT <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </main>

      <footer className="mt-14 border-t-[1.5px] border-[#111111] py-7 text-center font-mono text-xs font-bold uppercase text-[#111111]">
        TECHFORBS SERVICES PVT. LTD. · PORTFOLIO.TECHFORBS.COM
      </footer>
    </div>
  );
}
