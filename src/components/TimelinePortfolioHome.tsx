"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import {
  ScrollAnimatedBar,
  ScrollParallaxFrame,
  ScrollReveal,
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

export function TimelinePortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const spineRef = useRef<HTMLDivElement | null>(null);
  const [spineFillPct, setSpineFillPct] = useState(12);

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
    let rafId = 0;
    const updateSpine = () => {
      const el = spineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrolledInto = vh * 0.55 - rect.top;
      const pct = (scrolledInto / Math.max(1, rect.height)) * 100;
      setSpineFillPct(Math.max(5, Math.min(100, pct)));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateSpine);
    };
    updateSpine();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [filteredProjects.length]);

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-[#f4f4f5]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0b0f]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] text-white/45">
              / Timeline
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

      {/* No Hero — Direct Filter Bar + Scroll-Drawn Timeline Spine */}
      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 space-y-10">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#0077ff] text-white"
                  : "bg-[#13151c] text-white/65 hover:text-white"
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
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === cat.slug
                      ? "bg-[#0077ff] text-white"
                      : "bg-[#13151c] text-white/65 hover:text-white"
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
              placeholder="Filter timeline..."
              className="w-full rounded-lg border border-white/10 bg-[#13151c] py-2 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:border-[#0077ff] focus:outline-none"
            />
          </div>
        </div>

        {/* Scroll-Drawn Timeline Container */}
        <div ref={spineRef} className="relative pl-8 sm:pl-12 space-y-14">
          {/* Background track */}
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-white/10" />
          {/* Live scroll-drawn filled spine */}
          <div
            className="absolute left-3 sm:left-4 top-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#0077ff] to-[#00e5ff] transition-[height] duration-75 ease-out"
            style={{ height: `${spineFillPct}%` }}
          />

          {filteredProjects.map((project, idx) => {
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;

            return (
              <div key={project.id} className="relative">
                {/* Timeline Node Dot */}
                <span className="absolute -left-[25px] sm:-left-[37px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#00e5ff] bg-[#0a0b0f]" />

                <ScrollReveal direction="right" delayMs={40}>
                  <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#13151c] transition-colors hover:border-white/25">
                    <div className="grid md:grid-cols-12">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="md:col-span-6 block aspect-[16/10] bg-[#090a0d]"
                      >
                        <ScrollParallaxFrame
                          intensity={16}
                          className="h-full w-full"
                        >
                          <img
                            src={project.heroImage || project.gallery[0]?.url}
                            alt={project.title}
                            className="h-full w-full object-cover"
                          />
                        </ScrollParallaxFrame>
                      </Link>

                      <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-7 space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between font-mono text-[11px]">
                            <span className="text-[#00e5ff]">
                              {String(idx + 1).padStart(2, "0")} ·{" "}
                              {project.categoryName}
                            </span>
                            <span className="text-white/50">
                              {project.timeline} · {project.year}
                            </span>
                          </div>
                          <Link href={`/projects/${project.slug}`} className="block">
                            <h2 className="font-display text-xl font-bold text-white hover:text-[#00e5ff] transition-colors">
                              {project.title}
                            </h2>
                          </Link>
                          <p className="text-sm leading-relaxed text-white/65">
                            {project.briefDescription}
                          </p>
                        </div>

                        <div className="space-y-3 border-t border-white/10 pt-4">
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="text-white/55">
                                PageSpeed ({project.pagespeed.deviceTested})
                              </span>
                              <span className="font-mono font-semibold tabular-nums text-emerald-400">
                                {beforeScore} → {afterScore}/100
                              </span>
                            </div>
                            <ScrollAnimatedBar
                              percent={afterScore}
                              color="#10b981"
                            />
                          </div>

                          <div className="flex items-center justify-between pt-1 text-xs">
                            <span className="text-white/50">
                              {project.clientName}
                            </span>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#00e5ff]"
                            >
                              Explore Case Study{" "}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="mt-16 border-t border-white/10 py-7 text-center text-xs text-white/45">
        © 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com
      </footer>
    </div>
  );
}
