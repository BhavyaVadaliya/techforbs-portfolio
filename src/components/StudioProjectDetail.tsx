"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";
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

type DossierTab = "overview" | "pagespeed" | "audit" | "gallery" | "all";

function CaseStudyProseStudio({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim());
  return (
    <div className="space-y-4 text-sm leading-relaxed text-[#a1a1aa] sm:text-[15px]">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 font-display text-base font-semibold text-[#fafafa]"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }
        if (trimmed.startsWith("- ")) {
          const items = trimmed
            .split("\n")
            .map((l) => l.replace(/^-\s+/, "").trim())
            .filter(Boolean);
          return (
            <ul key={idx} className="space-y-2">
              {items.map((item, j) => {
                const parts = item.split(/\*\*(.+?)\*\*/g);
                return (
                  <li key={j} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b82f6]" />
                    <span>
                      {parts.map((part, k) =>
                        k % 2 === 1 ? (
                          <strong key={k} className="font-semibold text-[#fafafa]">
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        }
        return <p key={idx}>{trimmed}</p>;
      })}
    </div>
  );
}

export function StudioProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");

  const tabs: { key: DossierTab; label: string }[] = [
    { key: "overview", label: "01 / OVERVIEW" },
    { key: "pagespeed", label: "02 / PAGESPEED" },
    { key: "audit", label: `03 / TECH AUDIT (${project.techAudit.rows.length})` },
    { key: "gallery", label: `04 / GALLERY (${project.gallery.length})` },
    { key: "all", label: "VIEW ALL" },
  ];

  const showOverview = activeTab === "overview" || activeTab === "all";
  const showPsi = activeTab === "pagespeed" || activeTab === "all";
  const showAudit = activeTab === "audit" || activeTab === "all";
  const showGallery = activeTab === "gallery" || activeTab === "all";

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      {/* Architectural Header */}
      <header className="no-print sticky top-0 z-50 border-b border-[#222227] bg-[#09090b]/95 backdrop-blur-md">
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
              / {project.slug}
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
              className="hidden sm:inline-flex items-center gap-1 rounded-md bg-[#2563eb] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
            >
              Contact
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[82rem] px-5 py-8 md:px-8 space-y-8">
        {/* Top Breadcrumb & Title Band */}
        <section className="overflow-hidden rounded-xl border border-[#222227] bg-[#0e0e11]">
          <div className="p-6 sm:p-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="no-print inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a1aa] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                INDEX / {project.categoryName?.toUpperCase()}
              </Link>
              <ProjectDetailActions liveUrl={project.liveUrl} />
            </div>

            <div className="max-w-3xl space-y-3">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#fafafa] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                {project.title}
              </h1>
              <p className="text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                {project.briefDescription}
              </p>
            </div>
          </div>

          {/* 4-Cell Hairline Metadata Grid */}
          <div className="grid grid-cols-2 gap-px border-t border-[#222227] bg-[#222227] sm:grid-cols-4">
            <div className="bg-[#09090b] p-4 sm:px-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                CLIENT
              </p>
              <p className="mt-1 text-sm font-medium text-[#fafafa]">
                {project.clientName}
              </p>
            </div>
            <div className="bg-[#09090b] p-4 sm:px-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                INDUSTRY
              </p>
              <p className="mt-1 text-sm font-medium text-[#fafafa]">
                {project.clientIndustry}
              </p>
            </div>
            <div className="bg-[#09090b] p-4 sm:px-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                DELIVERY
              </p>
              <p className="mt-1 text-sm font-medium text-[#fafafa]">
                {project.timeline} · {project.year}
              </p>
            </div>
            <div className="bg-[#09090b] p-4 sm:px-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                SEGMENT
              </p>
              <p className="mt-1 text-sm font-medium text-[#fafafa]">
                {project.engagementType}
              </p>
            </div>
          </div>

          {/* 4-Cell Hairline KPI Outcomes */}
          {project.impactMetrics.length > 0 && (
            <div className="grid grid-cols-2 gap-px border-t border-[#222227] bg-[#222227] lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div key={i} className="bg-[#111114] p-4 sm:px-6">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    {m.label}
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-400">
                    {m.value}
                  </p>
                  {m.detail && (
                    <p className="mt-0.5 text-[11px] text-[#71717a]">
                      {m.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Interactive Dossier Workspace Tabs */}
        <div className="no-print flex flex-wrap items-center gap-1.5 border-b border-[#222227] pb-4">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`rounded-md px-3.5 py-2 font-mono text-xs transition-colors ${
                activeTab === t.key
                  ? "bg-[#f4f4f5] font-semibold text-[#09090b]"
                  : "border border-[#222227] bg-[#111114] text-[#a1a1aa] hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Section 01: Overview, Problem Statement, Solution & Deliverables */}
        {showOverview && (
          <section className="space-y-6">
            <div className="grid gap-px overflow-hidden rounded-xl border border-[#222227] bg-[#222227] md:grid-cols-2">
              <div className="bg-[#0e0e11] p-6 sm:p-8 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                  01A / PROBLEM STATEMENT
                </p>
                <p className="text-sm leading-relaxed text-[#e4e4e7]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="bg-[#0e0e11] p-6 sm:p-8 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#3b82f6]">
                  01B / SOLUTION APPROACH
                </p>
                <p className="text-sm leading-relaxed text-[#e4e4e7]">
                  {project.solutionApproach}
                </p>
              </div>
            </div>

            <div className="grid gap-px overflow-hidden rounded-xl border border-[#222227] bg-[#222227] lg:grid-cols-12">
              <div className="lg:col-span-8 bg-[#0e0e11] p-6 sm:p-8 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                  EXECUTION CASE STUDY
                </p>
                <CaseStudyProseStudio content={project.caseStudyMarkdown} />
              </div>

              <div className="lg:col-span-4 bg-[#111114] p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                    DELIVERABLES
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#d4d4d8]">
                    {project.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#222227] pt-5 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                    STACK
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#27272a] bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#a1a1aa]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section 02: PageSpeed Before / After */}
        {showPsi && (
          <section className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
              02 / PAGESPEED INSIGHTS VERIFICATION (BEFORE &amp; AFTER)
            </p>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </section>
        )}

        {/* Section 03: Tech Audit Spreadsheet */}
        {showAudit && (
          <section className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
              03 / TECHNICAL AUDIT SPREADSHEET
            </p>
            <TechAuditViewer
              audit={project.techAudit}
              projectSlug={project.slug}
            />
          </section>
        )}

        {/* Section 04: Photo Gallery */}
        {showGallery && (
          <section className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
              04 / PHOTO GALLERY &amp; ARCHITECTURE
            </p>
            <PhotoGallery items={project.gallery} />
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="no-print border-t border-[#222227] pt-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
              RELATED IN {project.categoryName?.toUpperCase()}
            </p>
            <div className="grid gap-px overflow-hidden rounded-xl border border-[#222227] bg-[#222227] md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between bg-[#0e0e11] p-5 hover:bg-[#141418] transition-colors"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#3b82f6]">
                      {rel.clientName}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-[#fafafa]">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#71717a]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
