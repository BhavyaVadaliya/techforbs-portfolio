"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
import { ProjectDetailActions } from "./ProjectDetailActions";
import { ScrollReveal } from "./ScrollReveal";
import { TechAuditViewer } from "./TechAuditViewer";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

const CHAPTERS = [
  { id: "bento-overview", num: "01", label: "Bento Overview" },
  { id: "bento-audit", num: "02", label: "Tech Audit Vault" },
  { id: "bento-gallery", num: "03", label: "Horizontal Gallery" },
  { id: "bento-pagespeed", num: "04", label: "PageSpeed Proof" },
];

export function BentoProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [activeChapter, setActiveChapter] = useState("bento-overview");
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  function scrollTrack(dir: "left" | "right") {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.75;
    el.scrollBy({ left: dir === "right" ? step : -step, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#0e0f12] text-[#f4f4f5]">
      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-[#232630] bg-[#0e0f12]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block rounded bg-[#181b22] px-2 py-0.5 text-[11px] text-[#9ca3af]">
              {project.clientName}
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

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT STICKY SCROLL-SPY CHAPTER RAIL */}
          <aside className="no-print lg:col-span-3 lg:sticky lg:top-24 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ca3af] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Bento Grid
            </Link>

            <div className="rounded-2xl border border-[#232630] bg-[#16181e] p-4 space-y-1.5">
              <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                Chapters
              </p>
              {CHAPTERS.map((ch) => {
                const isActive = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[#0077ff] text-white"
                        : "text-[#9ca3af] hover:bg-[#0e0f12] hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-75">
                      {ch.num}
                    </span>
                    <span>{ch.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#232630] bg-[#16181e] p-4 space-y-3 text-xs">
              <p className="font-semibold text-white">Delivery Info</p>
              <div className="space-y-1.5 text-[#9ca3af]">
                <p>Client: {project.clientName}</p>
                <p>Category: {project.categoryName}</p>
                <p>Timeline: {project.timeline}</p>
                <p>Segment: {project.engagementType}</p>
              </div>
              <div className="pt-1">
                <ProjectDetailActions liveUrl={project.liveUrl} />
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN (Different Section Placement Order!) */}
          <div className="lg:col-span-9 space-y-14">
            {/* CHAPTER 01: BENTO OVERVIEW MOSAIC */}
            <section id="bento-overview" className="scroll-mt-24 space-y-4">
              <div className="grid gap-4 md:grid-cols-6">
                {/* Title Tile */}
                <ScrollReveal direction="scale" className="md:col-span-4">
                  <div className="h-full rounded-2xl border border-[#232630] bg-[#16181e] p-6 sm:p-7 space-y-3">
                    <span className="text-xs font-semibold text-[#60a5fa]">
                      {project.categoryName} · {project.year}
                    </span>
                    <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                      {project.title}
                    </h1>
                    <p className="text-sm leading-relaxed text-[#9ca3af]">
                      {project.briefDescription}
                    </p>
                  </div>
                </ScrollReveal>

                {/* Metrics Tile */}
                <ScrollReveal
                  direction="scale"
                  delayMs={60}
                  className="md:col-span-2"
                >
                  <div className="grid h-full grid-cols-2 gap-2.5 rounded-2xl border border-[#232630] bg-[#16181e] p-4">
                    {project.impactMetrics.slice(0, 4).map((m, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-[#232630] bg-[#0e0f12] p-3"
                      >
                        <p className="text-[10px] text-[#9ca3af] truncate">
                          {m.label}
                        </p>
                        <p className="mt-1 font-mono text-sm font-bold tabular-nums text-emerald-400">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>

                {/* Problem Statement Tile */}
                <ScrollReveal
                  direction="up"
                  delayMs={80}
                  className="md:col-span-3"
                >
                  <div className="h-full rounded-2xl border border-[#232630] bg-[#16181e] p-6 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      Problem Statement
                    </p>
                    <p className="text-sm leading-relaxed text-[#d1d5db]">
                      {project.problemStatement}
                    </p>
                  </div>
                </ScrollReveal>

                {/* Solution Tile */}
                <ScrollReveal
                  direction="up"
                  delayMs={120}
                  className="md:col-span-3"
                >
                  <div className="h-full rounded-2xl border border-[#232630] bg-[#16181e] p-6 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#60a5fa]">
                      Solution &amp; Architecture
                    </p>
                    <p className="text-sm leading-relaxed text-[#d1d5db]">
                      {project.solutionApproach}
                    </p>
                  </div>
                </ScrollReveal>

                {/* Deliverables & Stack Tile */}
                <ScrollReveal direction="up" className="md:col-span-6">
                  <div className="flex flex-col gap-5 rounded-2xl border border-[#232630] bg-[#16181e] p-6 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-white">
                        Shipped Deliverables
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#9ca3af]">
                        {project.deliverables.map((d, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5">
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 md:max-w-xs md:justify-end">
                      {project.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-[#232630] bg-[#0e0f12] px-2.5 py-1 text-[11px] text-[#d1d5db]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* CHAPTER 02: TECH AUDIT VAULT PLACED SECOND */}
            <ScrollReveal
              direction="up"
              className="scroll-mt-24 space-y-4"
            >
              <div id="bento-audit" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-bold text-white">
                  02 · Technical Audit Vault
                </h2>
                <TechAuditViewer
                  audit={project.techAudit}
                  projectSlug={project.slug}
                />
              </div>
            </ScrollReveal>

            {/* CHAPTER 03: HORIZONTAL SNAP-SCROLL PHOTO GALLERY */}
            <section id="bento-gallery" className="scroll-mt-24 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    03 · Visual Gallery ({project.gallery.length})
                  </h2>
                  <p className="text-xs text-[#9ca3af]">
                    Scroll horizontally or click any frame to expand.
                  </p>
                </div>
                <div className="no-print flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollTrack("left")}
                    aria-label="Scroll gallery left"
                    className="rounded-lg border border-[#232630] bg-[#16181e] p-2 text-white hover:border-[#3f4454]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTrack("right")}
                    aria-label="Scroll gallery right"
                    className="rounded-lg border border-[#232630] bg-[#16181e] p-2 text-white hover:border-[#3f4454]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={trackRef}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
              >
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => setLightboxUrl(item.url)}
                    className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#232630] bg-[#16181e] text-left sm:w-[68%] hover:border-[#0077ff]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#0b0c0f]">
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 text-xs">
                      <span className="truncate text-[#e5e7eb]">
                        {item.caption}
                      </span>
                      <span className="uppercase text-[10px] text-[#9ca3af]">
                        {item.device}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* CHAPTER 04: PAGESPEED VERIFICATION */}
            <ScrollReveal direction="up" className="scroll-mt-24">
              <div id="bento-pagespeed" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-bold text-white">
                  04 · PageSpeed Insights (Before / After)
                </h2>
                <PageSpeedShowcase pagespeed={project.pagespeed} />
              </div>
            </ScrollReveal>

            {/* Related */}
            {related.length > 0 && (
              <section className="no-print border-t border-[#232630] pt-8 space-y-4">
                <h3 className="font-display text-lg font-bold text-white">
                  More in {project.categoryName}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {related.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/projects/${rel.slug}`}
                      className="flex items-center justify-between rounded-2xl border border-[#232630] bg-[#16181e] p-4 hover:border-[#0077ff]"
                    >
                      <div>
                        <p className="text-xs text-[#60a5fa]">{rel.clientName}</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">
                          {rel.title}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#9ca3af]" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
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
