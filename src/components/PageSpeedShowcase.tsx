"use client";

import React, { useState } from "react";
import { Columns2, MoveHorizontal } from "lucide-react";
import type { PageSpeedComparison } from "@/lib/types";

function scoreColor(score: number): string {
  if (score >= 90) return "#0cce6b";
  if (score >= 50) return "#ffa400";
  return "#ff4e42";
}

function ScoreRing({ score, label }: { score: number; label: string }) {
  const r = 30;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative h-16 w-16">
        <svg viewBox="0 0 74 74" className="h-full w-full -rotate-90">
          <circle
            cx="37"
            cy="37"
            r={r}
            fill="none"
            stroke="#262626"
            strokeWidth="5"
          />
          <circle
            cx="37"
            cy="37"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - pct)}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-base font-bold" style={{ color }}>
            {score}
          </span>
        </div>
      </div>
      <span className="text-[11px] text-[#a1a1aa]">{label}</span>
    </div>
  );
}

export function PageSpeedShowcase({
  pagespeed,
}: {
  pagespeed: PageSpeedComparison;
}) {
  const [viewMode, setViewMode] = useState<"side-by-side" | "slider">("side-by-side");
  const [sliderPos, setSliderPos] = useState(50);

  const before = pagespeed.before;
  const after = pagespeed.after;
  const perfGain = (after?.performance || 0) - (before?.performance || 0);
  const hasBothShots = Boolean(before?.screenshotUrl && after?.screenshotUrl);

  const vitalsRows = [
    { metric: "Performance Score", before: `${before.performance}/100`, after: `${after.performance}/100` },
    { metric: "Largest Contentful Paint (LCP)", before: before.lcp, after: after.lcp },
    { metric: "First Contentful Paint (FCP)", before: before.fcp, after: after.fcp },
    { metric: "Cumulative Layout Shift (CLS)", before: before.cls, after: after.cls },
    { metric: "Interaction to Next Paint (INP)", before: before.inp, after: after.inp },
    { metric: "Time to First Byte (TTFB)", before: before.ttfb, after: after.ttfb },
    { metric: "Speed Index", before: before.speedIndex, after: after.speedIndex },
  ];

  return (
    <div className="space-y-6">
      {/* Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] pb-4 text-xs text-[#a1a1aa]">
        <div>
          <span>
            Tested URL:{" "}
            <span className="text-[#fafafa]">{pagespeed.testedUrl || "—"}</span>
          </span>
          <span className="mx-2 text-[#3f3f46]">|</span>
          <span>{pagespeed.deviceTested}</span>
          {pagespeed.auditDate && (
            <>
              <span className="mx-2 text-[#3f3f46]">|</span>
              <span>{pagespeed.auditDate}</span>
            </>
          )}
        </div>
        <span className="font-medium text-[#fafafa]">
          Performance gain:{" "}
          <span className="text-emerald-400">
            {before.performance} → {after.performance} ({perfGain >= 0 ? `+${perfGain}` : perfGain} pts)
          </span>
        </span>
      </div>

      {/* Before / After Score Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#262626] bg-[#161616] p-5">
          <div className="mb-4 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#fafafa]">Before Optimization</span>
            <span className="text-[#71717a]">{pagespeed.deviceTested}</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <ScoreRing score={before.performance} label="Performance" />
            <ScoreRing score={before.accessibility} label="Accessibility" />
            <ScoreRing score={before.bestPractices} label="Best Practices" />
            <ScoreRing score={before.seo} label="SEO" />
          </div>
        </div>

        <div className="rounded-xl border border-[#262626] bg-[#161616] p-5">
          <div className="mb-4 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#fafafa]">After Optimization</span>
            <span className="text-emerald-400 font-medium">Verified</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <ScoreRing score={after.performance} label="Performance" />
            <ScoreRing score={after.accessibility} label="Accessibility" />
            <ScoreRing score={after.bestPractices} label="Best Practices" />
            <ScoreRing score={after.seo} label="SEO" />
          </div>
        </div>
      </div>

      {pagespeed.summaryNotes && (
        <p className="text-sm text-[#a1a1aa]">{pagespeed.summaryNotes}</p>
      )}

      {/* Screenshots */}
      {(before.screenshotUrl || after.screenshotUrl) && (
        <div className="space-y-3 rounded-xl border border-[#262626] bg-[#161616] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-sm font-semibold text-[#fafafa]">
              PageSpeed Insights Screenshots
            </h4>

            {hasBothShots && (
              <div className="no-print inline-flex rounded-lg border border-[#262626] bg-[#101010] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setViewMode("side-by-side")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
                    viewMode === "side-by-side"
                      ? "bg-[#262626] text-[#fafafa]"
                      : "text-[#a1a1aa] hover:text-[#fafafa]"
                  }`}
                >
                  <Columns2 className="h-3.5 w-3.5" />
                  Side-by-Side
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("slider")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
                    viewMode === "slider"
                      ? "bg-[#262626] text-[#fafafa]"
                      : "text-[#a1a1aa] hover:text-[#fafafa]"
                  }`}
                >
                  <MoveHorizontal className="h-3.5 w-3.5" />
                  Slider
                </button>
              </div>
            )}
          </div>

          {viewMode === "slider" && hasBothShots ? (
            <div className="relative aspect-[1100/680] w-full overflow-hidden rounded-lg border border-[#262626] bg-[#101010] select-none">
              <img
                src={after.screenshotUrl}
                alt="PageSpeed Insights After"
                className="absolute inset-0 h-full w-full object-contain"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={before.screenshotUrl}
                  alt="PageSpeed Insights Before"
                  className="h-full w-full object-contain"
                />
              </div>
              <div
                className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#fafafa]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#3f3f46] bg-[#101010] text-[#fafafa]">
                  <MoveHorizontal className="h-3.5 w-3.5" />
                </div>
              </div>
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="PageSpeed comparison slider"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {before.screenshotUrl && (
                <div className="overflow-hidden rounded-lg border border-[#262626] bg-[#101010]">
                  <div className="border-b border-[#262626] px-3.5 py-2 text-xs font-medium text-[#a1a1aa]">
                    Before · {before.performance}/100
                  </div>
                  <img
                    src={before.screenshotUrl}
                    alt="PageSpeed Before"
                    className="w-full object-contain"
                  />
                </div>
              )}
              {after.screenshotUrl && (
                <div className="overflow-hidden rounded-lg border border-[#262626] bg-[#101010]">
                  <div className="border-b border-[#262626] px-3.5 py-2 text-xs font-medium text-emerald-400">
                    After · {after.performance}/100
                  </div>
                  <img
                    src={after.screenshotUrl}
                    alt="PageSpeed After"
                    className="w-full object-contain"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Clean Vitals Table */}
      <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#161616]">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#262626] text-xs font-medium text-[#71717a]">
              <th className="px-4 py-3">Core Web Vital / Metric</th>
              <th className="px-4 py-3">Before</th>
              <th className="px-4 py-3">After</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {vitalsRows.map((row) => (
              <tr key={row.metric}>
                <td className="px-4 py-3 text-[#fafafa]">{row.metric}</td>
                <td className="px-4 py-3 font-mono text-[#a1a1aa]">{row.before}</td>
                <td className="px-4 py-3 font-mono font-medium text-emerald-400">
                  {row.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
