"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import type { Project } from "@/lib/types";
import { Footer } from "./Footer";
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

function CaseStudyProseTechForbs({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim());
  return (
    <div className="space-y-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 font-display text-lg font-bold text-white"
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
            <ul key={idx} className="space-y-2.5">
              {items.map((item, j) => {
                const parts = item.split(/\*\*(.+?)\*\*/g);
                return (
                  <li key={j} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00e5ff]" />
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

export function TechForbsProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const beforeScore = project.pagespeed?.before?.performance || 0;
  const afterScore = project.pagespeed?.after?.performance || 0;

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      {/* TechForbs Website Header */}
      <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#101010]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[78rem] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo-white.png"
                alt="TechForbs"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block rounded-full border border-[#00a3ff]/35 bg-[#0077ff]/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#00e5ff]">
              portfolio.techforbs.com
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
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#00b4ff]/50 bg-gradient-to-r from-[#0077ff] to-[#0099ff] px-5 py-2 text-xs font-semibold text-white"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* TechForbs Inner Hero */}
      <section
        className="border-b border-white/10 py-12 md:py-16"
        style={{
          background:
            "radial-gradient(circle at 80% 30%, rgba(0,119,255,0.18) 0%, transparent 48%), radial-gradient(circle at 15% 75%, rgba(0,229,255,0.08) 0%, transparent 42%), #101010",
        }}
      >
        <div className="mx-auto max-w-[78rem] px-5 md:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 hover:border-[#00e5ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>
            <ProjectDetailActions liveUrl={project.liveUrl} />
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                {project.categoryName} · {project.engagementType}
              </p>
              <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
                {project.title}
              </h1>
              <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                {project.briefDescription}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                  Delivery Profile
                </span>
                <span className="rounded-full border border-[#a0eeb0]/30 bg-[#1e2620] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#a0eeb0]">
                  PSI {beforeScore} → {afterScore}
                </span>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-white/55">Client</dt>
                  <dd className="font-semibold text-white">{project.clientName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/55">Industry</dt>
                  <dd className="text-white/90 text-right">{project.clientIndustry}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/55">Timeline</dt>
                  <dd className="text-white/90">
                    {project.timeline} ({project.year})
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {project.impactMetrics.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.impactMetrics.map((m, i) => (
                <div
                  key={i}
                  className="rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] p-5"
                >
                  <p className="text-xs text-white/55">{m.label}</p>
                  <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-[#00e5ff]">
                    {m.value}
                  </p>
                  {m.detail && (
                    <p className="mt-1 text-xs text-white/60">{m.detail}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-[78rem] space-y-16 px-5 py-12 md:px-8">
        {/* Problem & Solution */}
        <section className="space-y-8">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-start md:gap-10">
            <div className="w-36 shrink-0 pt-1">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                CASE STUDY
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Problem statement &amp; engineering execution
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-tl-2xl rounded-br-2xl border border-amber-500/25 bg-[#13141f] p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                Problem Statement
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-tl-2xl rounded-br-2xl border border-[#00e5ff]/30 bg-[#13141f] p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                <Lightbulb className="h-4 w-4" />
                TechForbs Solution
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                {project.solutionApproach}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] p-6 sm:p-8">
              <CaseStudyProseTechForbs content={project.caseStudyMarkdown} />
            </div>

            <div className="lg:col-span-4 rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] p-6 space-y-3 self-start">
              <h3 className="font-display text-base font-bold text-white">
                Deliverables
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a0eeb0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="space-y-6">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-start md:gap-10">
            <div className="w-36 shrink-0 pt-1">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                GALLERY
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Visual showcase &amp; architecture
            </h2>
          </div>
          <PhotoGallery items={project.gallery} />
        </section>

        {/* PageSpeed Before / After */}
        <section className="space-y-6">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-start md:gap-10">
            <div className="w-36 shrink-0 pt-1">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                PAGESPEED
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Before &amp; After performance verification
            </h2>
          </div>
          <PageSpeedShowcase pagespeed={project.pagespeed} />
        </section>

        {/* Tech Audit Spreadsheet */}
        <section className="space-y-6">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-start md:gap-10">
            <div className="w-36 shrink-0 pt-1">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                AUDIT DOCS
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Technical audit spreadsheet
            </h2>
          </div>
          <TechAuditViewer
            audit={project.techAudit}
            projectSlug={project.slug}
          />
        </section>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="no-print border-t border-white/10 pt-10 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">
                More in {project.categoryName}
              </h2>
              <Link
                href="/"
                className="text-xs font-semibold text-[#00e5ff] hover:underline"
              >
                All projects →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="group flex flex-col sm:flex-row overflow-hidden rounded-tl-2xl rounded-br-2xl border border-white/10 bg-[#13141f] hover:border-[#00a3ff]/50"
                >
                  <div className="sm:w-44 aspect-[16/10] sm:aspect-auto shrink-0 bg-[#0e0e16]">
                    <img
                      src={rel.heroImage || rel.gallery[0]?.url}
                      alt={rel.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className="text-xs text-[#00e5ff]">{rel.clientName}</p>
                    <h3 className="font-display text-base font-bold text-white group-hover:text-[#00e5ff]">
                      {rel.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 pt-1 text-xs text-white/70">
                      Case study <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
