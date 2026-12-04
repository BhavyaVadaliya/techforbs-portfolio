"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
import { PhotoGallery } from "./PhotoGallery";
import { ProjectDetailActions } from "./ProjectDetailActions";
import {
  ScrollAnimatedMetric,
  ScrollParallaxFrame,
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

export function TimelineProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const spineRef = useRef<HTMLDivElement | null>(null);
  const [spineFillPct, setSpineFillPct] = useState(8);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = spineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrolledInto = vh * 0.5 - rect.top;
      const pct = (scrolledInto / Math.max(1, rect.height)) * 100;
      setSpineFillPct(Math.max(4, Math.min(100, pct)));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-[#f4f4f5]">
      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#0a0b0f]/90 backdrop-blur-md">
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

      <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 space-y-12">
        {/* Top Metadata Band */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Timeline
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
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
            <div className="grid gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-white/10 bg-[#13151c] p-4"
                >
                  <p className="text-xs text-white/50">{m.label}</p>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-400">
                    <ScrollAnimatedMetric value={m.value} />
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Scroll-Drawn Storyline Spine */}
        <div ref={spineRef} className="relative pl-8 sm:pl-12 space-y-14">
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-white/10" />
          <div
            className="absolute left-3 sm:left-4 top-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#0077ff] to-[#00e5ff] transition-[height] duration-75 ease-out"
            style={{ height: `${spineFillPct}%` }}
          />

          {/* Stage 01: Problem & Solution */}
          <div className="relative">
            <span className="absolute -left-[25px] sm:-left-[37px] top-1.5 flex h-3.5 w-3.5 rounded-full border-2 border-[#00e5ff] bg-[#0a0b0f]" />
            <ScrollReveal direction="right" className="space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                STAGE 01 · PROBLEM &amp; ARCHITECTURE
              </p>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#13151c] p-6 space-y-2">
                  <p className="text-xs font-semibold text-amber-400">
                    Problem Statement
                  </p>
                  <p className="text-sm leading-relaxed text-white/80">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#13151c] p-6 space-y-2">
                  <p className="text-xs font-semibold text-[#00e5ff]">
                    Engineering Solution
                  </p>
                  <p className="text-sm leading-relaxed text-white/80">
                    {project.solutionApproach}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 rounded-xl border border-white/10 bg-[#13151c] p-4 text-xs text-white/75">
                {project.deliverables.map((d, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    {d}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Stage 02: Parallax Gallery */}
          <div className="relative">
            <span className="absolute -left-[25px] sm:-left-[37px] top-1.5 flex h-3.5 w-3.5 rounded-full border-2 border-[#00e5ff] bg-[#0a0b0f]" />
            <ScrollReveal direction="right" className="space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                STAGE 02 · VISUAL GALLERY
              </p>
              {project.heroImage && (
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090a0d]">
                  <ScrollParallaxFrame intensity={20} className="h-full w-full">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </ScrollParallaxFrame>
                </div>
              )}
              <PhotoGallery items={project.gallery} />
            </ScrollReveal>
          </div>

          {/* Stage 03: PageSpeed Proof */}
          <div className="relative">
            <span className="absolute -left-[25px] sm:-left-[37px] top-1.5 flex h-3.5 w-3.5 rounded-full border-2 border-[#00e5ff] bg-[#0a0b0f]" />
            <ScrollReveal direction="right" className="space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                STAGE 03 · PAGESPEED INSIGHTS (BEFORE / AFTER)
              </p>
              <PageSpeedShowcase pagespeed={project.pagespeed} />
            </ScrollReveal>
          </div>

          {/* Stage 04: Tech Audit Vault */}
          <div className="relative">
            <span className="absolute -left-[25px] sm:-left-[37px] top-1.5 flex h-3.5 w-3.5 rounded-full border-2 border-[#00e5ff] bg-[#0a0b0f]" />
            <ScrollReveal direction="right" className="space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                STAGE 04 · TECHNICAL AUDIT SPREADSHEET
              </p>
              <TechAuditViewer
                audit={project.techAudit}
                projectSlug={project.slug}
              />
            </ScrollReveal>
          </div>
        </div>

        {related.length > 0 && (
          <section className="no-print border-t border-white/10 pt-8 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Related Deliveries
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#13151c] p-5 hover:border-white/30"
                >
                  <div>
                    <p className="text-xs text-[#00e5ff]">{rel.clientName}</p>
                    <p className="mt-1 font-semibold text-white">{rel.title}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/50" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
