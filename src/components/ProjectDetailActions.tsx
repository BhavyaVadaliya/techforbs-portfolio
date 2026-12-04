"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Printer, Share2 } from "lucide-react";

export function ProjectDetailActions({ liveUrl }: { liveUrl?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="tf-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            Copied
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5 text-[#a1a1aa]" />
            Share
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="tf-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
      >
        <Printer className="h-3.5 w-3.5 text-[#a1a1aa]" />
        Print / PDF
      </button>

      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="tf-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          Visit Site
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}
