"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
import { PhotoGallery } from "./PhotoGallery";
import { ProjectDetailActions } from "./ProjectDetailActions";
import {
  ScrollAnimatedBar,
  ScrollAnimatedMetric,
  ScrollProgressBar,
  ScrollReveal,
} from "./ScrollReveal";
import { TechAuditViewer } from "./TechAuditViewer";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function DeckProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  return (
    <div className="min-h-screen bg-[#0c0c0e] text-[#f4f4f5]">
      <ScrollProgressBar accentColor="#0077ff" />

      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#0c0c0e]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] text-white/45">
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
              className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-[#0077ff] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 space-y-10 pb-24">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Deck
          </Link>
          <ProjectDetailActions liveUrl={project.liveUrl} />
        </div>

        {/* Title & Scroll-Animated KPI Counters */}
        <section className="rounded-2xl border border-white/15 bg-[#141418] p-6 sm:p-9 space-y-7">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#3b82f6]">
              {project.categoryName} · {project.clientName} · {project.timeline}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-white/70">
              {project.briefDescription}
            </p>
          </div>

          {project.impactMetrics.length > 0 && (
            <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div key={i} className="space-y-1.5">
                  <p className="text-xs text-white/50">{m.label}</p>
                  <p className="font-mono text-2xl font-bold tabular-nums text-emerald-400">
                    <ScrollAnimatedMetric value={m.value} />
                  </p>
                  <ScrollAnimatedBar percent={92 - i * 8} color="#10b981" />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Stacked Section Deck Cards */}
        <ScrollReveal direction="scale">
          <section className="rounded-2xl border border-white/15 bg-[#141418] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs font-bold text-[#3b82f6]">
                DECK 01 · VISUAL GALLERY
              </span>
              <span className="font-mono text-xs text-white/45">
                {project.gallery.length} frames
              </span>
            </div>
            <PhotoGallery items={project.gallery} />
          </section>
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <section className="rounded-2xl border border-white/15 bg-[#141418] p-6 sm:p-8 space-y-6">
            <div className="border-b border-white/10 pb-3">
              <span className="font-mono text-xs font-bold text-[#3b82f6]">
                DECK 02 · PROBLEM &amp; SOLUTION
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#0c0c0e] p-5 space-y-2">
                <p className="font-mono text-xs text-amber-400">PROBLEM</p>
                <p className="text-sm leading-relaxed text-white/80">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0c0c0e] p-5 space-y-2">
                <p className="font-mono text-xs text-[#3b82f6]">SOLUTION</p>
                <p className="text-sm leading-relaxed text-white/80">
                  {project.solutionApproach}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 border-t border-white/10 pt-4 text-xs text-white/75">
              {project.deliverables.map((d, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  {d}
                </span>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <section className="rounded-2xl border border-white/15 bg-[#141418] p-6 sm:p-8 space-y-5">
            <div className="border-b border-white/10 pb-3">
              <span className="font-mono text-xs font-bold text-[#3b82f6]">
                DECK 03 · PAGESPEED INSIGHTS (BEFORE / AFTER)
              </span>
            </div>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </section>
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <section className="rounded-2xl border border-white/15 bg-[#141418] p-6 sm:p-8 space-y-5">
            <div className="border-b border-white/10 pb-3">
              <span className="font-mono text-xs font-bold text-[#3b82f6]">
                DECK 04 · TECHNICAL AUDIT SPREADSHEET
              </span>
            </div>
            <TechAuditViewer
              audit={project.techAudit}
              projectSlug={project.slug}
            />
          </section>
        </ScrollReveal>

        {related.length > 0 && (
          <section className="no-print grid gap-4 md:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/projects/${rel.slug}`}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#141418] p-5 hover:border-white/30"
              >
                <div>
                  <p className="text-xs text-white/50">{rel.clientName}</p>
                  <p className="mt-1 font-semibold text-white">{rel.title}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/50" />
              </Link>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
