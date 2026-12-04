"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { Category, Project } from "@/lib/types";

interface Props {
  initialProjects: Project[];
  categories: Category[];
  initialCategory?: string;
}

export function PortfolioCatalog({
  initialProjects,
  categories,
  initialCategory = "all",
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"featured" | "speed-gain" | "newest">("featured");

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = initialProjects.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (q) {
        const haystack = [
          p.title,
          p.tagline,
          p.clientName,
          p.clientIndustry,
          p.briefDescription,
          p.categoryName || "",
          ...p.techStack,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sort === "speed-gain") {
      return [...list].sort((a, b) => {
        const gainA =
          (a.pagespeed?.after?.performance || 0) -
          (a.pagespeed?.before?.performance || 0);
        const gainB =
          (b.pagespeed?.after?.performance || 0) -
          (b.pagespeed?.before?.performance || 0);
        return gainB - gainA;
      });
    }
    if (sort === "newest") {
      return [...list].sort((a, b) => b.year.localeCompare(a.year) || b.id - a.id);
    }
    return [...list].sort(
      (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder
    );
  }, [initialProjects, selectedCategory, search, sort]);

  return (
    <>
      {/* Filter & Search Bar */}
      <section id="categories" className="border-b border-[#262626] bg-[#131313]">
        <div className="mx-auto max-w-6xl px-5 py-5 md:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#fafafa] text-[#101010]"
                  : "bg-[#1c1c1c] text-[#a1a1aa] hover:text-[#fafafa]"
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
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#fafafa] text-[#101010]"
                      : "bg-[#1c1c1c] text-[#a1a1aa] hover:text-[#fafafa]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects, clients, or technologies..."
                className="w-full rounded-lg border border-[#262626] bg-[#101010] py-2 pl-9 pr-3 text-sm text-[#fafafa] placeholder:text-[#71717a] focus:border-[#0077ff] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#71717a]">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "project" : "projects"}
              </span>
              <select
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value as "featured" | "speed-gain" | "newest")
                }
                aria-label="Sort projects"
                className="rounded-lg border border-[#262626] bg-[#101010] px-3 py-2 text-xs text-[#fafafa] focus:border-[#0077ff] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="speed-gain">Highest PageSpeed Gain</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 2-Column Project Grid */}
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-[#262626] bg-[#161616] p-12 text-center space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#fafafa]">
              No projects match your filter
            </h3>
            <p className="text-sm text-[#a1a1aa]">
              Try clearing your search query or selecting All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearch("");
              }}
              className="tf-btn-secondary mt-2 rounded-lg px-4 py-2 text-xs font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const beforeScore = project.pagespeed?.before?.performance || 0;
              const afterScore = project.pagespeed?.after?.performance || 0;
              const topMetric = project.impactMetrics[0];

              return (
                <article key={project.id} className="group flex flex-col">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block overflow-hidden rounded-xl border border-[#262626] bg-[#161616] transition-colors group-hover:border-[#3f3f46]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={project.heroImage || project.gallery[0]?.url}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>

                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#71717a]">
                      <span>
                        {project.categoryName} · {project.clientName}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-1.5 block"
                    >
                      <h2 className="font-display text-xl font-semibold text-[#fafafa] transition-colors group-hover:text-[#0077ff]">
                        {project.title}
                      </h2>
                    </Link>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#a1a1aa]">
                      {project.briefDescription}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#262626] pt-3 text-xs">
                      <span className="text-[#a1a1aa]">
                        PageSpeed{" "}
                        <span className="font-medium text-[#fafafa]">
                          {beforeScore} → {afterScore}
                        </span>
                        {topMetric && (
                          <span className="text-[#71717a]">
                            {" "}
                            · {topMetric.label}: {topMetric.value}
                          </span>
                        )}
                      </span>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-[#fafafa] group-hover:text-[#0077ff]"
                      >
                        Case study
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
