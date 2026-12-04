import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { createProject, listProjects } from "@/lib/db";
import type { ProjectInput } from "@/lib/types";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const includeDraftsParam = sp.get("includeDrafts") === "1";
  const session = includeDraftsParam ? await getAdminSession() : null;

  const projects = listProjects({
    category: sp.get("category") || undefined,
    segment: sp.get("segment") || undefined,
    search: sp.get("search") || undefined,
    tech: sp.get("tech") || undefined,
    featured: sp.get("featured") === "1",
    includeDrafts: Boolean(session),
    sort: (sp.get("sort") as "featured" | "newest" | "speed-gain") || "featured",
  });

  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  try {
    await requireAdmin();
    const body = (await req.json()) as Partial<ProjectInput>;

    if (!body.title || !body.title.trim()) {
      return NextResponse.json(
        { error: "Project title is required." },
        { status: 400 }
      );
    }
    if (!body.categoryId) {
      return NextResponse.json(
        { error: "Category is required." },
        { status: 400 }
      );
    }

    const project = createProject({
      slug: body.slug,
      title: body.title,
      tagline: body.tagline || "",
      clientName: body.clientName || "",
      clientIndustry: body.clientIndustry || "",
      engagementType: body.engagementType || "Enterprise",
      categoryId: Number(body.categoryId),
      status: body.status === "draft" ? "draft" : "published",
      featured: Boolean(body.featured),
      sortOrder: body.sortOrder,
      liveUrl: body.liveUrl || "",
      timeline: body.timeline || "",
      year: body.year || "2026",
      teamSize: body.teamSize || "",
      heroImage: body.heroImage || "",
      briefDescription: body.briefDescription || "",
      problemStatement: body.problemStatement || "",
      solutionApproach: body.solutionApproach || "",
      caseStudyMarkdown: body.caseStudyMarkdown || "",
      deliverables: body.deliverables || [],
      techStack: body.techStack || [],
      impactMetrics: body.impactMetrics || [],
      gallery: body.gallery || [],
      pagespeed: body.pagespeed || {
        testedUrl: body.liveUrl || "",
        deviceTested: "Mobile",
        auditDate: new Date().toISOString().slice(0, 10),
        summaryNotes: "",
        before: {
          performance: 40,
          accessibility: 72,
          bestPractices: 75,
          seo: 78,
          lcp: "4.8s",
          fcp: "2.9s",
          cls: "0.24",
          inp: "380ms",
          ttfb: "1.2s",
          speedIndex: "5.4s",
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
          inp: "65ms",
          ttfb: "0.22s",
          speedIndex: "1.4s",
          screenshotUrl: "",
        },
      },
      techAudit: body.techAudit || {
        fileName: "",
        fileUrl: "",
        uploadedAt: "",
        auditorName: "TechForbs Performance Engineering",
        summary: "",
        rows: [],
      },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    if ((err as Error).message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: (err as Error).message || "Failed to create project" },
      { status: 500 }
    );
  }
}
