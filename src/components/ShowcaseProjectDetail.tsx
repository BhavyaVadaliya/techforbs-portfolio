"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";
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

function CaseStudyProseShowcase({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim());
  return (
    <div className="space-y-4 text-sm leading-relaxed text-white/70 sm:text-base">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 font-display text-lg font-semibold text-white"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }
        if (trimmed.startsWith("- ")) {
          const items = trimmed
            .split("\n")
            .map((l) => l.replace(/^-\s+/, "").trim())
            .filter(Boolean);
          return (
            <ul key={idx} className="space-y-2">
              {items.map((item, j) => {
                const parts = item.split(/\*\*(.+?)\*\*/g);
                return (
                  <li key={j} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      {parts.map((part, k) =>
                        k % 2 === 1 ? (
                          <strong key={k} className="font-semibold text-white">
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        }
        return <p key={idx}>{trimmed}</p>;
      })}
    </div>
  );
}

export function ShowcaseProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  return (
    <div className="min-h-screen bg-[#0c0d10] text-[#f5f5f7]">
      {/* Sleek Top Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/[0.08] bg-[#0c0d10]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs text-white/40">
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
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0c0d10]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 space-y-14">
        {/* Compact Top Title + Actions */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-white/50">
              {project.categoryName} · {project.clientName} · {project.timeline}{" "}
              ({project.year})
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-white/65">
              {project.briefDescription}
            </p>
          </div>
        </section>

        {/* Visual-First Gallery Immediately at Top */}
        <section className="space-y-4">
          <PhotoGallery items={project.gallery} />
        </section>

        {/* Impact Metrics Row */}
        {project.impactMetrics.length > 0 && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.impactMetrics.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/[0.08] bg-[#14151a] p-5"
              >
                <p className="text-xs text-white/50">{m.label}</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                  {m.value}
                </p>
                {m.detail && (
                  <p className="mt-1 text-xs text-white/45">{m.detail}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Problem & Solution */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#14151a] p-6 sm:p-7 space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Problem Statement
            </h2>
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              {project.problemStatement}
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#14151a] p-6 sm:p-7 space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Solution &amp; Execution
            </h2>
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              {project.solutionApproach}
            </p>
          </div>
        </section>

        {/* Case Study + Stack/Deliverables */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-white/[0.08] bg-[#14151a] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Case Study
            </h2>
            <CaseStudyProseShowcase content={project.caseStudyMarkdown} />
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#14151a] p-6 space-y-3">
              <h3 className="text-sm font-semibold text-white">Deliverables</h3>
              <ul className="space-y-2 text-xs text-white/70">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#14151a] p-6 space-y-3">
              <h3 className="text-sm font-semibold text-white">Tech Stack</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PageSpeed Insights Before / After */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            PageSpeed Insights (Before / After)
          </h2>
          <PageSpeedShowcase pagespeed={project.pagespeed} />
        </section>

        {/* Tech Audit Spreadsheet */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Technical Audit Documentation
          </h2>
          <TechAuditViewer
            audit={project.techAudit}
            projectSlug={project.slug}
          />
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="no-print border-t border-white/[0.08] pt-10 space-y-5">
            <h2 className="font-display text-xl font-bold text-white">
              More Projects
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#14151a] p-5 hover:border-white/25"
                >
                  <div>
                    <p className="text-xs text-white/50">{rel.clientName}</p>
                    <p className="mt-1 font-display text-base font-semibold text-white">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/60" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
