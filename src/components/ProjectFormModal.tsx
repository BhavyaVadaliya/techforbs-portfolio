"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Gauge,
  Images,
  Layers,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type {
  Category,
  EngagementType,
  GalleryItem,
  ImpactMetric,
  Project,
  ProjectInput,
  TechAuditRow,
} from "@/lib/types";

interface Props {
  categories: Category[];
  initialProject?: Project | null;
  onClose: () => void;
  onSaved: (project: Project) => void;
}

type TabKey = "basics" | "story" | "gallery" | "pagespeed" | "audit";

function buildDefaultForm(
  categories: Category[],
  existing?: Project | null
): ProjectInput {
  if (existing) {
    return {
      slug: existing.slug,
      title: existing.title,
      tagline: existing.tagline,
      clientName: existing.clientName,
      clientIndustry: existing.clientIndustry,
      engagementType: existing.engagementType,
      categoryId: existing.categoryId,
      status: existing.status,
      featured: existing.featured,
      sortOrder: existing.sortOrder,
      liveUrl: existing.liveUrl,
      timeline: existing.timeline,
      year: existing.year,
      teamSize: existing.teamSize,
      heroImage: existing.heroImage,
      briefDescription: existing.briefDescription,
      problemStatement: existing.problemStatement,
      solutionApproach: existing.solutionApproach,
      caseStudyMarkdown: existing.caseStudyMarkdown,
      deliverables: existing.deliverables,
      techStack: existing.techStack,
      impactMetrics: existing.impactMetrics,
      gallery: existing.gallery,
      pagespeed: existing.pagespeed,
      techAudit: existing.techAudit,
    };
  }

  return {
    title: "",
    tagline: "",
    clientName: "",
    clientIndustry: "",
    engagementType: "Enterprise",
    categoryId: categories[0]?.id || 1,
    status: "published",
    featured: false,
    liveUrl: "",
    timeline: "8 Weeks",
    year: "2026",
    teamSize: "4 Engineers",
    heroImage: "",
    briefDescription: "",
    problemStatement: "",
    solutionApproach: "",
    caseStudyMarkdown:
      "### Executive Context\nDescribe the client challenge and scope.\n\n### Engineering Execution\n- **Architecture:** Key technical decisions\n- **Optimization:** Measurable improvements\n\n### Outcome\nSummarize business impact.",
    deliverables: ["Custom Implementation", "QA & Core Web Vitals Verification"],
    techStack: ["Next.js", "TypeScript"],
    impactMetrics: [
      { label: "Conversion Lift", value: "+35%", detail: "Post-launch 60 days" },
      { label: "PageSpeed Score", value: "40 → 97", detail: "Mobile Lighthouse" },
    ],
    gallery: [],
    pagespeed: {
      testedUrl: "",
      deviceTested: "Mobile",
      auditDate: new Date().toISOString().slice(0, 10),
      desktopBeforeScore: 55,
      desktopAfterScore: 99,
      summaryNotes: "",
      before: {
        performance: 38,
        accessibility: 74,
        bestPractices: 72,
        seo: 80,
        lcp: "5.2s",
        fcp: "3.1s",
        cls: "0.24",
        inp: "390ms",
        ttfb: "1.2s",
        speedIndex: "5.8s",
        screenshotUrl: "",
      },
      after: {
        performance: 97,
        accessibility: 98,
        bestPractices: 100,
        seo: 100,
        lcp: "1.2s",
        fcp: "0.8s",
        cls: "0.01",
        inp: "58ms",
        ttfb: "0.19s",
        speedIndex: "1.4s",
        screenshotUrl: "",
      },
    },
    techAudit: {
      fileName: "",
      fileUrl: "",
      uploadedAt: new Date().toISOString().slice(0, 10),
      auditorName: "TechForbs Engineering QA",
      summary: "",
      rows: [],
    },
  };
}

export function ProjectFormModal({
  categories,
  initialProject,
  onClose,
  onSaved,
}: Props) {
  const isEditing = Boolean(initialProject);
  const [tab, setTab] = useState<TabKey>("basics");
  const [form, setForm] = useState<ProjectInput>(() =>
    buildDefaultForm(categories, initialProject)
  );
  const [techInput, setTechInput] = useState(() =>
    (initialProject?.techStack || ["Next.js", "TypeScript"]).join(", ")
  );
  const [deliverablesInput, setDeliverablesInput] = useState(() =>
    (
      initialProject?.deliverables || [
        "Custom Implementation",
        "QA & Core Web Vitals Verification",
      ]
    ).join("\n")
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function uploadFile(
    file: File,
    kind: "gallery" | "pagespeed" | "audit"
  ): Promise<{
    url: string;
    fileName: string;
    parsedRows?: TechAuditRow[];
  } | null> {
    setUploading(kind);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", kind);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "File upload failed.");
        return null;
      }
      return data;
    } catch {
      setError("Network error while uploading file.");
      return null;
    } finally {
      setUploading(null);
    }
  }

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const uploaded = await uploadFile(file, "gallery");
    if (uploaded) {
      setForm((prev) => ({ ...prev, heroImage: uploaded.url }));
      setNotice(`Hero image uploaded: ${uploaded.fileName}`);
    }
  }

  async function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const added: GalleryItem[] = [];
    for (const file of files) {
      const uploaded = await uploadFile(file, "gallery");
      if (uploaded) {
        added.push({
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: uploaded.url,
          caption: uploaded.fileName.replace(/\.[^.]+$/, ""),
          device: "desktop",
        });
      }
    }
    if (added.length > 0) {
      setForm((prev) => ({
        ...prev,
        heroImage: prev.heroImage || added[0].url,
        gallery: [...prev.gallery, ...added],
      }));
      setNotice(`Added ${added.length} image(s) to photo gallery.`);
    }
  }

  async function handlePsiShotUpload(
    phase: "before" | "after",
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const uploaded = await uploadFile(file, "pagespeed");
    if (uploaded) {
      setForm((prev) => ({
        ...prev,
        pagespeed: {
          ...prev.pagespeed,
          [phase]: {
            ...prev.pagespeed[phase],
            screenshotUrl: uploaded.url,
          },
        },
      }));
      setNotice(`Uploaded PageSpeed ${phase.toUpperCase()} screenshot.`);
    }
  }

  async function handleAuditSpreadsheetUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const uploaded = await uploadFile(file, "audit");
    if (uploaded) {
      const parsed = uploaded.parsedRows || [];
      setForm((prev) => ({
        ...prev,
        techAudit: {
          ...prev.techAudit,
          fileName: uploaded.fileName,
          fileUrl: uploaded.url,
          uploadedAt: new Date().toISOString().slice(0, 10),
          rows: parsed.length > 0 ? parsed : prev.techAudit.rows,
        },
      }));
      setNotice(
        parsed.length > 0
          ? `Uploaded "${uploaded.fileName}" and auto-parsed ${parsed.length} Tech Audit rows!`
          : `Uploaded "${uploaded.fileName}". You can add or edit structured rows below.`
      );
    }
  }

  function addMetric() {
    setForm((prev) => ({
      ...prev,
      impactMetrics: [
        ...prev.impactMetrics,
        { label: "Metric", value: "+25%", detail: "" },
      ],
    }));
  }

  function updateMetric(idx: number, patch: Partial<ImpactMetric>) {
    setForm((prev) => ({
      ...prev,
      impactMetrics: prev.impactMetrics.map((m, i) =>
        i === idx ? { ...m, ...patch } : m
      ),
    }));
  }

  function removeMetric(idx: number) {
    setForm((prev) => ({
      ...prev,
      impactMetrics: prev.impactMetrics.filter((_, i) => i !== idx),
    }));
  }

  function addAuditRow() {
    const newRow: TechAuditRow = {
      id: `row-${Date.now()}`,
      category: "Performance",
      auditItem: "",
      priority: "High",
      status: "Fixed",
      beforeState: "",
      afterState: "",
      impact: "",
    };
    setForm((prev) => ({
      ...prev,
      techAudit: {
        ...prev.techAudit,
        rows: [...prev.techAudit.rows, newRow],
      },
    }));
  }

  function updateAuditRow(idx: number, patch: Partial<TechAuditRow>) {
    setForm((prev) => ({
      ...prev,
      techAudit: {
        ...prev.techAudit,
        rows: prev.techAudit.rows.map((r, i) =>
          i === idx ? { ...r, ...patch } : r
        ),
      },
    }));
  }

  function removeAuditRow(idx: number) {
    setForm((prev) => ({
      ...prev,
      techAudit: {
        ...prev.techAudit,
        rows: prev.techAudit.rows.filter((_, i) => i !== idx),
      },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) {
      setTab("basics");
      setError("Project title is required.");
      return;
    }

    const payload: ProjectInput = {
      ...form,
      techStack: techInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: deliverablesInput
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      heroImage: form.heroImage || form.gallery[0]?.url || "",
    };

    setSaving(true);
    try {
      const endpoint = isEditing
        ? `/api/projects/${initialProject!.slug}`
        : "/api/projects";
      const method = isEditing ? "PUT" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save project.");
        return;
      }
      onSaved(data.project);
    } catch {
      setError("Network error while saving project.");
    } finally {
      setSaving(false);
    }
  }

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "basics", label: "1. Basics & Category", icon: <Layers className="h-3.5 w-3.5" /> },
    { key: "story", label: "2. Problem & Case Study", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
    { key: "gallery", label: `3. Photo Gallery (${form.gallery.length})`, icon: <Images className="h-3.5 w-3.5" /> },
    { key: "pagespeed", label: "4. PageSpeed (Before/After)", icon: <Gauge className="h-3.5 w-3.5" /> },
    { key: "audit", label: `5. Tech Audit (${form.techAudit.rows.length})`, icon: <FileSpreadsheet className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md">
      <form
        onSubmit={handleSubmit}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101010] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#262626] bg-[#161616] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#71717a]">
              {isEditing ? "Edit Project" : "New Project"}
            </p>
            <h2 className="font-display text-lg font-bold text-[#fafafa]">
              {form.title || "Untitled Project"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#262626] bg-[#101010] p-2 text-[#a1a1aa] hover:text-[#fafafa]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="flex items-center gap-2 overflow-x-auto border-b border-[#262626] bg-[#121212] px-6 py-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === t.key
                  ? "bg-[#fafafa] text-[#101010]"
                  : "bg-[#1c1c1c] text-[#a1a1aa] hover:text-[#fafafa]"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Alerts */}
        {(error || notice) && (
          <div className="px-6 pt-3">
            {error && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-xs text-rose-200">
                {error}
              </div>
            )}
            {notice && !error && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs text-[#a0eeb0]">
                {notice}
              </div>
            )}
          </div>
        )}

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* TAB 1: BASICS */}
          {tab === "basics" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="e.g., Acme Corp Headless Shopify Plus Migration"
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Tagline (Short 1-liner)
                </label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, tagline: e.target.value }))
                  }
                  placeholder="e.g., Sub-second mobile storefront with custom ERP pricing"
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Category *
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, categoryId: Number(e.target.value) }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Client Segment (Who We Build For)
                </label>
                <select
                  value={form.engagementType}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      engagementType: e.target.value as EngagementType,
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                >
                  <option value="Enterprise">Enterprise</option>
                  <option value="SMEs & Scaleups">SMEs &amp; Scaleups</option>
                  <option value="Agencies">Agencies</option>
                  <option value="Startups">Startups</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Client Name
                </label>
                <input
                  type="text"
                  value={form.clientName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, clientName: e.target.value }))
                  }
                  placeholder="e.g., AllMax Nutrition"
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Industry
                </label>
                <input
                  type="text"
                  value={form.clientIndustry}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, clientIndustry: e.target.value }))
                  }
                  placeholder="e.g., D2C Health & Wellness"
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Live Project URL
                </label>
                <input
                  type="url"
                  value={form.liveUrl}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, liveUrl: e.target.value }))
                  }
                  placeholder="https://clientdomain.com"
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white/75">
                    Timeline
                  </label>
                  <input
                    type="text"
                    value={form.timeline}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, timeline: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2.5 text-xs text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white/75">
                    Year
                  </label>
                  <input
                    type="text"
                    value={form.year}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, year: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2.5 text-xs text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white/75">
                    Team
                  </label>
                  <input
                    type="text"
                    value={form.teamSize}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, teamSize: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2.5 text-xs text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Hero Thumbnail Image (Upload or URL)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={form.heroImage}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, heroImage: e.target.value }))
                    }
                    placeholder="/uploads/galleries/... or https://..."
                    className="flex-1 rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-xs text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                  <label className="tf-btn-secondary cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold">
                    <Upload className="h-3.5 w-3.5 text-[#00e5ff]" />
                    Upload Cover
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleHeroUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-white">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, featured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#0077ff]"
                  />
                  Mark as Featured Project
                </label>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-white/65">Visibility:</span>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        status: e.target.value as "published" | "draft",
                      }))
                    }
                    className="rounded-lg border border-white/15 bg-[#13141f] px-3 py-1.5 text-xs text-white"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STORY & CASE STUDY */}
          {tab === "story" && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Brief Description *
                </label>
                <textarea
                  rows={2}
                  value={form.briefDescription}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, briefDescription: e.target.value }))
                  }
                  placeholder="Concise 2-sentence overview displayed on portfolio cards and top hero."
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-amber-300">
                    Problem Statement
                  </label>
                  <textarea
                    rows={4}
                    value={form.problemStatement}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        problemStatement: e.target.value,
                      }))
                    }
                    placeholder="What bottlenecks, slow speeds, or UX/scaling issues did the client face?"
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#00e5ff]">
                    Solution &amp; Architecture Approach
                  </label>
                  <textarea
                    rows={4}
                    value={form.solutionApproach}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        solutionApproach: e.target.value,
                      }))
                    }
                    placeholder="How did TechForbs engineer the solution?"
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/75">
                  Full Case Study Narrative (Supports ### Headings &amp; - **Bold:** Bullets)
                </label>
                <textarea
                  rows={6}
                  value={form.caseStudyMarkdown}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      caseStudyMarkdown: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 font-mono text-xs text-white focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white/75">
                    Tech Stack (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Shopify Plus, Liquid, React, Cloudflare"
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white/75">
                    Deliverables (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={deliverablesInput}
                    onChange={(e) => setDeliverablesInput(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2.5 text-xs text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
              </div>

              {/* Impact Metrics Builder */}
              <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#13141f] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Impact KPI Cards
                  </span>
                  <button
                    type="button"
                    onClick={addMetric}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0077ff]/25 px-2.5 py-1 text-xs font-semibold text-[#00e5ff] hover:bg-[#0077ff]/40"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Metric
                  </button>
                </div>
                <div className="space-y-2">
                  {form.impactMetrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 gap-2 items-center"
                    >
                      <input
                        type="text"
                        value={m.label}
                        onChange={(e) =>
                          updateMetric(idx, { label: e.target.value })
                        }
                        placeholder="Label"
                        className="col-span-4 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={m.value}
                        onChange={(e) =>
                          updateMetric(idx, { value: e.target.value })
                        }
                        placeholder="Value (+42%)"
                        className="col-span-3 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs font-bold text-[#00e5ff]"
                      />
                      <input
                        type="text"
                        value={m.detail || ""}
                        onChange={(e) =>
                          updateMetric(idx, { detail: e.target.value })
                        }
                        placeholder="Detail"
                        className="col-span-4 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs text-white/80"
                      />
                      <button
                        type="button"
                        onClick={() => removeMetric(idx)}
                        className="col-span-1 flex justify-center text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PHOTO GALLERY */}
          {tab === "gallery" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#00e5ff]/40 bg-[#13141f] p-5">
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Upload Project Screenshots &amp; Mockups
                  </h4>
                  <p className="text-xs text-white/60">
                    Select one or multiple PNG, JPG, WebP, or SVG files.
                  </p>
                </div>
                <label className="tf-btn-primary cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold">
                  {uploading === "gallery" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  Upload Gallery Images
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {form.gallery.length === 0 ? (
                <p className="py-8 text-center text-xs text-white/50">
                  No gallery items yet. Upload screenshots above or add one by URL below.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {form.gallery.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex gap-3 rounded-xl border border-white/10 bg-[#13141f] p-3"
                    >
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="h-20 w-28 shrink-0 rounded-lg border border-white/10 bg-[#0e0e16] object-cover"
                      />
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={item.caption}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              gallery: p.gallery.map((g, i) =>
                                i === idx ? { ...g, caption: e.target.value } : g
                              ),
                            }))
                          }
                          placeholder="Image caption"
                          className="w-full rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1 text-xs text-white"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <select
                            value={item.device}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                gallery: p.gallery.map((g, i) =>
                                  i === idx
                                    ? {
                                        ...g,
                                        device: e.target.value as GalleryItem["device"],
                                      }
                                    : g
                                ),
                              }))
                            }
                            className="rounded-lg border border-white/15 bg-[#0e0e16] px-2 py-1 text-[11px] text-white"
                          >
                            <option value="desktop">Desktop</option>
                            <option value="mobile">Mobile</option>
                            <option value="architecture">Architecture</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              setForm((p) => ({
                                ...p,
                                gallery: p.gallery.filter((_, i) => i !== idx),
                              }))
                            }
                            className="inline-flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PAGESPEED BEFORE / AFTER */}
          {tab === "pagespeed" && (
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Tested Page URL
                  </label>
                  <input
                    type="text"
                    value={form.pagespeed.testedUrl}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        pagespeed: { ...p.pagespeed, testedUrl: e.target.value },
                      }))
                    }
                    placeholder="https://clientdomain.com"
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Device Profile
                  </label>
                  <select
                    value={form.pagespeed.deviceTested}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        pagespeed: {
                          ...p.pagespeed,
                          deviceTested: e.target.value as "Mobile" | "Desktop",
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2 text-xs text-white"
                  >
                    <option value="Mobile">Mobile</option>
                    <option value="Desktop">Desktop</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {(["before", "after"] as const).map((phase) => {
                  const m = form.pagespeed[phase];
                  const isAfter = phase === "after";
                  return (
                    <div
                      key={phase}
                      className={`rounded-xl border p-4 space-y-3 ${
                        isAfter
                          ? "border-[#0cce6b]/35 bg-[#13141f]"
                          : "border-rose-500/30 bg-[#13141f]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            isAfter ? "text-[#0cce6b]" : "text-rose-300"
                          }`}
                        >
                          {isAfter ? "After Optimization" : "Before Optimization"}
                        </span>
                        <label className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white hover:border-[#00e5ff]">
                          <Upload className="h-3 w-3 text-[#00e5ff]" />
                          Upload Screenshot
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePsiShotUpload(phase, e)}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {m.screenshotUrl && (
                        <img
                          src={m.screenshotUrl}
                          alt={`PSI ${phase}`}
                          className="h-28 w-full rounded-lg border border-white/10 bg-[#09090d] object-contain"
                        />
                      )}

                      <div className="grid grid-cols-4 gap-2">
                        {(
                          [
                            ["performance", "Perf"],
                            ["accessibility", "A11y"],
                            ["bestPractices", "Best"],
                            ["seo", "SEO"],
                          ] as const
                        ).map(([field, label]) => (
                          <div key={field}>
                            <label className="block text-[10px] text-white/55">
                              {label}
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={m[field]}
                              onChange={(e) =>
                                setForm((p) => ({
                                  ...p,
                                  pagespeed: {
                                    ...p.pagespeed,
                                    [phase]: {
                                      ...p.pagespeed[phase],
                                      [field]: Number(e.target.value),
                                    },
                                  },
                                }))
                              }
                              className="w-full rounded-lg border border-white/15 bg-[#0e0e16] px-2 py-1 text-xs font-bold text-white"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            ["lcp", "LCP"],
                            ["fcp", "FCP"],
                            ["cls", "CLS"],
                            ["inp", "INP"],
                            ["ttfb", "TTFB"],
                            ["speedIndex", "Speed Idx"],
                          ] as const
                        ).map(([field, label]) => (
                          <div key={field}>
                            <label className="block text-[10px] text-white/55">
                              {label}
                            </label>
                            <input
                              type="text"
                              value={m[field]}
                              onChange={(e) =>
                                setForm((p) => ({
                                  ...p,
                                  pagespeed: {
                                    ...p.pagespeed,
                                    [phase]: {
                                      ...p.pagespeed[phase],
                                      [field]: e.target.value,
                                    },
                                  },
                                }))
                              }
                              className="w-full rounded-lg border border-white/15 bg-[#0e0e16] px-2 py-1 text-xs text-white"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  PageSpeed Engineering Summary Note
                </label>
                <input
                  type="text"
                  value={form.pagespeed.summaryNotes}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      pagespeed: { ...p.pagespeed, summaryNotes: e.target.value },
                    }))
                  }
                  placeholder="Summary of key optimizations performed..."
                  className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3.5 py-2 text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* TAB 5: TECH AUDIT SPREADSHEET */}
          {tab === "audit" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#00e5ff]/40 bg-[#13141f] p-4">
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Upload Tech Audit Spreadsheet (.XLSX or .CSV)
                  </h4>
                  <p className="text-xs text-white/60">
                    Uploading automatically parses spreadsheet rows into the
                    interactive Tech Audit viewer!
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/api/audits/template"
                    className="tf-btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5 text-[#00e5ff]" />
                    Sample .XLSX Template
                  </a>
                  <label className="tf-btn-primary cursor-pointer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold">
                    {uploading === "audit" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    Upload Spreadsheet
                    <input
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={handleAuditSpreadsheetUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Auditor Name / Team
                  </label>
                  <input
                    type="text"
                    value={form.techAudit.auditorName}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        techAudit: {
                          ...p.techAudit,
                          auditorName: e.target.value,
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Audit Summary
                  </label>
                  <input
                    type="text"
                    value={form.techAudit.summary}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        techAudit: { ...p.techAudit, summary: e.target.value },
                      }))
                    }
                    placeholder="High-level summary of audit scope..."
                    className="w-full rounded-xl border border-white/15 bg-[#13141f] px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              {/* Editable Audit Rows */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Audit Rows ({form.techAudit.rows.length})
                  </span>
                  <button
                    type="button"
                    onClick={addAuditRow}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0077ff]/25 px-3 py-1.5 text-xs font-semibold text-[#00e5ff] hover:bg-[#0077ff]/40"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Audit Row
                  </button>
                </div>

                {form.techAudit.rows.map((row, idx) => (
                  <div
                    key={row.id || idx}
                    className="grid gap-2 rounded-xl border border-white/10 bg-[#13141f] p-3 md:grid-cols-12"
                  >
                    <input
                      type="text"
                      value={row.category}
                      onChange={(e) =>
                        updateAuditRow(idx, { category: e.target.value })
                      }
                      placeholder="Area"
                      className="md:col-span-2 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs text-[#00e5ff]"
                    />
                    <input
                      type="text"
                      value={row.auditItem}
                      onChange={(e) =>
                        updateAuditRow(idx, { auditItem: e.target.value })
                      }
                      placeholder="Audit Item"
                      className="md:col-span-3 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs text-white"
                    />
                    <select
                      value={row.priority}
                      onChange={(e) =>
                        updateAuditRow(idx, {
                          priority: e.target.value as TechAuditRow["priority"],
                        })
                      }
                      className="md:col-span-1 rounded-lg border border-white/15 bg-[#0e0e16] px-1.5 py-1.5 text-[11px] text-white"
                    >
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <select
                      value={row.status}
                      onChange={(e) =>
                        updateAuditRow(idx, {
                          status: e.target.value as TechAuditRow["status"],
                        })
                      }
                      className="md:col-span-1 rounded-lg border border-white/15 bg-[#0e0e16] px-1.5 py-1.5 text-[11px] text-white"
                    >
                      <option value="Fixed">Fixed</option>
                      <option value="Improved">Improved</option>
                      <option value="Passed">Passed</option>
                      <option value="Monitoring">Monitoring</option>
                    </select>
                    <input
                      type="text"
                      value={row.beforeState}
                      onChange={(e) =>
                        updateAuditRow(idx, { beforeState: e.target.value })
                      }
                      placeholder="Before State"
                      className="md:col-span-2 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs text-white/75"
                    />
                    <input
                      type="text"
                      value={row.afterState}
                      onChange={(e) =>
                        updateAuditRow(idx, { afterState: e.target.value })
                      }
                      placeholder="After Resolution"
                      className="md:col-span-2 rounded-lg border border-white/15 bg-[#0e0e16] px-2.5 py-1.5 text-xs text-white"
                    />
                    <div className="md:col-span-1 flex items-center justify-between gap-1">
                      <input
                        type="text"
                        value={row.impact}
                        onChange={(e) =>
                          updateAuditRow(idx, { impact: e.target.value })
                        }
                        placeholder="Impact"
                        className="w-full rounded-lg border border-white/15 bg-[#0e0e16] px-2 py-1.5 text-[11px] text-[#a0eeb0]"
                      />
                      <button
                        type="button"
                        onClick={() => removeAuditRow(idx)}
                        className="text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#13141f] px-6 py-4">
          <p className="text-xs text-white/50">
            Changes publish immediately to the TechForbs portfolio database.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="tf-btn-secondary rounded-full px-5 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading !== null}
              className="tf-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              {isEditing ? "Save Project Changes" : "Publish Project"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
