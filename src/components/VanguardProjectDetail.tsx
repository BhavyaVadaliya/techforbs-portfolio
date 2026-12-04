"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
import { PhotoGallery } from "./PhotoGallery";
import { ProjectDetailActions } from "./ProjectDetailActions";
import { ScrollAnimatedMetric, ScrollReveal } from "./ScrollReveal";
import { TechAuditViewer } from "./TechAuditViewer";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

export function VanguardProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  return (
    <div className="min-h-screen bg-[#06070a] text-[#f2f0ec]">
      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#06070a]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[92rem] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#7c5cff]">
              // {project.clientName}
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
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#7c5cff] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Locked 50/50 Dual-Screen Split */}
      <main className="mx-auto max-w-[92rem] lg:grid lg:grid-cols-12">
        {/* LEFT LOCKED PLACARD */}
        <aside className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 lg:sticky lg:top-16 lg:h-[calc(100vh-64px)] lg:overflow-y-auto p-6 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/"
                className="no-print inline-flex items-center gap-1.5 font-mono text-xs text-[#8b909a] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Cinema Index
              </Link>
              <span className="font-mono text-[11px] text-[#7c5cff]">
                {project.timeline} · {project.year}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#8b909a]">
                {project.categoryName}
              </p>
              <h1 className="font-syne text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h1>
              <p className="text-sm leading-relaxed text-[#a1a6b0]">
                {project.briefDescription}
              </p>
            </div>

            {/* KPI Grid */}
            {project.impactMetrics.length > 0 && (
              <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-5">
                {project.impactMetrics.map((m, i) => (
                  <div key={i}>
                    <p className="text-[11px] text-[#8b909a]">{m.label}</p>
                    <p className="mt-0.5 font-mono text-xl font-bold tabular-nums text-emerald-400">
                      <ScrollAnimatedMetric value={m.value} />
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Stack & Deliverables */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <ul className="space-y-1.5 pt-2 text-xs text-[#8b909a]">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7c5cff]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4">
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>
        </aside>

        {/* RIGHT SCROLLING CHAPTER TRACK */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-16">
          <ScrollReveal direction="up" className="space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7c5cff]">
              01 · Visual Showcase
            </p>
            <PhotoGallery items={project.gallery} />
          </ScrollReveal>

          <ScrollReveal direction="up" className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0e1017] p-6 space-y-2">
              <p className="font-mono text-[11px] uppercase text-amber-400">
                Problem Statement
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0e1017] p-6 space-y-2">
              <p className="font-mono text-[11px] uppercase text-[#7c5cff]">
                Engineering Solution
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                {project.solutionApproach}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" className="space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7c5cff]">
              02 · PageSpeed Insights (Before / After)
            </p>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </ScrollReveal>

          <ScrollReveal direction="up" className="space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7c5cff]">
              03 · Technical Audit Vault
            </p>
            <TechAuditViewer
              audit={project.techAudit}
              projectSlug={project.slug}
            />
          </ScrollReveal>

          {related.length > 0 && (
            <section className="no-print border-t border-white/10 pt-8 space-y-3">
              <p className="font-mono text-xs uppercase text-[#8b909a]">
                Next Screenings
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0e1017] p-4 hover:border-[#7c5cff]"
                  >
                    <div>
                      <p className="text-xs text-[#7c5cff]">{rel.clientName}</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {rel.title}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8b909a]" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
