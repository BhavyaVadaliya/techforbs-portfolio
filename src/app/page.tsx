import React from "react";
import { cookies } from "next/headers";
import type { PortfolioLayoutMode } from "@/components/Navbar";
import { PortfolioHomeShell } from "@/components/PortfolioHomeShell";
import { listCategories, listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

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

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; layout?: string }>;
}) {
  const sp = await searchParams;
  const cookieStore = await cookies();
  const cookieLayout = cookieStore.get("tf_layout")?.value;

  const initialLayout: PortfolioLayoutMode = VALID_LAYOUTS.has(
    sp.layout as PortfolioLayoutMode
  )
    ? (sp.layout as PortfolioLayoutMode)
    : VALID_LAYOUTS.has(cookieLayout as PortfolioLayoutMode)
    ? (cookieLayout as PortfolioLayoutMode)
    : "dark";

  const categories = listCategories(false);
  const projects = listProjects({ includeDrafts: false, sort: "featured" });

  return (
    <PortfolioHomeShell
      initialProjects={projects}
      categories={categories}
      initialCategory={sp.category || "all"}
      initialLayout={initialLayout}
    />
  );
}
