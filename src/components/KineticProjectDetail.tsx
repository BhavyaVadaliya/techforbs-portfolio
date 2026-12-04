"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
import { ProjectDetailActions } from "./ProjectDetailActions";
import { ScrollProgressBar, ScrollReveal } from "./ScrollReveal";
import { TechAuditViewer } from "./TechAuditViewer";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function KineticProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#f4f4f5]">
      <ScrollProgressBar accentColor="#3b82f6" />

      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#0b0c10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs text-white/45">
              / {project.clientName}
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
              className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-[#2563eb] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 space-y-20">
        {/* Header Band */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#3b82f6]">
              {project.categoryName} · {project.timeline} ({project.year})
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-white/70">
              {project.briefDescription}
            </p>
          </div>
        </section>

        {/* BAND 1 — RESULTS & PAGESPEED UPFRONT */}
        <ScrollReveal direction="up" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.impactMetrics.map((m, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-[#14161c] p-5"
              >
                <p className="text-xs text-white/50">{m.label}</p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-400">
                  {m.value}
                </p>
                {m.detail && (
                  <p className="mt-1 text-xs text-white/45">{m.detail}</p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Verified PageSpeed Insights (Before / After)
            </h2>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </div>
        </ScrollReveal>

        {/* BAND 2 — STICKY LEFT NARRATIVE + SCROLLING VERTICAL GALLERY STACK */}
        <section className="grid gap-10 border-t border-white/10 pt-14 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-xl border border-white/10 bg-[#14161c] p-6 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                Problem Statement
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14161c] p-6 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#3b82f6]">
                Engineering Solution
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                {project.solutionApproach}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14161c] p-6 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                Deliverables &amp; Stack
              </p>
              <ul className="space-y-2 text-xs text-white/75">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Scroll-Reveal Gallery Stack */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-xl font-bold text-white">
              Visual Walkthrough ({project.gallery.length})
            </h2>
            {project.gallery.map((item, idx) => (
              <ScrollReveal
                key={item.id || idx}
                direction="scale"
                delayMs={idx * 60}
              >
                <button
                  type="button"
                  onClick={() => setLightboxUrl(item.url)}
                  className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-[#14161c] text-left transition-colors hover:border-white/30"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0a0b0e]">
                    <img
                      src={item.url}
                      alt={item.caption}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs">
                    <span className="text-white/85">{item.caption}</span>
                    <span className="font-mono uppercase text-[10px] text-white/45">
                      {item.device}
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* BAND 3 — TECH AUDIT SPREADSHEET */}
        <ScrollReveal
          direction="up"
          className="border-t border-white/10 pt-14 space-y-4"
        >
          <h2 className="font-display text-2xl font-bold text-white">
            Technical Audit Spreadsheet
          </h2>
          <TechAuditViewer
            audit={project.techAudit}
            projectSlug={project.slug}
          />
        </ScrollReveal>

        {related.length > 0 && (
          <section className="no-print border-t border-white/10 pt-10 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Next Case Studies
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#14161c] p-5 hover:border-white/30"
                >
                  <div>
                    <p className="text-xs text-white/50">{rel.clientName}</p>
                    <p className="mt-1 font-semibold text-white">{rel.title}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/50" />
                </Link>
              ))}
            </div>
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
            className="absolute right-6 top-6 rounded-lg border border-white/20 bg-white/10 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Expanded screenshot"
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
