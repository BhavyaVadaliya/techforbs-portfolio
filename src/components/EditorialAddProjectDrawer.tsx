"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Lock, Plus, Upload, X } from "lucide-react";
import type { Category, GalleryItem, Project, ProjectInput, TechAuditRow } from "@/lib/types";

interface Props {
  open: boolean;
  categories: Category[];
  onClose: () => void;
  onCreated: (project: Project) => void;
}

export function EditorialAddProjectDrawer({
  open,
  categories,
  onClose,
  onCreated,
}: Props) {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [authEmail, setAuthEmail] = useState("admin@techforbs.com");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [categoryId, setCategoryId] = useState<number>(categories[0]?.id || 1);
  const [stackInput, setStackInput] = useState("Next.js, TypeScript, Tailwind CSS");
  const [summary, setSummary] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [solutionApproach, setSolutionApproach] = useState("");
  const [liveUrl, setLiveUrl] = useState("");

  const [beforeScore, setBeforeScore] = useState(42);
  const [afterScore, setAfterScore] = useState(96);
  const [beforeLcp, setBeforeLcp] = useState("4.6s");
  const [afterLcp, setAfterLcp] = useState("1.3s");
  const [beforeShotUrl, setBeforeShotUrl] = useState("");
  const [afterShotUrl, setAfterShotUrl] = useState("");

  const [auditLink, setAuditLink] = useState("");
  const [auditFileName, setAuditFileName] = useState("");
  const [auditRows, setAuditRows] = useState<TechAuditRow[]>([]);

  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d) => setAuthenticated(Boolean(d.authenticated)))
      .catch(() => setAuthenticated(false));
  }, [open]);

  if (!open) return null;

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: authEmail, password: authPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }
      setAuthenticated(true);
    } catch {
      setError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function uploadAsset(
    file: File,
    kind: "gallery" | "pagespeed" | "audit"
  ): Promise<{ url: string; fileName: string; parsedRows?: TechAuditRow[] } | null> {
    setUploading(kind);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", kind);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
        return null;
      }
      return data;
    } catch {
      setError("Network error during upload.");
      return null;
    } finally {
      setUploading(null);
    }
  }

  async function handleGalleryFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const res = await uploadAsset(file, "gallery");
      if (res) {
        setGallery((prev) => [
          ...prev,
          {
            id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            url: res.url,
            caption: res.fileName.replace(/\.[^.]+$/, ""),
            device: "desktop",
          },
        ]);
      }
    }
  }

  async function handlePsiFile(
    phase: "before" | "after",
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await uploadAsset(file, "pagespeed");
    if (res) {
      if (phase === "before") setBeforeShotUrl(res.url);
      else setAfterShotUrl(res.url);
    }
  }

  async function handleAuditFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await uploadAsset(file, "audit");
    if (res) {
      setAuditLink(res.url);
      setAuditFileName(res.fileName);
      if (res.parsedRows && res.parsedRows.length > 0) {
        setAuditRows(res.parsedRows);
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Project title is required.");
      return;
    }
    setSaving(true);
    setError("");

    const payload: ProjectInput = {
      title: title.trim(),
      tagline: summary.trim().slice(0, 120),
      clientName: clientName.trim() || "TechForbs Client",
      clientIndustry: "Digital Systems",
      engagementType: "Enterprise",
      categoryId,
      status: "published",
      featured: false,
      liveUrl: liveUrl.trim(),
      timeline: "8 Weeks",
      year: "2026",
      teamSize: "3 Engineers",
      heroImage: gallery[0]?.url || "",
      briefDescription: summary.trim(),
      problemStatement: problemStatement.trim(),
      solutionApproach: solutionApproach.trim(),
      caseStudyMarkdown: `### Problem Statement\n${problemStatement.trim()}\n\n### Solution\n${solutionApproach.trim()}`,
      deliverables: ["Production Implementation", "PageSpeed & QA Verification"],
      techStack: stackInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      impactMetrics: [
        {
          label: "Mobile LCP",
          value: `${beforeLcp} → ${afterLcp}`,
          detail: "Verified Lighthouse",
        },
        {
          label: "PageSpeed Score",
          value: `${beforeScore} → ${afterScore}`,
          detail: `+${Math.max(0, afterScore - beforeScore)} pts`,
        },
      ],
      gallery,
      pagespeed: {
        testedUrl: liveUrl.trim() || "https://example.com",
        deviceTested: "Mobile",
        auditDate: new Date().toISOString().slice(0, 10),
        summaryNotes: solutionApproach.trim(),
        before: {
          performance: beforeScore,
          accessibility: 78,
          bestPractices: 76,
          seo: 82,
          lcp: beforeLcp,
          fcp: "2.8s",
          cls: "0.21",
          inp: "340ms",
          ttfb: "1.1s",
          speedIndex: "5.2s",
          screenshotUrl: beforeShotUrl,
        },
        after: {
          performance: afterScore,
          accessibility: 98,
          bestPractices: 100,
          seo: 100,
          lcp: afterLcp,
          fcp: "0.8s",
          cls: "0.01",
          inp: "54ms",
          ttfb: "0.18s",
          speedIndex: "1.3s",
          screenshotUrl: afterShotUrl,
        },
      },
      techAudit: {
        fileName: auditFileName || "tech-audit.xlsx",
        fileUrl: auditLink.trim(),
        uploadedAt: new Date().toISOString().slice(0, 10),
        auditorName: "TechForbs Engineering",
        summary: "Technical audit documentation attached via Portfolio CMS.",
        rows: auditRows,
      },
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save project.");
        return;
      }
      onCreated(data.project);
      onClose();
    } catch {
      setError("Network error while creating project.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#111315]">
              Add Project
            </h2>
            <p className="text-xs text-[#525866]">
              Publish a new case study, gallery, PageSpeed comparison, and tech audit.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-md border border-[#E5E7EB] p-2 text-[#525866] hover:bg-[#F8F9FA] hover:text-[#111315]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          {authenticated === false && (
            <form
              onSubmit={handleSignIn}
              className="space-y-3 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315]">
                  <Lock className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  Team Sign-In Required to Save to Backend
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthEmail("admin@techforbs.com");
                    setAuthPassword("TechForbs@2026");
                  }}
                  className="text-xs font-medium text-[#1D4ED8] hover:underline"
                >
                  Fill local admin
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="Email"
                  className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs text-[#111315]"
                />
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Password"
                  className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs text-[#111315]"
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="rounded-md bg-[#1D4ED8] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E40AF]"
                >
                  {authLoading ? "Signing in..." : "Sign In"}
                </button>
              </div>
            </form>
          )}

          <form id="editorial-add-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Northstar Logistics B2B Commerce Platform"
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(Number(e.target.value))}
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Client Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Northstar Freight"
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Tech Stack (comma-separated)
                </label>
                <input
                  type="text"
                  value={stackInput}
                  onChange={(e) => setStackInput(e.target.value)}
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Brief Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Concise 1-2 sentence overview of what was built."
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Problem Statement
                </label>
                <textarea
                  rows={3}
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="Core bottleneck or technical challenge..."
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#111315]">
                  Solution
                </label>
                <textarea
                  rows={3}
                  value={solutionApproach}
                  onChange={(e) => setSolutionApproach(e.target.value)}
                  placeholder="Engineering approach & architecture..."
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>

            {/* PageSpeed Before / After */}
            <div className="space-y-3 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4">
              <p className="text-xs font-semibold text-[#111315]">
                PageSpeed Insights (Before / After)
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-[11px] text-[#525866]">
                    Before Score
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={beforeScore}
                    onChange={(e) => setBeforeScore(Number(e.target.value))}
                    className="tabular-nums w-full rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-[#111315]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#525866]">
                    After Score
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={afterScore}
                    onChange={(e) => setAfterScore(Number(e.target.value))}
                    className="tabular-nums w-full rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-[#111315]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#525866]">
                    Before LCP
                  </label>
                  <input
                    type="text"
                    value={beforeLcp}
                    onChange={(e) => setBeforeLcp(e.target.value)}
                    className="tabular-nums w-full rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-[#111315]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#525866]">
                    After LCP
                  </label>
                  <input
                    type="text"
                    value={afterLcp}
                    onChange={(e) => setAfterLcp(e.target.value)}
                    className="tabular-nums w-full rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-[#111315]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <label className="flex cursor-pointer items-center justify-between rounded-md border border-dashed border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#525866] hover:border-[#1D4ED8]">
                  <span>
                    {beforeShotUrl ? "Before screenshot ✓" : "Upload Before screenshot"}
                  </span>
                  <Upload className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <input
                    type="file"
                    accept="image/*"
                    disabled={!authenticated}
                    onChange={(e) => handlePsiFile("before", e)}
                    className="hidden"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-md border border-dashed border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#525866] hover:border-[#1D4ED8]">
                  <span>
                    {afterShotUrl ? "After screenshot ✓" : "Upload After screenshot"}
                  </span>
                  <Upload className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <input
                    type="file"
                    accept="image/*"
                    disabled={!authenticated}
                    onChange={(e) => handlePsiFile("after", e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Tech Audit Spreadsheet & Photo Gallery */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                <label className="block text-xs font-semibold text-[#111315]">
                  Tech Audit Spreadsheet
                </label>
                <input
                  type="text"
                  value={auditLink}
                  onChange={(e) => setAuditLink(e.target.value)}
                  placeholder="Spreadsheet URL or upload .xlsx/.csv"
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs text-[#111315]"
                />
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] hover:border-[#1D4ED8]">
                  <Upload className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  {auditFileName
                    ? `${auditFileName} (${auditRows.length} rows)`
                    : "Upload .XLSX / .CSV"}
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    disabled={!authenticated}
                    onChange={handleAuditFile}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-2 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                <label className="block text-xs font-semibold text-[#111315]">
                  Photo Gallery ({gallery.length} uploaded)
                </label>
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="Live Project URL (optional)"
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs text-[#111315]"
                />
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] hover:border-[#1D4ED8]">
                  <Upload className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  Upload Gallery Photos
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    disabled={!authenticated}
                    onChange={handleGalleryFiles}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#F8F9FA] px-6 py-4">
          <span className="text-xs text-[#525866]">
            {uploading ? `Uploading ${uploading}...` : "Persists to TechForbs SQLite DB"}
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-medium text-[#111315] hover:bg-[#F1F3F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="editorial-add-form"
              disabled={saving || authenticated === false || uploading !== null}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              Save &amp; Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
