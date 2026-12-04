import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  Plus_Jakarta_Sans,
  Sora,
  Syne,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://portfolio.techforbs.com";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "TechForbs Portfolio | Case Studies, Audits & Engineering Showcase",
    template: "%s | TechForbs Portfolio",
  },
  description:
    "Explore TechForbs client case studies across Shopify Plus, WordPress & WooCommerce, Custom Web Apps, AI Automation, and Core Web Vitals optimization — complete with problem statements, galleries, PageSpeed Before/After proof, and technical audit documentation.",
  keywords: [
    "TechForbs Portfolio",
    "Shopify Plus Case Studies",
    "Enterprise Web Development Portfolio",
    "Core Web Vitals Case Studies",
    "WordPress WooCommerce Agency",
    "AI Automation Case Studies",
  ],
  openGraph: {
    title: "TechForbs Portfolio | Client Systems & Performance Showcase",
    description:
      "All TechForbs client projects under one hood — categorized case studies, photo galleries, PageSpeed Insights Before/After proof, and technical audit spreadsheets.",
    url: appUrl,
    siteName: "TechForbs Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${jakarta.variable} ${instrumentSerif.variable} ${syne.variable}`}
    >
      <body className="min-h-screen bg-[#101010] text-white antialiased selection:bg-[#0077ff]/30">
        {children}
      </body>
    </html>
  );
}
