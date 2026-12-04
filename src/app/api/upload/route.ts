import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { parseAuditSpreadsheetBuffer } from "@/lib/audit-parser";
import { requireAdmin } from "@/lib/auth";
import type { TechAuditRow } from "@/lib/types";

const ALLOWED_KINDS = new Set(["gallery", "pagespeed", "audit"]);

export async function POST(req: NextRequest) {
  try {
    await requireAdmin();

    const formData = await req.formData();
    const file = formData.get("file");
    const kindRaw = String(formData.get("kind") || "gallery");
    const kind = ALLOWED_KINDS.has(kindRaw) ? kindRaw : "gallery";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file provided in form field 'file'." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    if (buffer.length > 15 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File exceeds 15MB maximum upload size." },
        { status: 400 }
      );
    }

    const folderMap: Record<string, string> = {
      gallery: "galleries",
      pagespeed: "pagespeed",
      audit: "audits",
    };

    const subDir = folderMap[kind] || "galleries";
    const uploadDir = path.join(process.cwd(), "public", "uploads", subDir);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const ext = path.extname(file.name).toLowerCase() || ".bin";
    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .slice(0, 40);
    const uniqueName = `user-${safeBase || "asset"}-${crypto
      .randomBytes(4)
      .toString("hex")}${ext}`;
    const targetPath = path.join(uploadDir, uniqueName);
    fs.writeFileSync(targetPath, buffer);

    const publicUrl = `/uploads/${subDir}/${uniqueName}`;

    if (kind === "audit") {
      let parsedRows: TechAuditRow[] = [];
      try {
        parsedRows = parseAuditSpreadsheetBuffer(buffer);
      } catch {
        parsedRows = [];
      }
      return NextResponse.json({
        url: publicUrl,
        fileName: file.name,
        size: buffer.length,
        parsedRows,
      });
    }

    return NextResponse.json({
      url: publicUrl,
      fileName: file.name,
      size: buffer.length,
    });
  } catch (err) {
    if ((err as Error).message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: (err as Error).message || "Upload failed" },
      { status: 500 }
    );
  }
}
