"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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

export function AtelierPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  // Smooth spring-lerped floating cursor preview state
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const [cursorRender, setCursorRender] = useState({ x: 0, y: 0, tilt: 0 });

  useEffect(() => {
    let raf = 0;
    const animate = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;
      currentPos.current.x += dx * 0.14;
      currentPos.current.y += dy * 0.14;
      const tilt = Math.max(-5, Math.min(5, dx * 0.04));
      setCursorRender({
        x: currentPos.current.x,
        y: currentPos.current.y,
        tilt,
      });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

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
    <div
      onMouseMove={(e) => {
        targetPos.current = { x: e.clientX, y: e.clientY };
      }}
      className="min-h-screen bg-[#080808] text-[#edeae4]"
    >
      {/* Minimal Atelier Top Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[86rem] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-serif-display italic text-base text-[#78756e]">
              Selected Index
            </span>
          </div>

          <div className="flex items-center gap-3">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#edeae4] hover:border-[#e14b32]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#e14b32] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#cc3e27]"
            >
              Inquire <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Direct Editorial Filter Strip & Oversized Typographic Index */}
      <main className="mx-auto max-w-[86rem] px-5 py-8 md:px-10">
        <div className="flex flex-col gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`transition-colors ${
                selectedCategory === "all"
                  ? "text-[#e14b32] font-semibold"
                  : "text-[#78756e] hover:text-[#edeae4]"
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
                  className={`transition-colors ${
                    selectedCategory === cat.slug
                      ? "text-[#e14b32] font-semibold"
                      : "text-[#78756e] hover:text-[#edeae4]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#78756e]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search archive..."
              className="w-full border-b border-white/15 bg-transparent py-1.5 pl-6 pr-2 text-xs text-[#edeae4] placeholder:text-[#78756e] focus:border-[#e14b32] focus:outline-none"
            />
          </div>
        </div>

        {/* Oversized Typographic Catalogue Rows */}
        <div className="divide-y divide-white/12">
          {filteredProjects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;

            return (
              <ScrollReveal key={project.id} direction="up" delayMs={idx * 45}>
                <Link
                  href={`/projects/${project.slug}`}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative flex flex-col gap-4 py-8 transition-colors hover:bg-white/[0.02] md:flex-row md:items-center md:justify-between md:py-10"
                >
                  <div className="flex items-baseline gap-5 md:gap-8">
                    <span className="font-mono text-xs tabular-nums text-[#78756e] group-hover:text-[#e14b32]">
                      ({num})
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#78756e]">
                        <span className="font-serif-display italic text-base text-[#edeae4]/85">
                          {project.clientName}
                        </span>
                        <span>—</span>
                        <span className="uppercase tracking-wider">
                          {project.categoryName}
                        </span>
                      </div>
                      <h2 className="font-syne text-2xl font-bold tracking-tight text-[#edeae4] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-white sm:text-4xl lg:text-[2.6rem]">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  {/* Mobile thumbnail fallback */}
                  <div className="md:hidden aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10">
                    <img
                      src={project.heroImage || project.gallery[0]?.url}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex shrink-0 items-center gap-6 md:pl-8">
                    <div className="text-left md:text-right">
                      <p className="font-serif-display italic text-lg tabular-nums text-[#edeae4]">
                        {beforeScore} → {afterScore}{" "}
                        <span className="text-xs not-italic text-[#e14b32]">
                          PSI
                        </span>
                      </p>
                      <p className="text-[11px] text-[#78756e]">
                        {project.techStack.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#edeae4] transition-all duration-300 group-hover:border-[#e14b32] group-hover:bg-[#e14b32] group-hover:text-white group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </main>

      {/* Floating Lerped Cursor-Follower Preview (Desktop Only) */}
      {hoveredProject && (
        <div
          className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[360px] overflow-hidden rounded-xl border border-white/20 bg-[#121212] shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
          style={{
            transform: `translate3d(${cursorRender.x + 26}px, ${
              cursorRender.y - 115
            }px, 0) rotate(${cursorRender.tilt}deg)`,
          }}
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#181818]">
            <img
              src={hoveredProject.heroImage || hoveredProject.gallery[0]?.url}
              alt={hoveredProject.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px]">
            <span className="font-serif-display italic text-sm text-[#edeae4]">
              {hoveredProject.clientName}
            </span>
            <span className="font-mono text-[#e14b32]">
              LCP {hoveredProject.pagespeed.after.lcp}
            </span>
          </div>
        </div>
      )}

      <footer className="mt-16 border-t border-white/10 py-8 text-center text-xs text-[#78756e]">
        © 2026 TechForbs Services Pvt. Ltd. · portfolio.techforbs.com
      </footer>
    </div>
  );
}
