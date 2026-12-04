import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { seedDatabase } from "./seed";
import type { Category, Project, ProjectInput } from "./types";

function resolveDbPath(): string {
  if (process.env.DATABASE_PATH) return process.env.DATABASE_PATH;
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "techforbs-portfolio.db");
  }
  return path.join(process.cwd(), "data", "techforbs-portfolio.db");
}

const DB_PATH = resolveDbPath();

let dbInstance: DatabaseSync | null = null;
let seeded = false;

export function getDb(): DatabaseSync {
  if (!dbInstance) {
    let targetPath = DB_PATH;
    try {
      const dir = path.dirname(targetPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      dbInstance = new DatabaseSync(targetPath);
    } catch {
      targetPath = path.join(os.tmpdir(), "techforbs-portfolio.db");
      dbInstance = new DatabaseSync(targetPath);
    }
    dbInstance.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        description TEXT NOT NULL DEFAULT '',
        accent_color TEXT NOT NULL DEFAULT '#0077ff',
        icon TEXT NOT NULL DEFAULT 'Layers',
        sort_order INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        tagline TEXT NOT NULL DEFAULT '',
        client_name TEXT NOT NULL DEFAULT '',
        client_industry TEXT NOT NULL DEFAULT '',
        engagement_type TEXT NOT NULL DEFAULT 'Enterprise',
        category_id INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'published',
        featured INTEGER NOT NULL DEFAULT 0,
        sort_order INTEGER NOT NULL DEFAULT 0,
        live_url TEXT NOT NULL DEFAULT '',
        timeline TEXT NOT NULL DEFAULT '',
        year TEXT NOT NULL DEFAULT '2026',
        team_size TEXT NOT NULL DEFAULT '',
        hero_image TEXT NOT NULL DEFAULT '',
        brief_description TEXT NOT NULL DEFAULT '',
        problem_statement TEXT NOT NULL DEFAULT '',
        solution_approach TEXT NOT NULL DEFAULT '',
        case_study_markdown TEXT NOT NULL DEFAULT '',
        deliverables_json TEXT NOT NULL DEFAULT '[]',
        tech_stack_json TEXT NOT NULL DEFAULT '[]',
        impact_metrics_json TEXT NOT NULL DEFAULT '[]',
        gallery_json TEXT NOT NULL DEFAULT '[]',
        pagespeed_json TEXT NOT NULL DEFAULT '{}',
        tech_audit_json TEXT NOT NULL DEFAULT '{}',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
      );
    `);
  }

  if (!seeded) {
    seeded = true;
    const countRow = dbInstance
      .prepare("SELECT COUNT(*) as count FROM projects")
      .get() as { count: number };
    if (countRow.count === 0) {
      seedDatabase(dbInstance);
    }
  }

  return dbInstance;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function safeParseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapProjectRow(row: Record<string, unknown>): Project {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    tagline: String(row.tagline || ""),
    clientName: String(row.client_name || ""),
    clientIndustry: String(row.client_industry || ""),
    engagementType: String(row.engagement_type || "Enterprise") as Project["engagementType"],
    categoryId: Number(row.category_id),
    categoryName: row.category_name ? String(row.category_name) : undefined,
    categorySlug: row.category_slug ? String(row.category_slug) : undefined,
    categoryAccent: row.category_accent ? String(row.category_accent) : undefined,
    status: (row.status === "draft" ? "draft" : "published") as Project["status"],
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order || 0),
    liveUrl: String(row.live_url || ""),
    timeline: String(row.timeline || ""),
    year: String(row.year || "2026"),
    teamSize: String(row.team_size || ""),
    heroImage: String(row.hero_image || ""),
    briefDescription: String(row.brief_description || ""),
    problemStatement: String(row.problem_statement || ""),
    solutionApproach: String(row.solution_approach || ""),
    caseStudyMarkdown: String(row.case_study_markdown || ""),
    deliverables: safeParseJson(String(row.deliverables_json || "[]"), []),
    techStack: safeParseJson(String(row.tech_stack_json || "[]"), []),
    impactMetrics: safeParseJson(String(row.impact_metrics_json || "[]"), []),
    gallery: safeParseJson(String(row.gallery_json || "[]"), []),
    pagespeed: safeParseJson(String(row.pagespeed_json || "{}"), {
      testedUrl: "",
      deviceTested: "Mobile",
      auditDate: "",
      summaryNotes: "",
      before: {
        performance: 0,
        accessibility: 0,
        bestPractices: 0,
        seo: 0,
        lcp: "—",
        fcp: "—",
        cls: "—",
        inp: "—",
        ttfb: "—",
        speedIndex: "—",
        screenshotUrl: "",
      },
      after: {
        performance: 0,
        accessibility: 0,
        bestPractices: 0,
        seo: 0,
        lcp: "—",
        fcp: "—",
        cls: "—",
        inp: "—",
        ttfb: "—",
        speedIndex: "—",
        screenshotUrl: "",
      },
    }),
    techAudit: safeParseJson(String(row.tech_audit_json || "{}"), {
      fileName: "",
      fileUrl: "",
      uploadedAt: "",
      auditorName: "",
      summary: "",
      rows: [],
    }),
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || ""),
  };
}

export function listCategories(includeDraftCounts = false): Category[] {
  const db = getDb();
  const statusFilter = includeDraftCounts ? "" : "AND p.status = 'published'";
  const rows = db
    .prepare(
      `
      SELECT c.*, COUNT(p.id) as project_count
      FROM categories c
      LEFT JOIN projects p ON p.category_id = c.id ${statusFilter}
      GROUP BY c.id
      ORDER BY c.sort_order ASC, c.name ASC
      `
    )
    .all() as Record<string, unknown>[];

  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    slug: String(r.slug),
    description: String(r.description || ""),
    accentColor: String(r.accent_color || "#0077ff"),
    icon: String(r.icon || "Layers"),
    sortOrder: Number(r.sort_order || 0),
    projectCount: Number(r.project_count || 0),
  }));
}

export function createCategory(input: {
  name: string;
  description?: string;
  accentColor?: string;
  icon?: string;
}): Category {
  const db = getDb();
  const baseSlug = slugify(input.name) || "category";
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (
    db.prepare("SELECT id FROM categories WHERE slug = ?").get(uniqueSlug)
  ) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const maxOrder = db
    .prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM categories")
    .get() as { m: number };

  const result = db
    .prepare(
      `INSERT INTO categories (name, slug, description, accent_color, icon, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name.trim(),
      uniqueSlug,
      (input.description || "").trim(),
      input.accentColor || "#0077ff",
      input.icon || "Layers",
      Number(maxOrder.m) + 1
    );

  const created = db
    .prepare("SELECT * FROM categories WHERE id = ?")
    .get(Number(result.lastInsertRowid)) as Record<string, unknown>;

  return {
    id: Number(created.id),
    name: String(created.name),
    slug: String(created.slug),
    description: String(created.description || ""),
    accentColor: String(created.accent_color || "#0077ff"),
    icon: String(created.icon || "Layers"),
    sortOrder: Number(created.sort_order || 0),
    projectCount: 0,
  };
}

export function deleteCategory(id: number): { ok: boolean; error?: string } {
  const db = getDb();
  const used = db
    .prepare("SELECT COUNT(*) as cnt FROM projects WHERE category_id = ?")
    .get(id) as { cnt: number };
  if (used.cnt > 0) {
    return {
      ok: false,
      error: `Cannot delete category while ${used.cnt} project(s) are assigned to it.`,
    };
  }
  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
  return { ok: true };
}

export interface ProjectQueryOptions {
  category?: string;
  segment?: string;
  search?: string;
  tech?: string;
  featured?: boolean;
  includeDrafts?: boolean;
  sort?: "featured" | "newest" | "speed-gain";
}

export function listProjects(opts: ProjectQueryOptions = {}): Project[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: (string | number)[] = [];

  if (!opts.includeDrafts) {
    clauses.push("p.status = 'published'");
  }
  if (opts.category && opts.category !== "all") {
    clauses.push("(c.slug = ? OR CAST(c.id AS TEXT) = ?)");
    params.push(opts.category, opts.category);
  }
  if (opts.segment && opts.segment !== "all") {
    clauses.push("p.engagement_type = ?");
    params.push(opts.segment);
  }
  if (opts.featured) {
    clauses.push("p.featured = 1");
  }
  if (opts.search && opts.search.trim()) {
    const q = `%${opts.search.trim().toLowerCase()}%`;
    clauses.push(
      "(LOWER(p.title) LIKE ? OR LOWER(p.client_name) LIKE ? OR LOWER(p.brief_description) LIKE ? OR LOWER(p.tech_stack_json) LIKE ? OR LOWER(c.name) LIKE ?)"
    );
    params.push(q, q, q, q, q);
  }
  if (opts.tech && opts.tech !== "all") {
    clauses.push("LOWER(p.tech_stack_json) LIKE ?");
    params.push(`%${opts.tech.toLowerCase()}%`);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const orderBy =
    opts.sort === "newest"
      ? "p.year DESC, p.created_at DESC"
      : "p.featured DESC, p.sort_order ASC, p.created_at DESC";

  const rows = db
    .prepare(
      `
      SELECT p.*, c.name as category_name, c.slug as category_slug, c.accent_color as category_accent
      FROM projects p
      JOIN categories c ON c.id = p.category_id
      ${where}
      ORDER BY ${orderBy}
      `
    )
    .all(...params) as Record<string, unknown>[];

  const projects = rows.map(mapProjectRow);

  if (opts.sort === "speed-gain") {
    projects.sort((a, b) => {
      const gainA =
        (a.pagespeed.after?.performance || 0) -
        (a.pagespeed.before?.performance || 0);
      const gainB =
        (b.pagespeed.after?.performance || 0) -
        (b.pagespeed.before?.performance || 0);
      return gainB - gainA;
    });
  }

  return projects;
}

export function getProjectBySlugOrId(slugOrId: string): Project | null {
  const db = getDb();
  const row = db
    .prepare(
      `
      SELECT p.*, c.name as category_name, c.slug as category_slug, c.accent_color as category_accent
      FROM projects p
      JOIN categories c ON c.id = p.category_id
      WHERE p.slug = ? OR CAST(p.id AS TEXT) = ?
      LIMIT 1
      `
    )
    .get(slugOrId, slugOrId) as Record<string, unknown> | undefined;

  return row ? mapProjectRow(row) : null;
}

export function createProject(input: ProjectInput): Project {
  const db = getDb();
  const baseSlug = slugify(input.slug || input.title) || "project";
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (db.prepare("SELECT id FROM projects WHERE slug = ?").get(uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const maxOrder = db
    .prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM projects")
    .get() as { m: number };

  const result = db
    .prepare(
      `
      INSERT INTO projects (
        slug, title, tagline, client_name, client_industry, engagement_type,
        category_id, status, featured, sort_order, live_url, timeline, year,
        team_size, hero_image, brief_description, problem_statement,
        solution_approach, case_study_markdown, deliverables_json,
        tech_stack_json, impact_metrics_json, gallery_json, pagespeed_json,
        tech_audit_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `
    )
    .run(
      uniqueSlug,
      input.title.trim(),
      input.tagline.trim(),
      input.clientName.trim(),
      input.clientIndustry.trim(),
      input.engagementType || "Enterprise",
      input.categoryId,
      input.status === "draft" ? "draft" : "published",
      input.featured ? 1 : 0,
      input.sortOrder ?? Number(maxOrder.m) + 1,
      input.liveUrl.trim(),
      input.timeline.trim(),
      input.year.trim() || "2026",
      input.teamSize.trim(),
      input.heroImage.trim(),
      input.briefDescription.trim(),
      input.problemStatement.trim(),
      input.solutionApproach.trim(),
      input.caseStudyMarkdown.trim(),
      JSON.stringify(input.deliverables || []),
      JSON.stringify(input.techStack || []),
      JSON.stringify(input.impactMetrics || []),
      JSON.stringify(input.gallery || []),
      JSON.stringify(input.pagespeed || {}),
      JSON.stringify(input.techAudit || {})
    );

  return getProjectBySlugOrId(String(result.lastInsertRowid))!;
}

export function updateProject(
  slugOrId: string,
  input: Partial<ProjectInput>
): Project | null {
  const db = getDb();
  const existing = getProjectBySlugOrId(slugOrId);
  if (!existing) return null;

  let nextSlug = existing.slug;
  if (input.slug && slugify(input.slug) && slugify(input.slug) !== existing.slug) {
    const candidate = slugify(input.slug);
    const conflict = db
      .prepare("SELECT id FROM projects WHERE slug = ? AND id != ?")
      .get(candidate, existing.id);
    if (!conflict) nextSlug = candidate;
  }

  db.prepare(
    `
    UPDATE projects SET
      slug = ?,
      title = ?,
      tagline = ?,
      client_name = ?,
      client_industry = ?,
      engagement_type = ?,
      category_id = ?,
      status = ?,
      featured = ?,
      sort_order = ?,
      live_url = ?,
      timeline = ?,
      year = ?,
      team_size = ?,
      hero_image = ?,
      brief_description = ?,
      problem_statement = ?,
      solution_approach = ?,
      case_study_markdown = ?,
      deliverables_json = ?,
      tech_stack_json = ?,
      impact_metrics_json = ?,
      gallery_json = ?,
      pagespeed_json = ?,
      tech_audit_json = ?,
      updated_at = datetime('now')
    WHERE id = ?
    `
  ).run(
    nextSlug,
    (input.title ?? existing.title).trim(),
    (input.tagline ?? existing.tagline).trim(),
    (input.clientName ?? existing.clientName).trim(),
    (input.clientIndustry ?? existing.clientIndustry).trim(),
    input.engagementType ?? existing.engagementType,
    input.categoryId ?? existing.categoryId,
    input.status ?? existing.status,
    (input.featured ?? existing.featured) ? 1 : 0,
    input.sortOrder ?? existing.sortOrder,
    (input.liveUrl ?? existing.liveUrl).trim(),
    (input.timeline ?? existing.timeline).trim(),
    (input.year ?? existing.year).trim(),
    (input.teamSize ?? existing.teamSize).trim(),
    (input.heroImage ?? existing.heroImage).trim(),
    (input.briefDescription ?? existing.briefDescription).trim(),
    (input.problemStatement ?? existing.problemStatement).trim(),
    (input.solutionApproach ?? existing.solutionApproach).trim(),
    (input.caseStudyMarkdown ?? existing.caseStudyMarkdown).trim(),
    JSON.stringify(input.deliverables ?? existing.deliverables),
    JSON.stringify(input.techStack ?? existing.techStack),
    JSON.stringify(input.impactMetrics ?? existing.impactMetrics),
    JSON.stringify(input.gallery ?? existing.gallery),
    JSON.stringify(input.pagespeed ?? existing.pagespeed),
    JSON.stringify(input.techAudit ?? existing.techAudit),
    existing.id
  );

  return getProjectBySlugOrId(String(existing.id));
}

export function deleteProject(slugOrId: string): boolean {
  const db = getDb();
  const existing = getProjectBySlugOrId(slugOrId);
  if (!existing) return false;
  db.prepare("DELETE FROM projects WHERE id = ?").run(existing.id);
  return true;
}
