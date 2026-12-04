import { NextResponse } from "next/server";
import {
  buildAuditWorkbookBuffer,
  SAMPLE_AUDIT_TEMPLATE_ROWS,
} from "@/lib/audit-parser";

export async function GET() {
  const buf = buildAuditWorkbookBuffer(
    SAMPLE_AUDIT_TEMPLATE_ROWS,
    "TechForbs Audit Template"
  );
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition":
        'attachment; filename="techforbs-tech-audit-template.xlsx"',
    },
  });
}
