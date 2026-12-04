"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
import { PhotoGallery } from "./PhotoGallery";
import { ProjectDetailActions } from "./ProjectDetailActions";
import { TechAuditViewer } from "./TechAuditViewer";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

type ViewTab = "all" | "story" | "gallery" | "pagespeed" | "audit";

export function CommandProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [tab, setTab] = useState<ViewTab>("all");

  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#f1f5f9]">
      {/* Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#1e222d] bg-[#0b0d12]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[86rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block rounded bg-[#161922] px-2 py-0.5 font-mono text-[11px] text-[#94a3b8]">
              {project.slug}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-[#2563eb] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[86rem] px-5 py-8 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT WORKSPACE */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/"
                  className="no-print inline-flex items-center gap-1.5 text-xs text-[#94a3b8] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Workspace
                </Link>
                <ProjectDetailActions liveUrl={project.liveUrl} />
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h1>
              <p className="text-sm leading-relaxed text-[#94a3b8] sm:text-base">
                {project.briefDescription}
              </p>

              {/* View Filter Pills */}
              <div className="no-print flex flex-wrap gap-1.5 border-b border-[#1e222d] pb-4">
                {(
                  [
                    { id: "all", label: "All Sections" },
                    { id: "story", label: "Problem & Solution" },
                    { id: "gallery", label: `Gallery (${project.gallery.length})` },
                    { id: "pagespeed", label: "PageSpeed Insights" },
                    { id: "audit", label: `Tech Audit (${project.techAudit.rows.length})` },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                      tab === item.id
                        ? "bg-[#2563eb] text-white"
                        : "bg-[#12151e] text-[#94a3b8] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {(tab === "all" || tab === "story") && (
              <section className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#1e222d] bg-[#12151e] p-5 space-y-2">
                  <p className="text-xs font-semibold text-amber-400">
                    Problem Statement
                  </p>
                  <p className="text-sm leading-relaxed text-[#cbd5e1]">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-xl border border-[#1e222d] bg-[#12151e] p-5 space-y-2">
                  <p className="text-xs font-semibold text-[#60a5fa]">
                    Engineering Solution
                  </p>
                  <p className="text-sm leading-relaxed text-[#cbd5e1]">
                    {project.solutionApproach}
                  </p>
                </div>
              </section>
            )}

            {(tab === "all" || tab === "gallery") && (
              <section className="space-y-3">
                <h2 className="font-display text-lg font-bold text-white">
                  Photo Gallery
                </h2>
                <PhotoGallery items={project.gallery} />
              </section>
            )}

            {(tab === "all" || tab === "pagespeed") && (
              <section className="space-y-3">
                <h2 className="font-display text-lg font-bold text-white">
                  PageSpeed Insights (Before / After)
                </h2>
                <PageSpeedShowcase pagespeed={project.pagespeed} />
              </section>
            )}

            {(tab === "all" || tab === "audit") && (
              <section className="space-y-3">
                <h2 className="font-display text-lg font-bold text-white">
                  Technical Audit Spreadsheet
                </h2>
                <TechAuditViewer
                  audit={project.techAudit}
                  projectSlug={project.slug}
                />
              </section>
            )}
          </div>

          {/* RIGHT PERSISTENT TELEMETRY SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
            <div className="rounded-xl border border-[#1e222d] bg-[#12151e] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#1e222d] pb-3">
                <span className="font-mono text-xs uppercase text-[#64748b]">
                  Telemetry Snapshot
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-bold text-emerald-400">
                  {project.pagespeed.before.performance} →{" "}
                  {project.pagespeed.after.performance}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg bg-[#0b0d12] p-3">
                  <p className="text-[#64748b]">LCP</p>
                  <p className="mt-1 font-mono font-bold text-white">
                    {project.pagespeed.before.lcp} →{" "}
                    <span className="text-emerald-400">
                      {project.pagespeed.after.lcp}
                    </span>
                  </p>
                </div>
                <div className="rounded-lg bg-[#0b0d12] p-3">
                  <p className="text-[#64748b]">CLS</p>
                  <p className="mt-1 font-mono font-bold text-white">
                    {project.pagespeed.before.cls} →{" "}
                    <span className="text-emerald-400">
                      {project.pagespeed.after.cls}
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#1e222d] pt-3 text-xs">
                <p className="font-semibold text-white">Deliverables</p>
                {project.deliverables.map((d, i) => (
                  <p key={i} className="flex items-start gap-2 text-[#94a3b8]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{d}</span>
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-[#1e222d] pt-3">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[#1e222d] bg-[#0b0d12] px-2 py-0.5 text-[11px] text-[#cbd5e1]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div className="no-print rounded-xl border border-[#1e222d] bg-[#12151e] p-5 space-y-2.5">
                <p className="font-mono text-[11px] uppercase text-[#64748b]">
                  Related
                </p>
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    className="flex items-center justify-between rounded-lg bg-[#0b0d12] p-3 text-xs hover:bg-[#161a24]"
                  >
                    <span className="font-medium text-white">{rel.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748b]" />
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
