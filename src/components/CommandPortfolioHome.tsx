"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  FileSpreadsheet,
  Images,
  Plus,
  Search,
  X,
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

export function CommandPortfolioHome({
  initialProjects,
  categories,
  initialCategory = "all",
  layoutMode,
  onLayoutChange,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [peekProject, setPeekProject] = useState<Project | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape") {
        setPeekProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
    <div className="min-h-screen bg-[#0b0d12] text-[#f1f5f9]">
      {/* App Toolbar Header */}
      <header className="sticky top-0 z-40 border-b border-[#1e222d] bg-[#0b0d12]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[86rem] items-center justify-between gap-4 px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden md:inline-block rounded bg-[#161922] px-2 py-0.5 font-mono text-[11px] text-[#94a3b8]">
              Workspace
            </span>
          </div>

          {/* Centered Command Search */}
          <div className="relative hidden sm:block flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects, clients, or tech... (Press /)"
              className="w-full rounded-lg border border-[#1e222d] bg-[#12151e] py-1.5 pl-8 pr-8 text-xs text-white placeholder:text-[#64748b] focus:border-[#3b82f6] focus:outline-none"
            />
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-[#2a3040] px-1.5 py-0.5 font-mono text-[10px] text-[#64748b]">
              /
            </kbd>
          </div>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#1e222d] bg-[#12151e] px-3 py-1.5 text-xs font-medium text-white hover:border-[#334155]"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#2563eb] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* No Hero — Direct Workspace Categories & 3-Column Interactive Grid */}
      <main className="mx-auto max-w-[86rem] px-5 py-6 md:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e222d] pb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#2563eb] text-white"
                  : "bg-[#12151e] text-[#94a3b8] hover:text-white"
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
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === cat.slug
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#12151e] text-[#94a3b8] hover:text-white"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[#64748b]">
            {filteredProjects.length} active builds
          </span>
        </div>

        {/* 3-Column App Cards with Quick Peek */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const beforeScore = project.pagespeed?.before?.performance || 0;
            const afterScore = project.pagespeed?.after?.performance || 0;
            const gain = afterScore - beforeScore;

            return (
              <div
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#1e222d] bg-[#12151e] transition-colors hover:border-[#334155]"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="aspect-[16/10] w-full overflow-hidden border-b border-[#1e222d] bg-[#090b10]"
                >
                  <img
                    src={project.heroImage || project.gallery[0]?.url}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#60a5fa]">
                        {project.categoryName}
                      </span>
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono font-semibold tabular-nums text-emerald-400">
                        +{gain} PSI
                      </span>
                    </div>

                    <Link href={`/projects/${project.slug}`} className="block">
                      <h2 className="font-display text-base font-bold text-white group-hover:text-[#60a5fa] transition-colors">
                        {project.title}
                      </h2>
                    </Link>

                    <p className="line-clamp-2 text-xs leading-relaxed text-[#94a3b8]">
                      {project.briefDescription}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[#1e222d] pt-3">
                    <div className="flex items-center justify-between text-[11px] text-[#64748b]">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <Images className="h-3 w-3" /> {project.gallery.length}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileSpreadsheet className="h-3 w-3" />{" "}
                          {project.techAudit.rows.length}
                        </span>
                      </span>
                      <span>{project.clientName}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPeekProject(project)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#262b38] bg-[#0b0d12] py-1.5 text-xs font-medium text-[#cbd5e1] hover:border-[#3b82f6] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Quick Peek
                      </button>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2563eb] py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
                      >
                        Full Page <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Instant Quick-Peek Slide-Over Inspector */}
      {peekProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          onClick={() => setPeekProject(null)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col border-l border-[#1e222d] bg-[#0b0d12] text-[#f1f5f9]"
          >
            <div className="flex items-center justify-between border-b border-[#1e222d] px-6 py-4">
              <div>
                <p className="text-[11px] font-medium text-[#60a5fa]">
                  {peekProject.categoryName} · {peekProject.clientName}
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  {peekProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPeekProject(null)}
                className="rounded-lg border border-[#1e222d] p-1.5 text-[#94a3b8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
              <img
                src={peekProject.heroImage || peekProject.gallery[0]?.url}
                alt={peekProject.title}
                className="aspect-[16/10] w-full rounded-lg border border-[#1e222d] object-cover"
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#1e222d] bg-[#12151e] p-3">
                  <p className="text-[#64748b]">PageSpeed Before → After</p>
                  <p className="mt-1 font-mono text-lg font-bold text-emerald-400">
                    {peekProject.pagespeed.before.performance} →{" "}
                    {peekProject.pagespeed.after.performance}
                  </p>
                </div>
                <div className="rounded-lg border border-[#1e222d] bg-[#12151e] p-3">
                  <p className="text-[#64748b]">LCP Improvement</p>
                  <p className="mt-1 font-mono text-lg font-bold text-white">
                    {peekProject.pagespeed.before.lcp} →{" "}
                    {peekProject.pagespeed.after.lcp}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-semibold text-amber-400">Problem Statement</p>
                <p className="leading-relaxed text-[#cbd5e1]">
                  {peekProject.problemStatement}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="font-semibold text-[#60a5fa]">Solution</p>
                <p className="leading-relaxed text-[#cbd5e1]">
                  {peekProject.solutionApproach}
                </p>
              </div>
            </div>

            <div className="border-t border-[#1e222d] p-4">
              <Link
                href={`/projects/${peekProject.slug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] py-2.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Open Full Case Study, Gallery &amp; Audit
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
