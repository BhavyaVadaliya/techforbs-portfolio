"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Edit3,
  Eye,
  EyeOff,
  FolderPlus,
  Lock,
  LogOut,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { ProjectFormModal } from "./ProjectFormModal";

interface Props {
  initialAuthenticated: boolean;
  initialEmail?: string;
  initialProjects: Project[];
  initialCategories: Category[];
}

export function AdminDashboard({
  initialAuthenticated,
  initialEmail = "",
  initialProjects,
  initialCategories,
}: Props) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail);

  const [loginEmail, setLoginEmail] = useState("admin@techforbs.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [newCatName, setNewCatName] = useState("");
  const [catError, setCatError] = useState("");

  async function refreshAll() {
    const [pRes, cRes] = await Promise.all([
      fetch("/api/projects?includeDrafts=1"),
      fetch("/api/categories?includeDrafts=1"),
    ]);
    if (pRes.ok) {
      const pData = await pRes.json();
      setProjects(pData.projects || []);
    }
    if (cRes.ok) {
      const cData = await cRes.json();
      setCategories(cData.categories || []);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Sign-in failed.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data.user.email);
      await refreshAll();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  }

  async function handleToggleStatus(proj: Project) {
    const nextStatus = proj.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/projects/${proj.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) await refreshAll();
  }

  async function handleToggleFeatured(proj: Project) {
    const res = await fetch(`/api/projects/${proj.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !proj.featured }),
    });
    if (res.ok) await refreshAll();
  }

  async function handleDeleteProject(proj: Project) {
    if (!confirm(`Delete "${proj.title}"? This action cannot be undone.`)) return;
    const res = await fetch(`/api/projects/${proj.slug}`, { method: "DELETE" });
    if (res.ok) await refreshAll();
  }

  async function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault();
    setCatError("");
    if (!newCatName.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCatName, accentColor: "#0077ff" }),
    });
    const data = await res.json();
    if (!res.ok) {
      setCatError(data.error || "Failed to create category");
      return;
    }
    setNewCatName("");
    await refreshAll();
  }

  async function handleDeleteCategory(cat: Category) {
    setCatError("");
    const res = await fetch(`/api/categories/${cat.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setCatError(data.error || "Cannot delete category.");
      return;
    }
    await refreshAll();
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (catFilter !== "all" && p.categorySlug !== catFilter) return false;
      if (q) {
        return `${p.title} ${p.clientName} ${p.categoryName || ""}`
          .toLowerCase()
          .includes(q);
      }
      return true;
    });
  }, [projects, search, catFilter]);

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center justify-center px-5 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full space-y-5 rounded-xl border border-[#262626] bg-[#161616] p-7"
        >
          <div className="space-y-1.5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#101010] text-[#fafafa]">
              <Lock className="h-4 w-4" />
            </div>
            <h1 className="pt-2 font-display text-xl font-bold text-[#fafafa]">
              TechForbs Admin
            </h1>
            <p className="text-xs text-[#a1a1aa]">
              Sign in to manage projects, galleries, PageSpeed reports, and
              audits.
            </p>
          </div>

          {loginError && (
            <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {loginError}
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#a1a1aa]">
                Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-lg border border-[#262626] bg-[#101010] px-3 py-2 text-sm text-[#fafafa] focus:border-[#0077ff] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#a1a1aa]">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-lg border border-[#262626] bg-[#101010] px-3 py-2 text-sm text-[#fafafa] focus:border-[#0077ff] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loggingIn}
            className="tf-btn-primary w-full rounded-lg py-2.5 text-sm font-semibold"
          >
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>

          <div className="flex items-center justify-between border-t border-[#262626] pt-3 text-[11px] text-[#71717a]">
            <span>admin@techforbs.com / TechForbs@2026</span>
            <button
              type="button"
              onClick={() => {
                setLoginEmail("admin@techforbs.com");
                setLoginPassword("TechForbs@2026");
              }}
              className="font-medium text-[#0077ff] hover:underline"
            >
              Fill
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-10 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#fafafa]">
            Portfolio Admin
          </h1>
          <p className="mt-1 text-xs text-[#71717a]">
            Signed in as {adminEmail} · {projects.length} projects ·{" "}
            {categories.length} categories
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setEditingProject(null);
              setModalOpen(true);
            }}
            className="tf-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="tf-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Projects Table */}
      <div className="space-y-4 rounded-xl border border-[#262626] bg-[#161616] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-lg border border-[#262626] bg-[#101010] py-2 pl-8 pr-3 text-xs text-[#fafafa] focus:border-[#0077ff] focus:outline-none"
            />
          </div>

          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="rounded-lg border border-[#262626] bg-[#101010] px-3 py-2 text-xs text-[#fafafa]"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#262626] text-[#71717a]">
                <th className="py-3 pr-4 font-medium">Project</th>
                <th className="py-3 px-3 font-medium">Category</th>
                <th className="py-3 px-3 font-medium">PageSpeed</th>
                <th className="py-3 px-3 font-medium">Docs</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 pl-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {filtered.map((proj) => (
                <tr key={proj.id} className="hover:bg-[#1a1a1a]">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      {proj.heroImage && (
                        <img
                          src={proj.heroImage}
                          alt={proj.title}
                          className="h-10 w-16 shrink-0 rounded border border-[#262626] object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-[#fafafa]">
                          {proj.title}
                        </p>
                        <p className="text-[11px] text-[#71717a]">
                          {proj.clientName} · {proj.engagementType}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-[#a1a1aa]">
                    {proj.categoryName}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-emerald-400">
                    {proj.pagespeed.before.performance} →{" "}
                    {proj.pagespeed.after.performance}
                  </td>
                  <td className="py-3.5 px-3 text-[#a1a1aa]">
                    {proj.gallery.length} photos · {proj.techAudit.rows.length}{" "}
                    audit rows
                  </td>
                  <td className="py-3.5 px-3">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(proj)}
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        proj.status === "published"
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }`}
                    >
                      {proj.status === "published" ? (
                        <Eye className="h-3.5 w-3.5" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                      {proj.status}
                    </button>
                  </td>
                  <td className="py-3.5 pl-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        title="Toggle Featured"
                        onClick={() => handleToggleFeatured(proj)}
                        className={`rounded border p-1.5 ${
                          proj.featured
                            ? "border-[#0077ff] bg-[#0077ff]/20 text-[#0077ff]"
                            : "border-[#262626] text-[#71717a] hover:text-[#fafafa]"
                        }`}
                      >
                        <Star className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Edit Project"
                        onClick={() => {
                          setEditingProject(proj);
                          setModalOpen(true);
                        }}
                        className="rounded border border-[#262626] p-1.5 text-[#a1a1aa] hover:border-[#3f3f46] hover:text-[#fafafa]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <Link
                        href={`/projects/${proj.slug}`}
                        target="_blank"
                        title="View Live"
                        className="rounded border border-[#262626] p-1.5 text-[#a1a1aa] hover:border-[#3f3f46] hover:text-[#fafafa]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        title="Delete Project"
                        onClick={() => handleDeleteProject(proj)}
                        className="rounded border border-[#262626] p-1.5 text-rose-400 hover:border-rose-500/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Manager */}
      <div className="space-y-4 rounded-xl border border-[#262626] bg-[#161616] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-[#fafafa]">
              Categories
            </h2>
            <p className="text-xs text-[#71717a]">
              Organize portfolio items by service line.
            </p>
          </div>
          <form onSubmit={handleCreateCategory} className="flex items-center gap-2">
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="New category..."
              className="rounded-lg border border-[#262626] bg-[#101010] px-3 py-1.5 text-xs text-[#fafafa] focus:border-[#0077ff] focus:outline-none"
            />
            <button
              type="submit"
              className="tf-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
            >
              <FolderPlus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </div>

        {catError && <p className="text-xs text-rose-400">{catError}</p>}

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <div
              key={c.id}
              className="inline-flex items-center gap-2 rounded-lg border border-[#262626] bg-[#101010] px-3 py-1.5 text-xs text-[#e4e4e7]"
            >
              <span>{c.name}</span>
              <span className="text-[#71717a]">({c.projectCount || 0})</span>
              {(c.projectCount || 0) === 0 && (
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(c)}
                  className="text-rose-400 hover:text-rose-300"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <ProjectFormModal
          categories={categories}
          initialProject={editingProject}
          onClose={() => setModalOpen(false)}
          onSaved={async () => {
            setModalOpen(false);
            await refreshAll();
          }}
        />
      )}
    </div>
  );
}
