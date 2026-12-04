import * as XLSX from "xlsx";
import type {
  AuditRowPriority,
  AuditRowStatus,
  TechAuditRow,
} from "./types";

function normalizeStatus(val: string): AuditRowStatus {
  const s = val.trim().toLowerCase();
  if (s.includes("pass") || s === "ok" || s === "compliant") return "Passed";
  if (s.includes("improv") || s.includes("opt")) return "Improved";
  if (s.includes("monitor") || s.includes("warn") || s.includes("pending"))
    return "Monitoring";
  return "Fixed";
}

function normalizePriority(val: string): AuditRowPriority {
  const p = val.trim().toLowerCase();
  if (p.includes("crit") || p === "p0") return "Critical";
  if (p.includes("high") || p === "p1") return "High";
  if (p.includes("low") || p === "p3") return "Low";
  return "Medium";
}

function pickField(
  record: Record<string, unknown>,
  candidates: string[]
): string {
  const entries = Object.entries(record);
  for (const candidate of candidates) {
    const found = entries.find(
      ([k]) => k.trim().toLowerCase() === candidate.toLowerCase()
    );
    if (found && found[1] !== undefined && found[1] !== null) {
      return String(found[1]).trim();
    }
  }
  for (const candidate of candidates) {
    const found = entries.find(([k]) =>
      k.trim().toLowerCase().includes(candidate.toLowerCase())
    );
    if (found && found[1] !== undefined && found[1] !== null) {
      return String(found[1]).trim();
    }
  }
  return "";
}

export function parseAuditSpreadsheetBuffer(buffer: Buffer): TechAuditRow[] {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) return [];

  const worksheet = workbook.Sheets[firstSheetName];
  const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
    defval: "",
  });

  return rawRows
    .map((row, idx): TechAuditRow | null => {
      const auditItem = pickField(row, [
        "audit item",
        "check",
        "issue",
        "finding",
        "item",
        "title",
        "metric",
      ]);
      if (!auditItem) return null;

      return {
        id: `audit-${idx + 1}`,
        category:
          pickField(row, ["category", "domain", "section", "area"]) ||
          "Performance",
        auditItem,
        priority: normalizePriority(
          pickField(row, ["priority", "severity", "risk"]) || "High"
        ),
        status: normalizeStatus(
          pickField(row, ["status", "state", "result"]) || "Fixed"
        ),
        beforeState:
          pickField(row, ["before", "before state", "initial", "problem"]) ||
          "—",
        afterState:
          pickField(row, [
            "after",
            "after state",
            "resolution",
            "fix",
            "solution",
          ]) || "—",
        impact:
          pickField(row, ["impact", "gain", "outcome", "notes"]) ||
          "Verified in QA",
      };
    })
    .filter((r): r is TechAuditRow => r !== null);
}

export function buildAuditWorkbookBuffer(
  rows: TechAuditRow[],
  sheetName = "Tech Audit"
): Buffer {
  const formatted = rows.map((r, i) => ({
    "#": i + 1,
    Category: r.category,
    "Audit Item": r.auditItem,
    Priority: r.priority,
    Status: r.status,
    "Before State": r.beforeState,
    "After State": r.afterState,
    Impact: r.impact,
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(formatted);
  ws["!cols"] = [
    { wch: 5 },
    { wch: 20 },
    { wch: 36 },
    { wch: 12 },
    { wch: 12 },
    { wch: 34 },
    { wch: 34 },
    { wch: 28 },
  ];
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  return Buffer.from(XLSX.write(wb, { type: "buffer", bookType: "xlsx" }));
}

export function buildAuditCsvString(rows: TechAuditRow[]): string {
  const formatted = rows.map((r, i) => ({
    "#": i + 1,
    Category: r.category,
    "Audit Item": r.auditItem,
    Priority: r.priority,
    Status: r.status,
    "Before State": r.beforeState,
    "After State": r.afterState,
    Impact: r.impact,
  }));
  const ws = XLSX.utils.json_to_sheet(formatted);
  return XLSX.utils.sheet_to_csv(ws);
}

export const SAMPLE_AUDIT_TEMPLATE_ROWS: TechAuditRow[] = [
  {
    id: "tpl-1",
    category: "Core Web Vitals",
    auditItem: "Largest Contentful Paint (LCP) hero image preload",
    priority: "Critical",
    status: "Fixed",
    beforeState: "5.2s (unoptimized 2.4MB PNG, lazy-loaded above fold)",
    afterState: "1.4s (WebP/AVIF, fetchpriority=high, responsive srcset)",
    impact: "-73% LCP load duration",
  },
  {
    id: "tpl-2",
    category: "JavaScript & Assets",
    auditItem: "Render-blocking third-party scripts & unused bundles",
    priority: "High",
    status: "Fixed",
    beforeState: "18 blocking scripts, 940KB unused JS on initial route",
    afterState: "Deferred analytics, route-based code splitting (-68% JS)",
    impact: "-410ms Total Blocking Time",
  },
  {
    id: "tpl-3",
    category: "Technical SEO",
    auditItem: "Canonical tags, JSON-LD schema & XML sitemap coverage",
    priority: "High",
    status: "Passed",
    beforeState: "Duplicate faceted filter URLs indexed; missing Product schema",
    afterState: "Self-referencing canonicals + rich Product/Org JSON-LD",
    impact: "+34% organic impressions",
  },
  {
    id: "tpl-4",
    category: "Security & Headers",
    auditItem: "CSP, HSTS, X-Frame-Options & TLS 1.3 enforcement",
    priority: "Medium",
    status: "Passed",
    beforeState: "Missing security headers on edge responses",
    afterState: "A+ SSL Labs grade with strict edge security headers",
    impact: "Enterprise compliance verified",
  },
];
