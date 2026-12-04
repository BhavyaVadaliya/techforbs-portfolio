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
import { ScrollAnimatedMetric } from "./ScrollReveal";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function ChronicleProjectDetail({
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
    <div className="min-h-screen bg-[#f5f2eb] text-[#16302b]">
      {/* Parchment Nav */}
      <header className="no-print sticky top-0 z-50 border-b border-[#d9d4c7] bg-[#f5f2eb]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-serif-display italic text-lg text-[#9c702b]">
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
              className="hidden sm:inline-flex items-center gap-1 rounded-md bg-[#16302b] px-4 py-1.5 text-xs font-semibold text-[#f5f2eb]"
            >
              Inquire <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* TOP BOTANICAL PINE BAND */}
      <section className="bg-[#16302b] text-[#f5f2eb]">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs text-[#d2c6b0] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Chronicle Folio
            </Link>

            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-[#f5f2eb]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#c99a4b]" /> : <Share2 className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Share"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-[#f5f2eb]"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-[#c99a4b] px-3.5 py-1.5 text-xs font-semibold text-[#16302b]"
                >
                  Live Site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="max-w-4xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c99a4b]">
              {project.categoryName} · {project.timeline} ({project.year})
            </p>
            <h1 className="font-serif-display text-4xl leading-[1.08] text-[#f5f2eb] sm:text-6xl">
              {project.title}
            </h1>
            <p className="font-serif-display italic text-xl text-[#d7d2c6]">
              {project.briefDescription}
            </p>
          </div>
        </div>
      </section>

      {/* WARM PARCHMENT BODY */}
      <main className="mx-auto max-w-6xl px-5 py-12 md:px-8 space-y-14">
        {/* Outcome Ledger */}
        {project.impactMetrics.length > 0 && (
          <section className="grid grid-cols-2 gap-6 border-b border-[#d9d4c7] pb-8 lg:grid-cols-4">
            {project.impactMetrics.map((m, i) => (
              <div key={i}>
                <p className="text-xs text-[#586b66]">{m.label}</p>
                <p className="mt-1 font-serif-display text-3xl tabular-nums text-[#16302b]">
                  <ScrollAnimatedMetric value={m.value} />
                </p>
                {m.detail && (
                  <p className="mt-0.5 text-xs text-[#72827e]">{m.detail}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Problem & Solution */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#d9d4c7] bg-white p-6 sm:p-8 space-y-2.5">
            <p className="font-serif-display italic text-lg text-[#9c702b]">
              I. Problem Statement
            </p>
            <p className="text-sm leading-relaxed text-[#2f4540] sm:text-base">
              {project.problemStatement}
            </p>
          </div>
          <div className="rounded-xl border border-[#d9d4c7] bg-white p-6 sm:p-8 space-y-2.5">
            <p className="font-serif-display italic text-lg text-[#16302b]">
              II. Engineering Solution
            </p>
            <p className="text-sm leading-relaxed text-[#2f4540] sm:text-base">
              {project.solutionApproach}
            </p>
          </div>
        </section>

        {/* Gallery */}
        {currentImg && (
          <section className="space-y-4">
            <h2 className="font-serif-display text-2xl text-[#16302b]">
              Visual Plates
            </h2>
            <div className="overflow-hidden rounded-xl border border-[#d9d4c7] bg-white">
              <img
                src={currentImg.url}
                alt={currentImg.caption}
                onClick={() => setLightboxUrl(currentImg.url)}
                className="aspect-[16/9] w-full cursor-zoom-in object-contain bg-[#faf8f3]"
              />
              <div className="flex items-center justify-between border-t border-[#d9d4c7] px-5 py-3 text-xs text-[#586b66]">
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
                    className={`overflow-hidden rounded-lg border bg-white ${
                      i === activeImg
                        ? "border-[#16302b] ring-2 ring-[#16302b]/20"
                        : "border-[#d9d4c7] opacity-70 hover:opacity-100"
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

        {/* PageSpeed Before / After */}
        <section className="rounded-xl border border-[#d9d4c7] bg-white p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif-display text-2xl text-[#16302b]">
              PageSpeed Verification
            </h2>
            <span className="rounded-full bg-[#16302b] px-3 py-1 font-mono text-xs font-semibold text-[#c99a4b]">
              {project.pagespeed.before.performance} →{" "}
              {project.pagespeed.after.performance}/100
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.pagespeed.before.screenshotUrl && (
              <img
                src={project.pagespeed.before.screenshotUrl}
                alt="PageSpeed Before"
                className="w-full rounded-lg border border-[#d9d4c7] object-contain"
              />
            )}
            {project.pagespeed.after.screenshotUrl && (
              <img
                src={project.pagespeed.after.screenshotUrl}
                alt="PageSpeed After"
                className="w-full rounded-lg border border-[#d9d4c7] object-contain"
              />
            )}
          </div>
        </section>

        {/* Tech Audit Spreadsheet */}
        <section className="rounded-xl border border-[#d9d4c7] bg-white p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif-display text-2xl text-[#16302b]">
                Technical Audit Ledger
              </h2>
              <p className="text-xs text-[#586b66]">
                {project.techAudit.rows.length} checks ·{" "}
                {project.techAudit.auditorName}
              </p>
            </div>
            <div className="no-print flex gap-2">
              <a
                href={`/api/projects/${project.slug}/audit-export?format=xlsx`}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#16302b] px-3.5 py-2 text-xs font-semibold text-[#f5f2eb]"
              >
                <Download className="h-3.5 w-3.5" /> .XLSX
              </a>
              <a
                href={`/api/projects/${project.slug}/audit-export?format=csv`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#d9d4c7] px-3.5 py-2 text-xs font-medium text-[#16302b]"
              >
                .CSV
              </a>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#d9d4c7]">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#d9d4c7] bg-[#f5f2eb] text-[#586b66]">
                  <th className="px-3.5 py-2.5 font-medium">Area</th>
                  <th className="px-3.5 py-2.5 font-medium">Audit Item</th>
                  <th className="px-3.5 py-2.5 font-medium">Status</th>
                  <th className="px-3.5 py-2.5 font-medium">Before</th>
                  <th className="px-3.5 py-2.5 font-medium">After</th>
                  <th className="px-3.5 py-2.5 font-medium">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe6da]">
                {project.techAudit.rows.map((r, i) => (
                  <tr key={r.id || i} className="hover:bg-[#faf8f3]">
                    <td className="px-3.5 py-2.5 font-semibold text-[#16302b]">
                      {r.category}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#2f4540]">{r.auditItem}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-[#16302b]">
                      {r.status}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#586b66]">{r.beforeState}</td>
                    <td className="px-3.5 py-2.5 text-[#16302b]">{r.afterState}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-[#9c702b]">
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
                className="flex items-center justify-between rounded-xl border border-[#d9d4c7] bg-white p-5 hover:border-[#16302b]"
              >
                <div>
                  <p className="text-xs text-[#9c702b]">{rel.clientName}</p>
                  <p className="mt-0.5 font-serif-display text-xl text-[#16302b]">
                    {rel.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#586b66]" />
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
            className="absolute right-6 top-6 rounded-full bg-white/15 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Zoomed plate"
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
}
