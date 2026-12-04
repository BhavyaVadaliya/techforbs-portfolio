"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Download,
  Printer,
  Share2,
  X,
} from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { ScrollAnimatedMetric, ScrollReveal } from "./ScrollReveal";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function CanvasProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [activeImg, setActiveImg] = useState(0);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const gallery = project.gallery || [];
  const currentImg = gallery[activeImg] || gallery[0];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="font-editorial min-h-screen bg-[#f9f8f6] text-[#18181b]">
      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-[#e7e5e0] bg-[#f9f8f6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border-l border-[#dfddd6] pl-3 text-xs text-[#71717a]">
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
              className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-[#18181b] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 md:px-8 space-y-12">
        {/* Top Navigation & Title */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#52525b] hover:text-[#18181b]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Case Studies
            </Link>

            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e7e5e0] bg-white px-3 py-1.5 text-xs font-medium text-[#18181b]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Share"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e7e5e0] bg-white px-3 py-1.5 text-xs font-medium text-[#18181b]"
              >
                <Printer className="h-3.5 w-3.5" /> PDF
              </button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#18181b] px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  Live Site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
              {project.categoryName} · {project.timeline} ({project.year})
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#18181b] sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-[#52525b] sm:text-lg">
              {project.briefDescription}
            </p>
          </div>
        </section>

        {/* Gallery Stage */}
        {currentImg && (
          <section className="space-y-3">
            <div className="overflow-hidden rounded-2xl border border-[#e7e5e0] bg-white">
              <div className="aspect-[16/9] w-full bg-[#f1f5f9]">
                <img
                  src={currentImg.url}
                  alt={currentImg.caption}
                  onClick={() => setLightboxUrl(currentImg.url)}
                  className="h-full w-full cursor-zoom-in object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#e7e5e0] px-5 py-3 text-xs text-[#52525b]">
                <span>{currentImg.caption}</span>
                <span className="uppercase">{currentImg.device}</span>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="no-print grid grid-cols-3 gap-3 sm:grid-cols-6">
                {gallery.map((g, i) => (
                  <button
                    key={g.id || i}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`overflow-hidden rounded-xl border bg-white ${
                      i === activeImg
                        ? "border-[#18181b] ring-2 ring-[#18181b]/15"
                        : "border-[#e7e5e0] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={g.url}
                      alt={g.caption}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Impact Metrics */}
        {project.impactMetrics.length > 0 && (
          <ScrollReveal direction="up">
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[#e7e5e0] bg-white p-5"
                >
                  <p className="text-xs text-[#71717a]">{m.label}</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#18181b]">
                    <ScrollAnimatedMetric value={m.value} />
                  </p>
                  {m.detail && (
                    <p className="mt-0.5 text-xs text-[#71717a]">{m.detail}</p>
                  )}
                </div>
              ))}
            </section>
          </ScrollReveal>
        )}

        {/* Problem & Solution */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-7 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Problem Statement
            </h2>
            <p className="text-sm leading-relaxed text-[#27272a]">
              {project.problemStatement}
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6 sm:p-7 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
              Engineering Solution
            </h2>
            <p className="text-sm leading-relaxed text-[#27272a]">
              {project.solutionApproach}
            </p>
          </div>
        </section>

        {/* PageSpeed Before / After (Light Cards) */}
        <section className="rounded-2xl border border-[#e7e5e0] bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#18181b]">
              PageSpeed Insights (Before / After)
            </h2>
            <span className="rounded-full bg-emerald-50 px-3 py-1 tabular-nums text-xs font-semibold text-emerald-700">
              {project.pagespeed.deviceTested} · {project.pagespeed.before.performance} →{" "}
              {project.pagespeed.after.performance}/100
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.pagespeed.before.screenshotUrl && (
              <div className="overflow-hidden rounded-xl border border-[#e7e5e0]">
                <img
                  src={project.pagespeed.before.screenshotUrl}
                  alt="PageSpeed Before"
                  className="w-full object-contain"
                />
              </div>
            )}
            {project.pagespeed.after.screenshotUrl && (
              <div className="overflow-hidden rounded-xl border border-[#e7e5e0]">
                <img
                  src={project.pagespeed.after.screenshotUrl}
                  alt="PageSpeed After"
                  className="w-full object-contain"
                />
              </div>
            )}
          </div>
        </section>

        {/* Tech Audit Spreadsheet */}
        <section className="rounded-2xl border border-[#e7e5e0] bg-white p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-[#18181b]">
                Technical Audit Spreadsheet
              </h2>
              <p className="text-xs text-[#71717a]">
                {project.techAudit.rows.length} documented items ·{" "}
                {project.techAudit.auditorName}
              </p>
            </div>
            <div className="no-print flex gap-2">
              <a
                href={`/api/projects/${project.slug}/audit-export?format=xlsx`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#18181b] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" /> .XLSX
              </a>
              <a
                href={`/api/projects/${project.slug}/audit-export?format=csv`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e7e5e0] px-3.5 py-2 text-xs font-medium text-[#18181b]"
              >
                .CSV
              </a>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#e7e5e0]">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#e7e5e0] bg-[#f9f8f6] text-[#71717a]">
                  <th className="px-3.5 py-2.5 font-medium">Area</th>
                  <th className="px-3.5 py-2.5 font-medium">Audit Item</th>
                  <th className="px-3.5 py-2.5 font-medium">Status</th>
                  <th className="px-3.5 py-2.5 font-medium">Before</th>
                  <th className="px-3.5 py-2.5 font-medium">After</th>
                  <th className="px-3.5 py-2.5 font-medium">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e5e0]">
                {project.techAudit.rows.map((r, i) => (
                  <tr key={r.id || i} className="hover:bg-[#f9f8f6]">
                    <td className="px-3.5 py-2.5 font-medium text-[#18181b]">
                      {r.category}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#27272a]">{r.auditItem}</td>
                    <td className="px-3.5 py-2.5 font-medium text-emerald-700">
                      {r.status}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#71717a]">{r.beforeState}</td>
                    <td className="px-3.5 py-2.5 text-[#18181b]">{r.afterState}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-[#1d4ed8]">
                      {r.impact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {related.length > 0 && (
          <section className="no-print grid gap-4 sm:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/projects/${rel.slug}`}
                className="flex items-center justify-between rounded-2xl border border-[#e7e5e0] bg-white p-5 hover:border-[#18181b]"
              >
                <div>
                  <p className="text-xs text-[#71717a]">{rel.clientName}</p>
                  <p className="mt-1 font-display text-base font-bold text-[#18181b]">
                    {rel.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#71717a]" />
              </Link>
            ))}
          </section>
        )}
      </main>

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute right-6 top-6 rounded-lg bg-white/15 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Zoomed view"
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
