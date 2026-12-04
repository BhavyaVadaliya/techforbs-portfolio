import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://techforbs.vercel.app";

export function Footer() {
  return (
    <footer className="no-print border-t border-[#262626] bg-[#101010]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <img
              src="/images/techforbs-logo-white.png"
              alt="TechForbs"
              className="h-6 w-auto object-contain"
            />
            <p className="max-w-sm text-sm leading-relaxed text-[#a1a1aa]">
              TechForbs Services Pvt. Ltd. — Shopify Plus, WordPress &amp;
              WooCommerce, Custom Web Apps, and AI Automation.
            </p>
            <p className="text-xs text-[#71717a]">
              US · UK · Canada · Australia · Europe
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#71717a]">
              Portfolio
            </p>
            <ul className="space-y-2 text-[#a1a1aa]">
              <li>
                <Link href="/" className="hover:text-[#fafafa]">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#fafafa]">
                  Admin CMS
                </Link>
              </li>
              <li>
                <a
                  href={MAIN_SITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#fafafa]"
                >
                  TechForbs Main Site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm text-[#a1a1aa]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#71717a]">
              Contact
            </p>
            <p>
              E-1219, Ganesh Glory 11, S.G. Highway, Ahmedabad, Gujarat 382470
            </p>
            <p>
              <a href="tel:+919714019476" className="hover:text-[#fafafa]">
                +91 971 401 9476
              </a>{" "}
              ·{" "}
              <a href="mailto:info@techforbs.com" className="hover:text-[#fafafa]">
                info@techforbs.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#262626] pt-6 text-xs text-[#71717a] sm:flex-row">
          <p>© 2026 TechForbs Services Pvt. Ltd. All rights reserved.</p>
          <p>portfolio.techforbs.com</p>
        </div>
      </div>
    </footer>
  );
}
