"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Download } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PhotoGallery } from "./PhotoGallery";
import { ProjectDetailActions } from "./ProjectDetailActions";
import { ScrollAnimatedMetric, ScrollReveal } from "./ScrollReveal";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function MonolithProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const perfGain =
    (project.pagespeed?.after?.performance || 0) -
    (project.pagespeed?.before?.performance || 0);

  return (
    <div className="min-h-screen bg-[#eae6df] text-[#111111]">
      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b-[1.5px] border-[#111111] bg-[#eae6df]">
        <div className="mx-auto flex h-16 max-w-[86rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border border-[#111111] bg-[#c8f135] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
              {project.clientName}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="light"
            />
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 border-[1.5px] border-[#111111] bg-[#c8f135] px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-[#111111]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* BAND 1: Inverted Pitch-Black Telemetry Banner */}
      <section className="border-b-[1.5px] border-[#111111] bg-[#111111] text-[#eae6df]">
        <div className="mx-auto max-w-[86rem] px-5 py-10 md:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-[#c8f135] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Archive
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9 space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8f135]">
                {project.categoryName} // {project.timeline} ({project.year})
              </p>
              <h1 className="font-syne text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-base text-[#b8b4ac]">
                {project.briefDescription}
              </p>
            </div>

            <div className="lg:col-span-3 border-[1.5px] border-[#c8f135] bg-[#1a1a1a] p-5 text-right">
              <p className="font-mono text-[10px] uppercase text-[#b8b4ac]">
                PAGESPEED UPLIFT
              </p>
              <p className="mt-1 font-syne text-4xl font-extrabold tabular-nums text-[#c8f135]">
                +{perfGain} PTS
              </p>
              <p className="mt-1 font-mono text-xs text-white">
                {project.pagespeed.before.performance} →{" "}
                {project.pagespeed.after.performance}/100
              </p>
            </div>
          </div>

          {project.impactMetrics.length > 0 && (
            <div className="grid grid-cols-2 border-t border-white/15 pt-6 gap-6 lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div key={i}>
                  <p className="font-mono text-[11px] uppercase text-[#88857e]">
                    {m.label}
                  </p>
                  <p className="mt-1 font-syne text-2xl font-bold tabular-nums text-white">
                    <ScrollAnimatedMetric value={m.value} />
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BAND 2: Dual-Pane Brutalist Spec & Gallery on Sandstone */}
      <main className="mx-auto max-w-[86rem] px-5 py-10 md:px-8 space-y-14">
        <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="border-[1.5px] border-[#111111] bg-white p-6 space-y-2">
              <p className="font-mono text-xs font-bold uppercase text-[#111111] bg-[#c8f135] inline-block px-2 py-0.5">
                01 / Problem Statement
              </p>
              <p className="text-sm leading-relaxed text-[#222222] pt-1">
                {project.problemStatement}
              </p>
            </div>

            <div className="border-[1.5px] border-[#111111] bg-white p-6 space-y-2">
              <p className="font-mono text-xs font-bold uppercase text-white bg-[#111111] inline-block px-2 py-0.5">
                02 / Engineering Solution
              </p>
              <p className="text-sm leading-relaxed text-[#222222] pt-1">
                {project.solutionApproach}
              </p>
            </div>

            <div className="border-[1.5px] border-[#111111] bg-[#f4f1eb] p-6 space-y-3">
              <p className="font-mono text-xs font-bold uppercase">
                Deliverables &amp; Stack
              </p>
              <ul className="space-y-1.5 text-xs text-[#222222]">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="border border-[#111111] bg-white px-2 py-0.5 font-mono text-[11px] font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border-[1.5px] border-[#111111] bg-[#111111] p-5 text-white">
            <p className="mb-4 font-mono text-xs font-bold uppercase text-[#c8f135]">
              Visual Exhibition ({project.gallery.length} Plates)
            </p>
            <PhotoGallery items={project.gallery} />
          </div>
        </section>

        {/* BAND 3: PageSpeed Screenshots & Brutalist Audit Table */}
        <ScrollReveal direction="up" className="space-y-8">
          <div className="border-[1.5px] border-[#111111] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-4">
              <h2 className="font-syne text-2xl font-bold uppercase">
                PageSpeed Insights (Before / After)
              </h2>
              <span className="border border-[#111111] bg-[#c8f135] px-3 py-1 font-mono text-xs font-bold">
                LCP {project.pagespeed.before.lcp} →{" "}
                {project.pagespeed.after.lcp}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {project.pagespeed.before.screenshotUrl && (
                <div className="border-[1.5px] border-[#111111]">
                  <div className="border-b-[1.5px] border-[#111111] bg-[#f4f1eb] px-3 py-1.5 font-mono text-xs font-bold uppercase">
                    BEFORE ({project.pagespeed.before.performance}/100)
                  </div>
                  <img
                    src={project.pagespeed.before.screenshotUrl}
                    alt="PageSpeed Before"
                    className="w-full object-contain"
                  />
                </div>
              )}
              {project.pagespeed.after.screenshotUrl && (
                <div className="border-[1.5px] border-[#111111]">
                  <div className="border-b-[1.5px] border-[#111111] bg-[#c8f135] px-3 py-1.5 font-mono text-xs font-bold uppercase">
                    AFTER ({project.pagespeed.after.performance}/100)
                  </div>
                  <img
                    src={project.pagespeed.after.screenshotUrl}
                    alt="PageSpeed After"
                    className="w-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="border-[1.5px] border-[#111111] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-syne text-2xl font-bold uppercase">
                Technical Audit Spreadsheet
              </h2>
              <div className="no-print flex gap-2">
                <a
                  href={`/api/projects/${project.slug}/audit-export?format=xlsx`}
                  className="inline-flex items-center gap-1.5 border-[1.5px] border-[#111111] bg-[#c8f135] px-3.5 py-2 font-mono text-xs font-bold uppercase"
                >
                  <Download className="h-3.5 w-3.5" /> .XLSX
                </a>
                <a
                  href={`/api/projects/${project.slug}/audit-export?format=csv`}
                  className="inline-flex items-center gap-1.5 border-[1.5px] border-[#111111] bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase hover:bg-[#111111] hover:text-white"
                >
                  .CSV
                </a>
              </div>
            </div>

            <div className="overflow-x-auto border-[1.5px] border-[#111111]">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b-[1.5px] border-[#111111] bg-[#111111] font-mono uppercase text-[#c8f135]">
                    <th className="px-3.5 py-2.5">Area</th>
                    <th className="px-3.5 py-2.5">Audit Item</th>
                    <th className="px-3.5 py-2.5">Status</th>
                    <th className="px-3.5 py-2.5">Before</th>
                    <th className="px-3.5 py-2.5">After</th>
                    <th className="px-3.5 py-2.5">Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111111]">
                  {project.techAudit.rows.map((r, i) => (
                    <tr key={r.id || i} className="hover:bg-[#f4f1eb]">
                      <td className="px-3.5 py-2.5 font-mono font-bold">
                        {r.category}
                      </td>
                      <td className="px-3.5 py-2.5 font-medium">{r.auditItem}</td>
                      <td className="px-3.5 py-2.5 font-mono font-bold uppercase">
                        {r.status}
                      </td>
                      <td className="px-3.5 py-2.5 text-[#555555]">
                        {r.beforeState}
                      </td>
                      <td className="px-3.5 py-2.5">{r.afterState}</td>
                      <td className="px-3.5 py-2.5 font-mono font-bold">
                        {r.impact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {related.length > 0 && (
          <section className="no-print grid gap-4 md:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/projects/${rel.slug}`}
                className="flex items-center justify-between border-[1.5px] border-[#111111] bg-white p-5 hover:bg-[#111111] hover:text-[#c8f135] transition-colors"
              >
                <div>
                  <p className="font-mono text-xs uppercase opacity-75">
                    {rel.clientName}
                  </p>
                  <p className="mt-1 font-syne text-lg font-bold">{rel.title}</p>
                </div>
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
