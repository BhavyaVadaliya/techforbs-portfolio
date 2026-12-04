"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";
import { PageSpeedShowcase } from "./PageSpeedShowcase";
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

export function AtelierProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [scrollPct, setScrollPct] = useState(0);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.round((window.scrollY / total) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ringR = 16;
  const ringCirc = 2 * Math.PI * ringR;

  return (
    <div className="min-h-screen bg-[#080808] text-[#edeae4]">
      {/* Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[86rem] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block font-serif-display italic text-base text-[#78756e]">
              {project.clientName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#e14b32] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Inquire <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[86rem] px-5 py-10 md:px-10 space-y-20">
        {/* Mixed Serif + Syne Exhibition Title */}
        <section className="space-y-6 border-b border-white/12 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs text-[#78756e] hover:text-[#edeae4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Index
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="space-y-4">
            <p className="font-serif-display italic text-2xl text-[#e14b32] sm:text-3xl">
              {project.clientName} — {project.categoryName}
            </p>
            <h1 className="font-syne text-4xl font-extrabold tracking-tight text-[#edeae4] sm:text-6xl lg:leading-[1.04]">
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#a8a49c] sm:text-lg">
              {project.briefDescription}
            </p>
          </div>
        </section>

        {/* Split Sticky Curtain: Left Sticky Progress + Problem/Solution, Right Exhibition Gallery Plates */}
        <section className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-7">
            {/* Circular Reading Progress */}
            <div className="no-print flex items-center gap-3.5 border-b border-white/10 pb-5">
              <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90">
                <circle
                  cx="20"
                  cy="20"
                  r={ringR}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="20"
                  cy="20"
                  r={ringR}
                  fill="none"
                  stroke="#e14b32"
                  strokeWidth="2.5"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringCirc * (1 - scrollPct / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <p className="font-mono text-xs font-semibold tabular-nums text-[#edeae4]">
                  {scrollPct}% EXPLORED
                </p>
                <p className="text-[11px] text-[#78756e]">
                  {project.timeline} · {project.year}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#e14b32]">
                The Friction
              </p>
              <p className="text-sm leading-relaxed text-[#c9c5bc]">
                {project.problemStatement}
              </p>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#edeae4]">
                The Craft
              </p>
              <p className="text-sm leading-relaxed text-[#c9c5bc]">
                {project.solutionApproach}
              </p>
            </div>

            {project.impactMetrics.length > 0 && (
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                {project.impactMetrics.map((m, i) => (
                  <div key={i}>
                    <p className="text-[11px] text-[#78756e]">{m.label}</p>
                    <p className="mt-0.5 font-serif-display italic text-2xl tabular-nums text-[#edeae4]">
                      <ScrollAnimatedMetric value={m.value} />
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-white/10 pt-5 space-y-2 text-xs text-[#a8a49c]">
              {project.deliverables.map((d, i) => (
                <p key={i} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e14b32]" />
                  <span>{d}</span>
                </p>
              ))}
            </div>
          </aside>

          {/* Right: Exhibition Gallery Plates */}
          <div className="lg:col-span-8 space-y-10">
            {project.gallery.map((item, idx) => (
              <ScrollReveal key={item.id || idx} direction="scale" delayMs={60}>
                <figure className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setLightboxUrl(item.url)}
                    className="block w-full overflow-hidden rounded-xl border border-white/12 bg-[#121212]"
                  >
                    <ScrollParallaxFrame intensity={16} className="aspect-[16/10] w-full">
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="h-full w-full object-cover"
                      />
                    </ScrollParallaxFrame>
                  </button>
                  <figcaption className="flex items-center justify-between text-xs text-[#78756e]">
                    <span>
                      Plate {String(idx + 1).padStart(2, "0")} — {item.caption}
                    </span>
                    <span className="uppercase">{item.device}</span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Bottom Lab Band: PageSpeed & Tech Audit */}
        <ScrollReveal direction="up" className="border-t border-white/12 pt-14 space-y-12">
          <div className="space-y-4">
            <h2 className="font-syne text-2xl font-bold text-[#edeae4] sm:text-3xl">
              PageSpeed Verification
            </h2>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </div>

          <div className="space-y-4">
            <h2 className="font-syne text-2xl font-bold text-[#edeae4] sm:text-3xl">
              Technical Audit Log
            </h2>
            <TechAuditViewer
              audit={project.techAudit}
              projectSlug={project.slug}
            />
          </div>
        </ScrollReveal>

        {related.length > 0 && (
          <section className="no-print border-t border-white/12 pt-10 space-y-4">
            <p className="font-serif-display italic text-xl text-[#edeae4]">
              Further Reading
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] p-5 hover:border-[#e14b32]"
                >
                  <div>
                    <p className="font-serif-display italic text-base text-[#e14b32]">
                      {rel.clientName}
                    </p>
                    <p className="mt-0.5 font-syne text-base font-bold text-[#edeae4]">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#78756e]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute right-6 top-6 rounded-full border border-white/20 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Exhibition plate"
            className="max-h-[86vh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
}
