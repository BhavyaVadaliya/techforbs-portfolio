"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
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

function CaseStudyProsePaper({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim());
  return (
    <div className="space-y-4 text-sm leading-relaxed text-[#3f403c] sm:text-base">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-3 font-display text-lg font-bold text-[#141413]"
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
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#141413]" />
                    <span>
                      {parts.map((part, k) =>
                        k % 2 === 1 ? (
                          <strong key={k} className="font-semibold text-[#141413]">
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

export function AtlasProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  return (
    <div className="min-h-screen bg-[#111214] text-[#ecece9]">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-50 border-b border-[#24262b] bg-[#111214]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[82rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-5 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block text-xs text-[#7a7d85]">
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
              className="hidden sm:inline-flex items-center gap-1 bg-[#f3f2ee] px-3.5 py-1.5 text-xs font-semibold text-[#111214]"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* BAND 1 (DARK SLATE): Title & Immediate Visual Gallery Stage */}
      <section className="mx-auto max-w-[82rem] px-5 py-10 md:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="no-print inline-flex items-center gap-1.5 text-xs text-[#8d919a] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Atlas Index
          </Link>
          <ProjectDetailActions liveUrl={project.liveUrl} />
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#8d919a]">
              {project.categoryName} · {project.clientName} · {project.year}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-4 text-sm leading-relaxed text-[#a8abb3]">
            {project.briefDescription}
          </div>
        </div>

        <PhotoGallery items={project.gallery} />
      </section>

      {/* BAND 2 (WARM MUSEUM PAPER #F3F2EE): Tactile Editorial Reading Band */}
      <section className="bg-[#f3f2ee] text-[#141413]">
        <div className="mx-auto max-w-[82rem] px-5 py-14 md:px-8 space-y-12">
          {/* KPI Strip */}
          {project.impactMetrics.length > 0 && (
            <div className="grid grid-cols-2 gap-6 border-b border-[#dcdad2] pb-8 lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div key={i}>
                  <p className="text-xs text-[#64635d]">{m.label}</p>
                  <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#141413]">
                    {m.value}
                  </p>
                  {m.detail && (
                    <p className="mt-0.5 text-xs text-[#64635d]">{m.detail}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Problem / Solution / Case Study */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="border-t-2 border-[#141413] pt-4 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                  Problem Statement
                </h2>
                <p className="text-sm leading-relaxed text-[#3f403c]">
                  {project.problemStatement}
                </p>
              </div>

              <div className="border-t border-[#dcdad2] pt-4 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                  Engineering Solution
                </h2>
                <p className="text-sm leading-relaxed text-[#3f403c]">
                  {project.solutionApproach}
                </p>
              </div>

              <div className="border-t border-[#dcdad2] pt-4 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                  Deliverables
                </h3>
                <ul className="space-y-1.5 text-xs text-[#3f403c]">
                  {project.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#141413]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-[#dcdad2] lg:pl-10 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#141413]">
                Project Monograph
              </h2>
              <CaseStudyProsePaper content={project.caseStudyMarkdown} />
              <div className="flex flex-wrap gap-2 pt-4">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="border border-[#cfcdc4] bg-[#eae8e1] px-2.5 py-1 text-xs font-medium text-[#141413]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3 (DARK TECHNICAL LAB): PageSpeed & Audit Spreadsheet */}
      <section className="mx-auto max-w-[82rem] px-5 py-14 md:px-8 space-y-14">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            PageSpeed Insights Verification (Before / After)
          </h2>
          <PageSpeedShowcase pagespeed={project.pagespeed} />
        </div>

        <div className="border-t border-[#24262b] pt-12 space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Technical Audit Spreadsheet
          </h2>
          <TechAuditViewer
            audit={project.techAudit}
            projectSlug={project.slug}
          />
        </div>

        {related.length > 0 && (
          <div className="no-print border-t border-[#24262b] pt-10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7a7d85]">
              Next in {project.categoryName}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between border border-[#24262b] bg-[#15161a] p-5 hover:border-white"
                >
                  <div>
                    <p className="text-xs text-[#7a7d85]">{rel.clientName}</p>
                    <p className="mt-1 font-display text-base font-semibold text-white">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#7a7d85]" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
