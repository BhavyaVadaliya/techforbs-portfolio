"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Palette } from "lucide-react";

export type PortfolioLayoutMode =
  | "dark"
  | "editorial"
  | "techforbs"
  | "studio"
  | "showcase"
  | "kinetic"
  | "bento"
  | "deck"
  | "timeline"
  | "atlas"
  | "broadsheet"
  | "canvas"
  | "command"
  | "atelier"
  | "monolith"
  | "vanguard"
  | "chronicle";

export const LAYOUT_OPTIONS: {
  id: PortfolioLayoutMode;
  label: string;
  hint: string;
}[] = [
  { id: "vanguard", label: "Vanguard Cinema", hint: "Horizontal stage & 50/50 lock" },
  { id: "chronicle", label: "Chronicle Folio", hint: "Pine, parchment & Roman accordion" },
  { id: "atelier", label: "Atelier Award", hint: "Serif + floating cursor preview" },
  { id: "monolith", label: "Monolith Brutal", hint: "Sandstone, lime & ink-flip grid" },
  { id: "canvas", label: "Canvas Lookbook", hint: "Warm ivory & bright visual cards" },
  { id: "command", label: "Command Workspace", hint: "Quick-peek drawer & / search" },
  { id: "atlas", label: "Atlas Split", hint: "Split-viewport stage & paper band" },
  { id: "broadsheet", label: "Swiss Broadsheet", hint: "Warm charcoal, copper & 1px rules" },
  { id: "deck", label: "Sticky Deck", hint: "Stacked scroll cards & counters" },
  { id: "timeline", label: "Timeline Spine", hint: "Scroll-drawn spine & parallax" },
  { id: "kinetic", label: "Kinetic Zig-Zag", hint: "Scroll reveal & sticky media" },
  { id: "bento", label: "Bento Scroll-Spy", hint: "Mosaic tiles & chapter rail" },
  { id: "showcase", label: "Showcase", hint: "Visual-first large cards" },
  { id: "studio", label: "Studio Ledger", hint: "Hairline table & tabbed dossier" },
  { id: "techforbs", label: "TechForbs Theme", hint: "Official site diagonal style" },
  { id: "editorial", label: "Light Editorial", hint: "Minimal white publication" },
  { id: "dark", label: "Minimal Dark", hint: "Clean charcoal 2-column grid" },
];

export function LayoutSwitcher({
  layoutMode,
  onLayoutChange,
  variant = "dark",
}: {
  layoutMode: PortfolioLayoutMode;
  onLayoutChange: (mode: PortfolioLayoutMode) => void;
  variant?: "dark" | "light";
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const current =
    LAYOUT_OPTIONS.find((o) => o.id === layoutMode) || LAYOUT_OPTIONS[0];

  const isLight = variant === "light";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch portfolio layout"
        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
          isLight
            ? "border-[#E5E7EB] bg-[#F8F9FA] text-[#111315] hover:border-[#111315]"
            : "border-white/15 bg-white/[0.05] text-white/90 hover:border-white/35"
        }`}
      >
        <Palette className="h-3.5 w-3.5 opacity-75" />
        <span className="hidden sm:inline opacity-65">Design:</span>
        <span className="font-semibold">{current.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-65 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute right-0 mt-2 max-h-[75vh] w-68 overflow-y-auto rounded-xl border p-1.5 shadow-2xl z-[70] ${
            isLight
              ? "border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
              : "border-white/15 bg-[#141418] text-white"
          }`}
        >
          <p
            className={`px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
              isLight ? "text-[#525866]" : "text-white/45"
            }`}
          >
            Select Design ({LAYOUT_OPTIONS.length})
          </p>
          <div className="space-y-0.5">
            {LAYOUT_OPTIONS.map((opt) => {
              const selected = opt.id === layoutMode;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onLayoutChange(opt.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${
                    selected
                      ? isLight
                        ? "bg-[#EFF6FF] text-[#1D4ED8]"
                        : "bg-[#0077ff]/20 text-white"
                      : isLight
                      ? "hover:bg-[#F8F9FA] text-[#111315]"
                      : "hover:bg-white/[0.06] text-white/80"
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold">{opt.label}</p>
                    <p
                      className={`text-[11px] ${
                        isLight ? "text-[#525866]" : "text-white/50"
                      }`}
                    >
                      {opt.hint}
                    </p>
                  </div>
                  {selected && (
                    <Check
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isLight ? "text-[#1D4ED8]" : "text-[#00e5ff]"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
