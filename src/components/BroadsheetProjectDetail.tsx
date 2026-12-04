"use client";

import React from "react";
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

export function BroadsheetProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  return (
    <div className="min-h-screen bg-[#141311] text-[#e8e4dc]">
      {/* Masthead */}
      <header className="no-print sticky top-0 z-50 border-b border-[#2a2824] bg-[#141311]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[84rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border-l border-[#2a2824] pl-3 text-[11px] uppercase tracking-[0.14em] text-[#9c9589]">
              Spec · {project.clientName}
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
              className="hidden sm:inline-flex items-center gap-1 bg-[#d97757] px-3.5 py-1.5 text-xs font-semibold text-[#141311]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[84rem] px-5 py-8 md:px-8 space-y-12">
        {/* Title & 5-Cell Ruled Masthead */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs text-[#9c9589] hover:text-[#e8e4dc]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Spec Sheet
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#d97757]">
              {project.categoryName} · {project.engagementType}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#e8e4dc] sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#b8b1a6]">
              {project.briefDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 border-y border-[#2a2824] divide-y sm:divide-y-0 sm:divide-x divide-[#2a2824] sm:grid-cols-5 text-xs">
            <div className="py-3.5 sm:pr-4">
              <p className="text-[#9c9589]">CLIENT</p>
              <p className="mt-1 font-semibold text-[#e8e4dc]">
                {project.clientName}
              </p>
            </div>
            <div className="py-3.5 sm:px-4">
              <p className="text-[#9c9589]">INDUSTRY</p>
              <p className="mt-1 font-semibold text-[#e8e4dc]">
                {project.clientIndustry}
              </p>
            </div>
            <div className="py-3.5 sm:px-4">
              <p className="text-[#9c9589]">TIMELINE</p>
              <p className="mt-1 tabular-nums font-semibold text-[#e8e4dc]">
                {project.timeline} ({project.year})
              </p>
            </div>
            <div className="py-3.5 sm:px-4">
              <p className="text-[#9c9589]">PAGESPEED</p>
              <p className="mt-1 tabular-nums font-semibold text-[#7fa886]">
                {project.pagespeed.before.performance} →{" "}
                {project.pagespeed.after.performance}/100
              </p>
            </div>
            <div className="py-3.5 sm:pl-4">
              <p className="text-[#9c9589]">AUDIT ITEMS</p>
              <p className="mt-1 tabular-nums font-semibold text-[#d97757]">
                {project.techAudit.rows.length} documented
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 1: 3-Column Technical Specification (Problem | Solution | Deliverables & Outcomes) */}
        <section className="grid border-b border-[#2a2824] pb-12 lg:grid-cols-3 lg:divide-x lg:divide-[#2a2824] gap-8 lg:gap-0">
          <div className="lg:pr-8 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#d97757]">
              01 · Problem Statement
            </h2>
            <p className="text-sm leading-relaxed text-[#cfc9be]">
              {project.problemStatement}
            </p>
          </div>

          <div className="lg:px-8 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#d97757]">
              02 · Engineering Solution
            </h2>
            <p className="text-sm leading-relaxed text-[#cfc9be]">
              {project.solutionApproach}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="border border-[#2a2824] bg-[#1a1816] px-2 py-0.5 text-[11px] text-[#b8b1a6]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:pl-8 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#d97757]">
              03 · Outcomes &amp; Deliverables
            </h2>
            {project.impactMetrics.length > 0 && (
              <div className="grid grid-cols-2 gap-3 border-b border-[#2a2824] pb-4">
                {project.impactMetrics.map((m, i) => (
                  <div key={i}>
                    <p className="text-[11px] text-[#9c9589]">{m.label}</p>
                    <p className="tabular-nums text-lg font-bold text-[#7fa886]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <ul className="space-y-1.5 text-xs text-[#b8b1a6]">
              {project.deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d97757]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 2: 50/50 Visual Gallery & PageSpeed Side-by-Side */}
        <section className="grid border-b border-[#2a2824] pb-12 lg:grid-cols-2 lg:divide-x lg:divide-[#2a2824] gap-10 lg:gap-0">
          <div className="lg:pr-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#e8e4dc]">
              Photo Gallery
            </h2>
            <PhotoGallery items={project.gallery} />
          </div>

          <div className="lg:pl-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#e8e4dc]">
              PageSpeed Insights (Before / After)
            </h2>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </div>
        </section>

        {/* SECTION 3: Technical Audit Spreadsheet */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#e8e4dc]">
            Technical Audit Spreadsheet
          </h2>
          <TechAuditViewer
            audit={project.techAudit}
            projectSlug={project.slug}
          />
        </section>

        {related.length > 0 && (
          <section className="no-print border-t border-[#2a2824] pt-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9c9589]">
              More in {project.categoryName}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between border border-[#2a2824] bg-[#1a1816] p-4 hover:border-[#d97757]"
                >
                  <div>
                    <p className="text-xs text-[#d97757]">{rel.clientName}</p>
                    <p className="mt-0.5 font-display text-base font-semibold text-[#e8e4dc]">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9c9589]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
