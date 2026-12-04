import { NextRequest, NextResponse } from "next/server";
import {
  buildAuditCsvString,
  buildAuditWorkbookBuffer,
} from "@/lib/audit-parser";
import { getProjectBySlugOrId } from "@/lib/db";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const project = getProjectBySlugOrId(slug);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const format = req.nextUrl.searchParams.get("format") || "xlsx";
  const rows = project.techAudit?.rows || [];

  if (format === "csv") {
    const csv = buildAuditCsvString(rows);
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${project.slug}-tech-audit.csv"`,
      },
    });
  }

  const buf = buildAuditWorkbookBuffer(rows, `${project.title} Audit`);
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${project.slug}-tech-audit.xlsx"`,
    },
  });
}
