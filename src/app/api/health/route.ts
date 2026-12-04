import { NextResponse } from "next/server";
import { listCategories, listProjects } from "@/lib/db";

export async function GET() {
  try {
    const categories = listCategories(true);
    const projects = listProjects({ includeDrafts: true });
    return NextResponse.json({
      ok: true,
      service: "techforbs-portfolio",
      categories: categories.length,
      projects: projects.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
