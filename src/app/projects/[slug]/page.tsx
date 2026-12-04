import React from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Footer } from "@/components/Footer";
import type { PortfolioLayoutMode } from "@/components/Navbar";
import { PageSpeedShowcase } from "@/components/PageSpeedShowcase";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ProjectDetailActions } from "@/components/ProjectDetailActions";
import { ProjectDetailShell } from "@/components/ProjectDetailShell";
import { TechAuditViewer } from "@/components/TechAuditViewer";
import { getProjectBySlugOrId, listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlugOrId(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} (${project.clientName})`,
    description: project.briefDescription,
  };
}

function CaseStudyProse({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim());
  return (
    <div className="space-y-4 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 font-display text-lg font-semibold text-[#fafafa]"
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
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0077ff]" />
                    <span>
                      {parts.map((part, k) =>
                        k % 2 === 1 ? (
                          <strong key={k} className="font-semibold text-[#fafafa]">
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

export default async function ProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ layout?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const cookieStore = await cookies();
  const cookieLayout = cookieStore.get("tf_layout")?.value;

  const VALID_LAYOUTS = new Set<PortfolioLayoutMode>([
    "dark",
    "editorial",
    "techforbs",
    "studio",
    "showcase",
    "kinetic",
    "bento",
    "deck",
    "timeline",
    "atlas",
    "broadsheet",
    "canvas",
    "command",
    "atelier",
    "monolith",
    "vanguard",
    "chronicle",
  ]);

  const initialLayout: PortfolioLayoutMode = VALID_LAYOUTS.has(
    sp.layout as PortfolioLayoutMode
  )
    ? (sp.layout as PortfolioLayoutMode)
    : VALID_LAYOUTS.has(cookieLayout as PortfolioLayoutMode)
    ? (cookieLayout as PortfolioLayoutMode)
    : "dark";

  const project = getProjectBySlugOrId(slug);

  if (!project || project.status === "draft") {
    notFound();
  }

  const related = listProjects({
    category: project.categorySlug,
    includeDrafts: false,
  })
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  const darkChildren = (
    <>
      <main className="flex-1">
        {/* Clean Editorial Header */}
        <section className="border-b border-[#262626] py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-5 md:px-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#a1a1aa] hover:text-[#fafafa]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Projects
              </Link>
              <ProjectDetailActions liveUrl={project.liveUrl} />
            </div>

            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0077ff]">
                {project.categoryName} · {project.year}
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#fafafa] sm:text-5xl sm:leading-[1.1]">
                {project.title}
              </h1>
              <p className="text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                {project.briefDescription}
              </p>
            </div>

            {/* Clean Metadata Row */}
            <div className="grid grid-cols-2 gap-6 border-t border-[#262626] pt-6 sm:grid-cols-4 text-xs">
              <div>
                <p className="text-[#71717a]">Client</p>
                <p className="mt-1 font-medium text-[#fafafa]">
                  {project.clientName}
                </p>
              </div>
              <div>
                <p className="text-[#71717a]">Industry</p>
                <p className="mt-1 font-medium text-[#fafafa]">
                  {project.clientIndustry}
                </p>
              </div>
              <div>
                <p className="text-[#71717a]">Timeline &amp; Segment</p>
                <p className="mt-1 font-medium text-[#fafafa]">
                  {project.timeline} · {project.engagementType}
                </p>
              </div>
              <div>
                <p className="text-[#71717a]">Stack</p>
                <p className="mt-1 font-medium text-[#fafafa]">
                  {project.techStack.slice(0, 4).join(", ")}
                </p>
              </div>
            </div>

            {/* Outcomes Row */}
            {project.impactMetrics.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {project.impactMetrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#262626] bg-[#161616] p-4"
                  >
                    <p className="text-xs text-[#71717a]">{m.label}</p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#fafafa]">
                      {m.value}
                    </p>
                    {m.detail && (
                      <p className="mt-0.5 text-xs text-[#a1a1aa]">{m.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Simple Section Anchor Links */}
        <div className="no-print border-b border-[#262626] bg-[#131313]">
          <div className="mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto px-5 py-3 md:px-8 text-xs font-medium text-[#a1a1aa]">
            <a href="#overview" className="whitespace-nowrap hover:text-[#fafafa]">
              Problem &amp; Case Study
            </a>
            <a href="#gallery" className="whitespace-nowrap hover:text-[#fafafa]">
              Gallery ({project.gallery.length})
            </a>
            <a href="#pagespeed" className="whitespace-nowrap hover:text-[#fafafa]">
              PageSpeed Before / After
            </a>
            <a href="#audit" className="whitespace-nowrap hover:text-[#fafafa]">
              Tech Audit ({project.techAudit.rows.length})
            </a>
          </div>
        </div>

        {/* Body */}
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-12 md:px-8">
          {/* Problem & Solution */}
          <section id="overview" className="scroll-mt-24 space-y-10">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#262626] bg-[#161616] p-6 space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#71717a]">
                  Problem Statement
                </h2>
                <p className="text-sm leading-relaxed text-[#e4e4e7]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-[#262626] bg-[#161616] p-6 space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#71717a]">
                  Solution Approach
                </h2>
                <p className="text-sm leading-relaxed text-[#e4e4e7]">
                  {project.solutionApproach}
                </p>
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#fafafa]">
                  Case Study
                </h2>
                <CaseStudyProse content={project.caseStudyMarkdown} />
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-xl border border-[#262626] bg-[#161616] p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-[#fafafa]">
                    Deliverables
                  </h3>
                  <ul className="space-y-2.5 text-xs text-[#a1a1aa]">
                    {project.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#262626] bg-[#161616] p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-[#fafafa]">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#262626] bg-[#101010] px-2.5 py-1 text-xs text-[#a1a1aa]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Photo Gallery */}
          <section
            id="gallery"
            className="scroll-mt-24 border-t border-[#262626] pt-12 space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-[#fafafa]">
                Photo Gallery
              </h2>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                Desktop, mobile, and architecture views.
              </p>
            </div>
            <PhotoGallery items={project.gallery} />
          </section>

          {/* PageSpeed Insights */}
          <section
            id="pagespeed"
            className="scroll-mt-24 border-t border-[#262626] pt-12 space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-[#fafafa]">
                PageSpeed Insights (Before / After)
              </h2>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                Lighthouse scores, Core Web Vitals, and comparison screenshots.
              </p>
            </div>
            <PageSpeedShowcase pagespeed={project.pagespeed} />
          </section>

          {/* Tech Audit Spreadsheet */}
          <section
            id="audit"
            className="scroll-mt-24 border-t border-[#262626] pt-12 space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-[#fafafa]">
                Tech Audit Documentation
              </h2>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                Engineering audit checklist and downloadable spreadsheet.
              </p>
            </div>
            <TechAuditViewer
              audit={project.techAudit}
              projectSlug={project.slug}
            />
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section className="no-print border-t border-[#262626] pt-12 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#fafafa]">
                  More {project.categoryName} projects
                </h2>
                <Link
                  href={`/?category=${project.categorySlug}`}
                  className="text-xs font-medium text-[#0077ff] hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    className="tf-card group flex flex-col sm:flex-row overflow-hidden rounded-xl"
                  >
                    <div className="sm:w-44 aspect-[16/10] sm:aspect-auto shrink-0 bg-[#121212]">
                      <img
                        src={rel.heroImage || rel.gallery[0]?.url}
                        alt={rel.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-xs text-[#71717a]">{rel.clientName}</p>
                      <h3 className="font-display text-base font-semibold text-[#fafafa] group-hover:text-[#0077ff]">
                        {rel.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 pt-1 text-xs text-[#a1a1aa]">
                        Case study <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );

  return (
    <ProjectDetailShell
      project={project}
      related={related}
      initialLayout={initialLayout}
      darkChildren={darkChildren}
    />
  );
}
