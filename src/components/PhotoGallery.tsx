"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryItem } from "@/lib/types";

export function PhotoGallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<"all" | "desktop" | "mobile" | "architecture">(
    "all"
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.device === filter);
  }, [items, filter]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));
  const current = filtered[safeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % filtered.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, filtered.length]);

  if (!items || items.length === 0) {
    return (
      <div className="rounded-xl border border-[#262626] bg-[#161616] p-8 text-center text-sm text-[#71717a]">
        No gallery screenshots uploaded yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { key: "all", label: `All (${items.length})` },
              { key: "desktop", label: "Desktop" },
              { key: "mobile", label: "Mobile" },
              { key: "architecture", label: "Architecture" },
            ] as const
          ).map((tab) => {
            const count =
              tab.key === "all"
                ? items.length
                : items.filter((x) => x.device === tab.key).length;
            if (tab.key !== "all" && count === 0) return null;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  setActiveIndex(0);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.key
                    ? "bg-[#fafafa] text-[#101010]"
                    : "bg-[#1c1c1c] text-[#a1a1aa] hover:text-[#fafafa]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#161616] px-3 py-1.5 text-xs font-medium text-[#a1a1aa] hover:text-[#fafafa]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          Expand
        </button>
      </div>

      {current && (
        <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#161616]">
          <div className="relative aspect-[16/9] w-full bg-[#121212]">
            <img
              src={current.url}
              alt={current.caption}
              onClick={() => setLightboxOpen(true)}
              className="h-full w-full cursor-zoom-in object-contain"
            />
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex((safeIndex - 1 + filtered.length) % filtered.length)
                  }
                  className="no-print absolute left-3 top-1/2 -translate-y-1/2 rounded-lg border border-[#2e2e2e] bg-[#101010]/85 p-2 text-[#fafafa] hover:bg-[#1c1c1c]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setActiveIndex((safeIndex + 1) % filtered.length)}
                  className="no-print absolute right-3 top-1/2 -translate-y-1/2 rounded-lg border border-[#2e2e2e] bg-[#101010]/85 p-2 text-[#fafafa] hover:bg-[#1c1c1c]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[#262626] px-4 py-3 text-xs">
            <p className="text-[#e4e4e7]">{current.caption}</p>
            <span className="text-[#71717a] shrink-0">
              {safeIndex + 1} / {filtered.length}
            </span>
          </div>
        </div>
      )}

      {filtered.length > 1 && (
        <div className="no-print grid grid-cols-3 gap-3 sm:grid-cols-6">
          {filtered.map((item, idx) => (
            <button
              key={item.id || idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`overflow-hidden rounded-lg border transition-opacity ${
                idx === safeIndex
                  ? "border-[#0077ff] opacity-100"
                  : "border-[#262626] opacity-60 hover:opacity-100"
              }`}
            >
              <div className="aspect-[16/10] bg-[#121212]">
                <img
                  src={item.url}
                  alt={item.caption}
                  className="h-full w-full object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && current && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 p-4 md:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-[#fafafa]">
              {current.caption}{" "}
              <span className="ml-2 text-xs text-[#71717a]">
                ({safeIndex + 1}/{filtered.length})
              </span>
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="rounded-lg border border-[#2e2e2e] bg-[#161616] p-2 text-[#fafafa]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.url}
              alt={current.caption}
              className="max-h-[80vh] max-w-full rounded-lg border border-[#262626] object-contain"
            />
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((safeIndex - 1 + filtered.length) % filtered.length)
                  }
                  className="absolute left-2 rounded-lg border border-[#2e2e2e] bg-[#161616] p-2.5 text-[#fafafa]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((safeIndex + 1) % filtered.length)}
                  className="absolute right-2 rounded-lg border border-[#2e2e2e] bg-[#161616] p-2.5 text-[#fafafa]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          <p className="text-center text-xs text-[#71717a]">
            Arrow keys to navigate · Esc to close
          </p>
        </div>
      )}
    </div>
  );
}
