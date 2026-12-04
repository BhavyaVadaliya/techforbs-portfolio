"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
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

export function VanguardPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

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

  const safeActive = Math.min(
    activeSlide,
    Math.max(0, filteredProjects.length - 1)
  );

  function goToSlide(idx: number) {
    const clamped = Math.max(
      0,
      Math.min(filteredProjects.length - 1, idx)
    );
    setActiveSlide(clamped);
    const el = trackRef.current?.children[clamped] as HTMLElement | undefined;
    el?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") goToSlide(safeActive + 1);
      if (e.key === "ArrowLeft") goToSlide(safeActive - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function handleWheel(e: React.WheelEvent<HTMLDivElement>) {
    if (!trackRef.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      trackRef.current.scrollLeft += e.deltaY;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#06070a] text-[#f2f0ec]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06070a]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[92rem] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#7c5cff]">
              // VANGUARD STAGE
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
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/85 hover:border-[#7c5cff]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#7c5cff] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#6a48f5]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Compact Filter Bar + Full-Viewport Horizontal Cinema Track */}
      <main className="flex flex-1 flex-col justify-between py-5">
        <div className="mx-auto flex w-full max-w-[92rem] flex-col gap-3 px-5 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setActiveSlide(0);
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#f2f0ec] text-[#06070a]"
                  : "bg-white/[0.06] text-[#8b909a] hover:text-white"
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
                    setActiveSlide(0);
                  }}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                    selectedCategory === cat.slug
                      ? "bg-[#f2f0ec] text-[#06070a]"
                      : "bg-white/[0.06] text-[#8b909a] hover:text-white"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8b909a]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveSlide(0);
              }}
              placeholder="Filter cinema..."
              className="w-full rounded-full border border-white/10 bg-[#101219] py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-[#8b909a] focus:border-[#7c5cff] focus:outline-none"
            />
          </div>
        </div>

        {/* Horizontal Exhibition Carousel */}
        {filteredProjects.length === 0 ? (
          <div className="mx-auto my-auto text-sm text-[#8b909a]">
            No projects match your filter.
          </div>
        ) : (
          <div
            ref={trackRef}
            onWheel={handleWheel}
            className="my-6 flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-[8vw] pb-4 scrollbar-none"
          >
            {filteredProjects.map((project, idx) => {
              const isActive = idx === safeActive;
              const beforeScore = project.pagespeed?.before?.performance || 0;
              const afterScore = project.pagespeed?.after?.performance || 0;

              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveSlide(idx)}
                  className={`w-[84vw] shrink-0 snap-center transition-all duration-500 sm:w-[66vw] lg:w-[54vw] ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-[0.94] opacity-50 hover:opacity-80"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0e1017]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-[#08090d]"
                    >
                      <img
                        src={project.heroImage || project.gallery[0]?.url}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#7c5cff]">
                          {String(idx + 1).padStart(2, "0")} ·{" "}
                          {project.categoryName} · {project.clientName}
                        </p>
                        <Link href={`/projects/${project.slug}`} className="block">
                          <h2 className="font-syne text-xl font-bold text-[#f2f0ec] hover:text-[#7c5cff] transition-colors sm:text-2xl">
                            {project.title}
                          </h2>
                        </Link>
                        <p className="line-clamp-1 max-w-xl text-xs text-[#8b909a] sm:text-sm">
                          {project.briefDescription}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-4">
                        <div className="text-right">
                          <p className="font-mono text-[10px] text-[#8b909a]">
                            PAGESPEED
                          </p>
                          <p className="font-mono text-sm font-bold tabular-nums text-emerald-400">
                            {beforeScore} → {afterScore}
                          </p>
                        </div>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f2f0ec] text-[#06070a] transition-colors hover:bg-[#7c5cff] hover:text-white"
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Scrubber & Controls */}
        <div className="mx-auto flex w-full max-w-[92rem] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#8b909a]">
            <span className="text-white font-semibold">
              {String(safeActive + 1).padStart(2, "0")}
            </span>
            <span>/</span>
            <span>{String(filteredProjects.length).padStart(2, "0")}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            {filteredProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Jump to ${p.title}`}
                onClick={() => goToSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === safeActive
                    ? "w-8 bg-[#7c5cff]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(safeActive - 1)}
              disabled={safeActive <= 0}
              aria-label="Previous project"
              className="rounded-full border border-white/15 p-2 text-white disabled:opacity-30 hover:border-[#7c5cff]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(safeActive + 1)}
              disabled={safeActive >= filteredProjects.length - 1}
              aria-label="Next project"
              className="rounded-full border border-white/15 p-2 text-white disabled:opacity-30 hover:border-[#7c5cff]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
