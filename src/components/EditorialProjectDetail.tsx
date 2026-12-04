"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  Search,
  Share2,
  X,
} from "lucide-react";
import type { Project } from "@/lib/types";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

interface Props {
  project: Project;
  related: Project[];
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
}

function CaseStudyProseLight({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim());
  return (
    <div className="space-y-4 text-sm leading-relaxed text-[#525866] sm:text-[15px]">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 text-base font-semibold tracking-tight text-[#111315]"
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
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" />
                    <span>
                      {parts.map((part, k) =>
                        k % 2 === 1 ? (
                          <strong key={k} className="font-semibold text-[#111315]">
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

function scoreTone(score: number): string {
  if (score >= 90) return "text-[#047857]";
  if (score >= 50) return "text-amber-700";
  return "text-red-700";
}

function scoreRingStroke(score: number): string {
  if (score >= 90) return "#047857";
  if (score >= 50) return "#b45309";
  return "#b91c1c";
}

function LightScoreBadge({ score, label }: { score: number; label: string }) {
  const r = 24;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const stroke = scoreRingStroke(score);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative h-14 w-14">
        <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90">
          <circle
            cx="30"
            cy="30"
            r={r}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="4"
          />
          <circle
            cx="30"
            cy="30"
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - pct)}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`tabular-nums text-sm font-semibold ${scoreTone(score)}`}
          >
            {score}
          </span>
        </div>
      </div>
      <span className="text-[11px] font-medium text-[#525866]">{label}</span>
    </div>
  );
}

export function EditorialProjectDetail({
  project,
  related,
  layoutMode,
  onLayoutChange,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [psiDevice, setPsiDevice] = useState<"Mobile" | "Desktop">(
    project.pagespeed?.deviceTested || "Mobile"
  );
  const [auditQuery, setAuditQuery] = useState("");
  const [auditStatus, setAuditStatus] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const galleryItems = project.gallery || [];
  const auditRows = project.techAudit?.rows || [];

  const filteredAuditRows = useMemo(() => {
    const q = auditQuery.trim().toLowerCase();
    return auditRows.filter((r) => {
      if (auditStatus !== "all" && r.status !== auditStatus) return false;
      if (q) {
        const hay =
          `${r.category} ${r.auditItem} ${r.beforeState} ${r.afterState} ${r.impact}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [auditRows, auditQuery, auditStatus]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? 0 : (i + 1) % Math.max(1, galleryItems.length)
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? 0
            : (i - 1 + Math.max(1, galleryItems.length)) %
              Math.max(1, galleryItems.length)
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, galleryItems.length]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore fallback
    }
  }

  const before = project.pagespeed.before;
  const after = project.pagespeed.after;

  const displayedBeforePerf =
    psiDevice === "Desktop" && project.pagespeed.desktopBeforeScore !== undefined
      ? project.pagespeed.desktopBeforeScore
      : before.performance;
  const displayedAfterPerf =
    psiDevice === "Desktop" && project.pagespeed.desktopAfterScore !== undefined
      ? project.pagespeed.desktopAfterScore
      : after.performance;

  const vitals = [
    {
      name: "First Contentful Paint (FCP)",
      before: psiDevice === "Desktop" ? "1.6s" : before.fcp,
      after: psiDevice === "Desktop" ? "0.5s" : after.fcp,
    },
    {
      name: "Largest Contentful Paint (LCP)",
      before: psiDevice === "Desktop" ? "2.9s" : before.lcp,
      after: psiDevice === "Desktop" ? "0.9s" : after.lcp,
    },
    {
      name: "Total Blocking / INP",
      before: psiDevice === "Desktop" ? "190ms" : before.inp,
      after: psiDevice === "Desktop" ? "32ms" : after.inp,
    },
    {
      name: "Cumulative Layout Shift (CLS)",
      before: before.cls,
      after: after.cls,
    },
    {
      name: "Time to First Byte (TTFB)",
      before: before.ttfb,
      after: after.ttfb,
    },
    {
      name: "Speed Index",
      before: psiDevice === "Desktop" ? "2.6s" : before.speedIndex,
      after: psiDevice === "Desktop" ? "0.9s" : after.speedIndex,
    },
  ];

  return (
    <div className="font-editorial min-h-screen bg-[#FFFFFF] text-[#111315]">
      {/* Minimal Single-Row Top Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/techforbs-logo.png"
                alt="TechForbs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block border-l border-[#E5E7EB] pl-3 text-xs font-medium text-[#525866]">
              portfolio.techforbs.com
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#525866]">
            <Link href="/" className="text-[#111315]">
              Work
            </Link>
            <a
              href={`${MAIN_SITE_URL}/#solutions-section`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              Capabilities
            </a>
            <a
              href={`${MAIN_SITE_URL}/#contact-section`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="light"
            />
          </div>
        </div>
      </header>

      {/* Top Breadcrumb & Header */}
      <section className="border-b border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-8 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#525866] hover:text-[#111315]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all projects
            </Link>

            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] hover:bg-[#F8F9FA]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#047857]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-[#525866]" />
                    Share
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] hover:bg-[#F8F9FA]"
              >
                <Printer className="h-3.5 w-3.5 text-[#525866]" />
                Print
              </button>
            </div>
          </div>

          <div className="mt-6 max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1D4ED8]">
              {project.categoryName} · {project.year}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-[#525866]">
              {project.briefDescription}
            </p>
          </div>

          {/* Quick Jump Links */}
          <nav
            aria-label="Project sections"
            className="no-print mt-8 flex flex-wrap items-center gap-6 border-t border-[#E5E7EB] pt-4 text-xs font-medium text-[#525866]"
          >
            <a href="#overview" className="hover:text-[#111315]">
              Overview
            </a>
            <a href="#pagespeed" className="hover:text-[#111315]">
              PageSpeed
            </a>
            <a href="#audit-docs" className="hover:text-[#111315]">
              Audit Docs
            </a>
            <a href="#gallery" className="hover:text-[#111315]">
              Gallery
            </a>
          </nav>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* LEFT COLUMN (Main Case Study & Documentation) */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview: Problem Statement & Solution */}
            <section id="overview" className="scroll-mt-24 space-y-6">
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-6 space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
                  Problem Statement
                </h2>
                <p className="text-sm leading-relaxed text-[#111315] sm:text-[15px]">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  Solution &amp; Execution
                </h2>
                <p className="text-sm leading-relaxed text-[#111315] sm:text-[15px]">
                  {project.solutionApproach}
                </p>
                {project.caseStudyMarkdown && (
                  <div className="border-t border-[#E5E7EB] pt-5 mt-5">
                    <CaseStudyProseLight content={project.caseStudyMarkdown} />
                  </div>
                )}
              </div>
            </section>

            {/* Before / After PageSpeed Insights */}
            <section
              id="pagespeed"
              className="scroll-mt-24 border-t border-[#E5E7EB] pt-10 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#111315]">
                    Before / After PageSpeed Insights
                  </h2>
                  <p className="mt-1 text-xs text-[#525866]">
                    URL: {project.pagespeed.testedUrl || "—"}
                    {project.pagespeed.auditDate
                      ? ` · Audited ${project.pagespeed.auditDate}`
                      : ""}
                  </p>
                </div>

                {/* Mobile vs Desktop Toggle */}
                <div className="no-print inline-flex rounded-md border border-[#E5E7EB] bg-[#F8F9FA] p-0.5 text-xs">
                  {(["Mobile", "Desktop"] as const).map((device) => (
                    <button
                      key={device}
                      type="button"
                      onClick={() => setPsiDevice(device)}
                      className={`rounded px-3 py-1 font-medium transition-colors ${
                        psiDevice === device
                          ? "bg-[#FFFFFF] text-[#111315] border border-[#E5E7EB]"
                          : "text-[#525866] hover:text-[#111315]"
                      }`}
                    >
                      {device}
                    </button>
                  ))}
                </div>
              </div>

              {/* Side-by-Side Scores */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-5">
                  <div className="mb-4 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111315]">
                      Before ({psiDevice})
                    </span>
                    <span className="tabular-nums text-[#525866]">
                      Baseline
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <LightScoreBadge
                      score={displayedBeforePerf}
                      label="Perf"
                    />
                    <LightScoreBadge
                      score={before.accessibility}
                      label="A11y"
                    />
                    <LightScoreBadge
                      score={before.bestPractices}
                      label="Best"
                    />
                    <LightScoreBadge score={before.seo} label="SEO" />
                  </div>
                </div>

                <div className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5">
                  <div className="mb-4 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111315]">
                      After ({psiDevice})
                    </span>
                    <span className="tabular-nums font-semibold text-[#047857]">
                      +{Math.max(0, displayedAfterPerf - displayedBeforePerf)} pts
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <LightScoreBadge
                      score={displayedAfterPerf}
                      label="Perf"
                    />
                    <LightScoreBadge
                      score={after.accessibility}
                      label="A11y"
                    />
                    <LightScoreBadge
                      score={after.bestPractices}
                      label="Best"
                    />
                    <LightScoreBadge score={after.seo} label="SEO" />
                  </div>
                </div>
              </div>

              {/* Metrics Table */}
              <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-xs font-medium text-[#525866]">
                      <th className="px-4 py-2.5">Metric ({psiDevice})</th>
                      <th className="px-4 py-2.5">Before</th>
                      <th className="px-4 py-2.5">After</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {vitals.map((v) => (
                      <tr key={v.name}>
                        <td className="px-4 py-2.5 text-[#111315]">{v.name}</td>
                        <td className="px-4 py-2.5 tabular-nums text-[#525866]">
                          {v.before}
                        </td>
                        <td className="px-4 py-2.5 tabular-nums font-semibold text-[#047857]">
                          {v.after}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Before / After Screenshot Previews */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8F9FA]">
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] px-3.5 py-2 text-xs">
                    <span className="font-medium text-[#111315]">
                      Before PageSpeed Screenshot
                    </span>
                    <span className="tabular-nums text-[#525866]">
                      {displayedBeforePerf}/100
                    </span>
                  </div>
                  {before.screenshotUrl ? (
                    <img
                      src={before.screenshotUrl}
                      alt="PageSpeed Insights Before Screenshot"
                      className="aspect-[16/10] w-full bg-[#121212] object-contain"
                    />
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center p-4 text-xs text-[#525866]">
                      Upload Before screenshot in Admin CMS
                    </div>
                  )}
                </div>

                <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8F9FA]">
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] px-3.5 py-2 text-xs">
                    <span className="font-medium text-[#111315]">
                      After PageSpeed Screenshot
                    </span>
                    <span className="tabular-nums font-semibold text-[#047857]">
                      {displayedAfterPerf}/100
                    </span>
                  </div>
                  {after.screenshotUrl ? (
                    <img
                      src={after.screenshotUrl}
                      alt="PageSpeed Insights After Screenshot"
                      className="aspect-[16/10] w-full bg-[#121212] object-contain"
                    />
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center p-4 text-xs text-[#525866]">
                      Upload After screenshot in Admin CMS
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Technical Documentation & Audit Vault */}
            <section
              id="audit-docs"
              className="scroll-mt-24 border-t border-[#E5E7EB] pt-10 space-y-5"
            >
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#111315]">
                  Technical Documentation &amp; Audit Vault
                </h2>
                <p className="mt-1 text-xs text-[#525866]">
                  Downloadable technical audit spreadsheet, engineering findings,
                  and deliverables.
                </p>
              </div>

              {/* Deliverable & Tech Audit Document Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                    <div>
                      <p className="text-sm font-semibold text-[#111315]">
                        Tech Audit Spreadsheet
                      </p>
                      <p className="text-xs text-[#525866]">
                        {project.techAudit.fileName ||
                          `${project.slug}-tech-audit.xlsx`}
                      </p>
                      <p className="mt-1 tabular-nums text-[11px] text-[#525866]">
                        {auditRows.length} checks ·{" "}
                        {project.techAudit.auditorName || "TechForbs Engineering"}
                      </p>
                    </div>
                  </div>
                  <div className="no-print flex flex-wrap gap-2">
                    <a
                      href={`/api/projects/${project.slug}/audit-export?format=xlsx`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E40AF]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download .XLSX
                    </a>
                    <a
                      href={`/api/projects/${project.slug}/audit-export?format=csv`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] hover:bg-[#F1F3F5]"
                    >
                      Export .CSV
                    </a>
                  </div>
                </div>

                <div className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111315]">
                    <FileText className="h-4 w-4 text-[#525866]" />
                    Shipped Deliverables
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#525866]">
                    {project.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Audit Preview Table */}
              {auditRows.length > 0 && (
                <div className="space-y-3">
                  <div className="no-print flex flex-wrap items-center gap-2.5">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#525866]" />
                      <input
                        type="text"
                        value={auditQuery}
                        onChange={(e) => setAuditQuery(e.target.value)}
                        placeholder="Filter audit spreadsheet rows..."
                        className="w-full rounded-md border border-[#E5E7EB] bg-[#F8F9FA] py-1.5 pl-8 pr-3 text-xs text-[#111315] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <select
                      value={auditStatus}
                      onChange={(e) => setAuditStatus(e.target.value)}
                      className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs text-[#111315]"
                    >
                      <option value="all">All Statuses</option>
                      <option value="Fixed">Fixed</option>
                      <option value="Improved">Improved</option>
                      <option value="Passed">Passed</option>
                      <option value="Monitoring">Monitoring</option>
                    </select>
                  </div>

                  <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF]">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-[#525866]">
                            <th className="px-3.5 py-2.5 font-medium">Area</th>
                            <th className="px-3.5 py-2.5 font-medium">
                              Audit Finding
                            </th>
                            <th className="px-3.5 py-2.5 font-medium">
                              Status
                            </th>
                            <th className="px-3.5 py-2.5 font-medium">
                              Before
                            </th>
                            <th className="px-3.5 py-2.5 font-medium">After</th>
                            <th className="px-3.5 py-2.5 font-medium">
                              Impact
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E7EB]">
                          {filteredAuditRows.map((r, idx) => (
                            <tr
                              key={r.id || idx}
                              className="align-top hover:bg-[#F8F9FA]"
                            >
                              <td className="px-3.5 py-2.5 font-medium text-[#111315] whitespace-nowrap">
                                {r.category}
                              </td>
                              <td className="px-3.5 py-2.5 text-[#111315] max-w-[190px]">
                                {r.auditItem}
                              </td>
                              <td className="px-3.5 py-2.5 whitespace-nowrap">
                                <span
                                  className={`font-medium ${
                                    r.status === "Monitoring"
                                      ? "text-amber-700"
                                      : "text-[#047857]"
                                  }`}
                                >
                                  {r.status}
                                </span>
                              </td>
                              <td className="px-3.5 py-2.5 text-[#525866] max-w-[180px]">
                                {r.beforeState}
                              </td>
                              <td className="px-3.5 py-2.5 text-[#111315] max-w-[180px]">
                                {r.afterState}
                              </td>
                              <td className="px-3.5 py-2.5 tabular-nums font-medium text-[#1D4ED8] whitespace-nowrap">
                                {r.impact}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Photo Gallery */}
            <section
              id="gallery"
              className="scroll-mt-24 border-t border-[#E5E7EB] pt-10 space-y-5"
            >
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#111315]">
                  Photo Gallery
                </h2>
                <p className="mt-1 text-xs text-[#525866]">
                  Click any screenshot to open the lightbox viewer.
                </p>
              </div>

              {galleryItems.length === 0 ? (
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-8 text-center text-xs text-[#525866]">
                  No screenshots uploaded yet.
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {galleryItems.map((item, idx) => (
                    <button
                      key={item.id || idx}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] text-left transition-colors hover:border-[#111315]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121212]">
                        <img
                          src={item.url}
                          alt={item.caption}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] px-3.5 py-2.5 text-xs">
                        <span className="truncate font-medium text-[#111315]">
                          {item.caption}
                        </span>
                        <span className="shrink-0 uppercase text-[10px] text-[#525866]">
                          {item.device}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT STICKY COLUMN */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-6 space-y-5">
              <div className="space-y-3 text-xs">
                <p className="font-semibold uppercase tracking-wider text-[#525866]">
                  Project Summary
                </p>
                <dl className="divide-y divide-[#E5E7EB]">
                  <div className="flex justify-between py-2.5 gap-3">
                    <dt className="text-[#525866]">Client</dt>
                    <dd className="font-medium text-[#111315] text-right">
                      {project.clientName}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5 gap-3">
                    <dt className="text-[#525866]">Project Type</dt>
                    <dd className="font-medium text-[#111315] text-right">
                      {project.categoryName}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5 gap-3">
                    <dt className="text-[#525866]">Segment</dt>
                    <dd className="font-medium text-[#111315] text-right">
                      {project.engagementType}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5 gap-3">
                    <dt className="text-[#525866]">Timeline</dt>
                    <dd className="tabular-nums font-medium text-[#111315] text-right">
                      {project.timeline} ({project.year})
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Stack Used */}
              <div className="border-t border-[#E5E7EB] pt-4 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
                  Stack Used
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#E5E7EB] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#111315]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Outcomes Summary */}
              {project.impactMetrics.length > 0 && (
                <div className="border-t border-[#E5E7EB] pt-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
                    Key Outcomes
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {project.impactMetrics.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-md border border-[#E5E7EB] bg-[#FFFFFF] p-3"
                      >
                        <p className="text-[11px] text-[#525866]">{m.label}</p>
                        <p className="mt-0.5 tabular-nums text-base font-bold text-[#111315]">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct CTA */}
              <div className="no-print border-t border-[#E5E7EB] pt-4 space-y-2.5">
                <a
                  href={`${MAIN_SITE_URL}/#contact-section`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors"
                >
                  Request a similar audit or build
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#111315] hover:bg-[#F1F3F5]"
                  >
                    Visit Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="no-print mt-14 border-t border-[#E5E7EB] pt-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#111315]">
                More in {project.categoryName}
              </h2>
              <Link
                href="/"
                className="text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                All projects
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4 hover:border-[#111315] transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#525866]">{rel.clientName}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#111315]">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#525866]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Simple Lightbox */}
      {lightboxIdx !== null && galleryItems[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 p-5 md:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-medium">
              {galleryItems[lightboxIdx].caption}{" "}
              <span className="ml-2 text-xs text-white/60">
                ({lightboxIdx + 1}/{galleryItems.length})
              </span>
            </p>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="rounded-md border border-white/20 bg-white/10 p-2 text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[lightboxIdx].url}
              alt={galleryItems[lightboxIdx].caption}
              className="max-h-[80vh] max-w-full rounded-md object-contain"
            />
            {galleryItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + galleryItems.length) %
                        galleryItems.length
                    )
                  }
                  className="absolute left-2 rounded-md border border-white/20 bg-black/70 p-2 text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % galleryItems.length)
                  }
                  className="absolute right-2 rounded-md border border-white/20 bg-black/70 p-2 text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          <p className="text-center text-xs text-white/50">
            Arrow keys to navigate · Esc to close
          </p>
        </div>
      )}
    </div>
  );
}
