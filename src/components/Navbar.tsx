"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LayoutSwitcher, type PortfolioLayoutMode } from "./LayoutSwitcher";

export type { PortfolioLayoutMode };

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

export function Navbar({
  active = "portfolio",
  layoutMode,
  onLayoutChange,
}: {
  active?: "portfolio" | "admin";
  layoutMode?: PortfolioLayoutMode;
  onLayoutChange?: (mode: PortfolioLayoutMode) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#262626] bg-[#101010]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center">
            <img
              src="/images/techforbs-logo-white.png"
              alt="TechForbs"
              className="h-6 w-auto object-contain"
            />
          </Link>
          <span className="hidden sm:inline-block border-l border-[#2e2e2e] pl-3 text-xs font-medium text-[#a1a1aa]">
            Portfolio
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-[#a1a1aa]">
          <Link
            href="/"
            className={`transition-colors hover:text-[#fafafa] ${
              active === "portfolio" ? "text-[#fafafa] font-medium" : ""
            }`}
          >
            Projects
          </Link>
          <a
            href={`${MAIN_SITE_URL}/#solutions-section`}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#fafafa]"
          >
            Services
          </a>
          <a
            href={MAIN_SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#fafafa]"
          >
            TechForbs <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/admin"
            className={`transition-colors hover:text-[#fafafa] ${
              active === "admin" ? "text-[#fafafa] font-medium" : ""
            }`}
          >
            Admin
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {onLayoutChange && layoutMode && (
            <LayoutSwitcher
              layoutMode={layoutMode}
              onLayoutChange={onLayoutChange}
              variant="dark"
            />
          )}

          <a
            href={`${MAIN_SITE_URL}/#contact-section`}
            target="_blank"
            rel="noreferrer"
            className="tf-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2e2e2e] text-[#fafafa]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#262626] bg-[#161616] px-5 py-4 space-y-3 text-sm">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-[#fafafa]"
          >
            Projects
          </Link>
          <a
            href={MAIN_SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="block py-1.5 text-[#a1a1aa]"
          >
            TechForbs Main Site
          </a>
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-[#a1a1aa]"
          >
            Admin CMS
          </Link>
          {onLayoutChange && layoutMode && (
            <div className="pt-2 border-t border-[#262626]">
              <LayoutSwitcher
                layoutMode={layoutMode}
                onLayoutChange={(m) => {
                  onLayoutChange(m);
                  setMobileOpen(false);
                }}
                variant="dark"
              />
            </div>
          )}
          <a
            href={`${MAIN_SITE_URL}/#contact-section`}
            target="_blank"
            rel="noreferrer"
            className="tf-btn-primary mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
