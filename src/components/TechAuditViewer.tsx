"use client";

import React, { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import type { TechAuditDocument } from "@/lib/types";

export function TechAuditViewer({
  audit,
  projectSlug,
}: {
  audit: TechAuditDocument;
  projectSlug: string;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const rows = audit?.rows || [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (q) {
        const text =
          `${r.category} ${r.auditItem} ${r.beforeState} ${r.afterState} ${r.impact}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [rows, query, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#262626] bg-[#161616] p-4">
        <div className="space-y-1 text-xs">
          <p className="font-medium text-[#fafafa]">
            {audit.fileName || `${projectSlug}-tech-audit.xlsx`}
          </p>
          {audit.summary && <p className="text-[#a1a1aa]">{audit.summary}</p>}
          <p className="text-[#71717a]">
            {rows.length} documented checks
            {audit.auditorName ? ` · ${audit.auditorName}` : ""}
            {audit.uploadedAt ? ` · ${audit.uploadedAt}` : ""}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <a
            href={`/api/projects/${projectSlug}/audit-export?format=xlsx`}
            className="tf-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" />
            Download .XLSX
          </a>
          <a
            href={`/api/projects/${projectSlug}/audit-export?format=csv`}
            className="tf-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
          >
            Export .CSV
          </a>
        </div>
      </div>

      {rows.length > 0 && (
        <div className="no-print flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter audit checks..."
              className="w-full rounded-lg border border-[#262626] bg-[#161616] py-2 pl-8 pr-3 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:border-[#0077ff] focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by audit status"
            className="rounded-lg border border-[#262626] bg-[#161616] px-3 py-2 text-xs text-[#fafafa] focus:border-[#0077ff] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="Fixed">Fixed</option>
            <option value="Improved">Improved</option>
            <option value="Passed">Passed</option>
            <option value="Monitoring">Monitoring</option>
          </select>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#262626] bg-[#161616] p-8 text-center text-sm text-[#71717a]">
          {rows.length === 0
            ? "No Tech Audit rows uploaded yet."
            : "No matching audit rows."}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#161616]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#262626] bg-[#141414] text-[#71717a]">
                  <th className="px-4 py-3 font-medium">#</th>
                  <th className="px-4 py-3 font-medium">Area</th>
                  <th className="px-4 py-3 font-medium">Audit Item</th>
                  <th className="px-4 py-3 font-medium">Priority</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Before</th>
                  <th className="px-4 py-3 font-medium">After</th>
                  <th className="px-4 py-3 font-medium">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262626]">
                {filtered.map((row, idx) => (
                  <tr key={row.id || idx} className="align-top hover:bg-[#1a1a1a]">
                    <td className="px-4 py-3 font-mono text-[#71717a]">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#fafafa] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="px-4 py-3 text-[#e4e4e7] max-w-[220px]">
                      {row.auditItem}
                    </td>
                    <td className="px-4 py-3 text-[#a1a1aa]">{row.priority}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`font-medium ${
                          row.status === "Monitoring"
                            ? "text-amber-400"
                            : "text-emerald-400"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#a1a1aa] max-w-[210px]">
                      {row.beforeState}
                    </td>
                    <td className="px-4 py-3 text-[#e4e4e7] max-w-[210px]">
                      {row.afterState}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#fafafa] whitespace-nowrap">
                      {row.impact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
