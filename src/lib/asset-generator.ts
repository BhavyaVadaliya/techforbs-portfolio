import fs from "node:fs";
import path from "node:path";
import type { PageSpeedMetrics } from "./types";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generateGallerySvgAsset(params: {
  fileName: string;
  title: string;
  subtitle: string;
  badge: string;
  accent: string;
  device: "desktop" | "mobile" | "architecture";
  metrics: { label: string; value: string }[];
  stack: string[];
}): string {
  const publicUrl = `/uploads/galleries/${params.fileName}`;
  if (process.env.VERCEL) return publicUrl;

  const dir = path.join(process.cwd(), "public", "uploads", "galleries");
  const filePath = path.join(dir, params.fileName);
  if (fs.existsSync(filePath)) return publicUrl;
  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  } catch {
    return publicUrl;
  }
  const accent = params.accent || "#0077ff";
  const m0 = params.metrics[0] || { label: "Conversion", value: "+42%" };
  const m1 = params.metrics[1] || { label: "Lighthouse", value: "96/100" };
  const m2 = params.metrics[2] || { label: "Latency", value: "140ms" };

  let innerView = "";
  if (params.device === "desktop") {
    innerView = `
      <!-- Soft Stage Backdrop -->
      <rect x="0" y="0" width="1200" height="720" fill="url(#stageBg)"/>

      <!-- Elevated Crisp Light/Dark Hybrid App Window -->
      <rect x="72" y="54" width="1056" height="612" rx="18" fill="#ffffff" stroke="rgba(15,23,42,0.12)" stroke-width="1.5"/>
      <!-- Top App Bar -->
      <rect x="72" y="54" width="1056" height="48" rx="18" fill="#f8fafc"/>
      <rect x="72" y="84" width="1056" height="18" fill="#f8fafc"/>
      <line x1="72" y1="102" x2="1128" y2="102" stroke="#e2e8f0"/>
      <circle cx="104" cy="78" r="5.5" fill="#cbd5e1"/>
      <circle cx="122" cy="78" r="5.5" fill="#cbd5e1"/>
      <circle cx="140" cy="78" r="5.5" fill="#cbd5e1"/>
      <rect x="370" y="66" width="460" height="24" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="600" y="82" fill="#64748b" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">${escapeXml(params.badge)}</text>

      <!-- Left App Content Hero -->
      <rect x="116" y="138" width="142" height="24" rx="12" fill="${accent}18"/>
      <text x="187" y="154" fill="${accent}" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" text-anchor="middle">${escapeXml(params.badge.slice(0, 20).toUpperCase())}</text>
      <text x="116" y="202" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="30" font-weight="700">${escapeXml(params.title.slice(0, 32))}</text>
      <text x="116" y="234" fill="#475569" font-family="Inter, sans-serif" font-size="14">${escapeXml(params.subtitle.slice(0, 58))}</text>

      <rect x="116" y="264" width="150" height="38" rx="8" fill="${accent}"/>
      <text x="191" y="288" fill="#ffffff" font-family="Inter, sans-serif" font-size="12.5" font-weight="600" text-anchor="middle">Explore Build</text>
      <rect x="280" y="264" width="136" height="38" rx="8" fill="#f1f5f9"/>
      <text x="348" y="288" fill="#0f172a" font-family="Inter, sans-serif" font-size="12.5" font-weight="600" text-anchor="middle">View Metrics</text>

      <!-- Right Visual Analytics Card -->
      <rect x="684" y="138" width="400" height="232" rx="14" fill="#0f172a"/>
      <text x="712" y="172" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11" font-weight="600">PRODUCTION TELEMETRY</text>
      <path d="M 714 270 C 765 258, 795 215, 848 228 C 905 242, 955 178, 1052 168" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="1052" cy="168" r="5" fill="#ffffff" stroke="${accent}" stroke-width="2.5"/>
      <rect x="712" y="294" width="164" height="54" rx="8" fill="#1e293b"/>
      <text x="726" y="316" fill="#94a3b8" font-family="Inter, sans-serif" font-size="10">${escapeXml(m0.label)}</text>
      <text x="726" y="338" fill="#ffffff" font-family="Sora, Inter, sans-serif" font-size="18" font-weight="700">${escapeXml(m0.value)}</text>
      <rect x="892" y="294" width="164" height="54" rx="8" fill="#1e293b"/>
      <text x="906" y="316" fill="#94a3b8" font-family="Inter, sans-serif" font-size="10">${escapeXml(m1.label)}</text>
      <text x="906" y="338" fill="#34d399" font-family="Sora, Inter, sans-serif" font-size="18" font-weight="700">${escapeXml(m1.value)}</text>

      <!-- Bottom 3 Realistic UI Feature Tiles -->
      <rect x="116" y="406" width="308" height="218" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="140" y="430" width="36" height="36" rx="8" fill="${accent}1c"/>
      <text x="158" y="453" fill="${accent}" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle">01</text>
      <text x="140" y="498" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="22" font-weight="700">${escapeXml(m0.value)}</text>
      <text x="140" y="524" fill="#475569" font-family="Inter, sans-serif" font-size="13">${escapeXml(m0.label)}</text>
      <line x1="140" y1="556" x2="400" y2="556" stroke="#e2e8f0"/>
      <text x="140" y="588" fill="#64748b" font-family="Inter, sans-serif" font-size="11.5">${escapeXml(params.stack.slice(0, 2).join(" · "))}</text>

      <rect x="446" y="406" width="308" height="218" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="470" y="430" width="36" height="36" rx="8" fill="#10b9811c"/>
      <text x="488" y="453" fill="#059669" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle">02</text>
      <text x="470" y="498" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="22" font-weight="700">${escapeXml(m1.value)}</text>
      <text x="470" y="524" fill="#475569" font-family="Inter, sans-serif" font-size="13">${escapeXml(m1.label)}</text>
      <line x1="470" y1="556" x2="730" y2="556" stroke="#e2e8f0"/>
      <text x="470" y="588" fill="#64748b" font-family="Inter, sans-serif" font-size="11.5">${escapeXml(params.stack.slice(2, 4).join(" · ") || "Edge CDN")}</text>

      <rect x="776" y="406" width="308" height="218" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="800" y="430" width="36" height="36" rx="8" fill="${accent}1c"/>
      <text x="818" y="453" fill="${accent}" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle">03</text>
      <text x="800" y="498" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="22" font-weight="700">${escapeXml(m2.value)}</text>
      <text x="800" y="524" fill="#475569" font-family="Inter, sans-serif" font-size="13">${escapeXml(m2.label)}</text>
      <line x1="800" y1="556" x2="1060" y2="556" stroke="#e2e8f0"/>
      <text x="800" y="588" fill="#64748b" font-family="Inter, sans-serif" font-size="11.5">Verified Core Web Vitals</text>
    `;
  } else if (params.device === "mobile") {
    innerView = `
      <rect x="0" y="0" width="1200" height="720" fill="url(#stageBg)"/>
      <rect x="240" y="60" width="310" height="600" rx="34" fill="#ffffff" stroke="rgba(15,23,42,0.16)" stroke-width="2"/>
      <rect x="345" y="76" width="100" height="16" rx="8" fill="#e2e8f0"/>
      <text x="268" y="132" fill="${accent}" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">MOBILE STOREFRONT</text>
      <text x="268" y="168" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="20" font-weight="700">${escapeXml(params.title.slice(0, 20))}</text>
      <rect x="268" y="198" width="254" height="106" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="286" y="230" fill="#64748b" font-family="Inter, sans-serif" font-size="11">${escapeXml(m0.label)}</text>
      <text x="286" y="272" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="28" font-weight="700">${escapeXml(m0.value)}</text>
      <rect x="268" y="322" width="254" height="106" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="286" y="354" fill="#64748b" font-family="Inter, sans-serif" font-size="11">${escapeXml(m1.label)}</text>
      <text x="286" y="396" fill="#059669" font-family="Sora, Inter, sans-serif" font-size="28" font-weight="700">${escapeXml(m1.value)}</text>
      <rect x="268" y="452" width="254" height="46" rx="10" fill="${accent}"/>
      <text x="395" y="480" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="600" text-anchor="middle">Fast Mobile Checkout</text>

      <rect x="650" y="60" width="310" height="600" rx="34" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
      <rect x="755" y="76" width="100" height="16" rx="8" fill="#1e293b"/>
      <text x="678" y="132" fill="#34d399" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">CORE WEB VITALS</text>
      <text x="678" y="168" fill="#ffffff" font-family="Sora, Inter, sans-serif" font-size="20" font-weight="700">Responsive UI</text>
      <rect x="678" y="198" width="254" height="130" rx="12" fill="#1e293b"/>
      <text x="696" y="234" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="600">${escapeXml(params.stack.slice(0, 2).join(" + "))}</text>
      <text x="696" y="266" fill="#94a3b8" font-family="Inter, sans-serif" font-size="12">Zero layout shift</text>
      <text x="696" y="298" fill="#34d399" font-family="Inter, sans-serif" font-size="12" font-weight="600">Mobile 4G Verified</text>
      <rect x="678" y="348" width="254" height="106" rx="12" fill="#1e293b"/>
      <text x="696" y="380" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">${escapeXml(m2.label)}</text>
      <text x="696" y="422" fill="#ffffff" font-family="Sora, Inter, sans-serif" font-size="28" font-weight="700">${escapeXml(m2.value)}</text>
    `;
  } else {
    innerView = `
      <rect x="0" y="0" width="1200" height="720" fill="url(#stageBg)"/>
      <rect x="76" y="68" width="1048" height="584" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="122" y="124" fill="${accent}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.5">SYSTEM ARCHITECTURE</text>
      <text x="122" y="162" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="28" font-weight="700">${escapeXml(params.title)}</text>

      <rect x="122" y="226" width="250" height="132" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="247" y="272" fill="#64748b" font-family="Inter, sans-serif" font-size="11" font-weight="600" text-anchor="middle">EDGE / CLIENT</text>
      <text x="247" y="302" fill="#0f172a" font-family="Inter, sans-serif" font-size="16" font-weight="700" text-anchor="middle">${escapeXml(params.stack[0] || "Frontend")}</text>
      <text x="247" y="328" fill="#64748b" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">CDN &amp; Asset Pipeline</text>

      <line x1="372" y1="292" x2="472" y2="292" stroke="${accent}" stroke-width="2.5"/>
      <polygon points="472,286 484,292 472,298" fill="${accent}"/>

      <rect x="484" y="226" width="250" height="132" rx="12" fill="#0f172a"/>
      <text x="609" y="272" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11" font-weight="600" text-anchor="middle">APPLICATION CORE</text>
      <text x="609" y="302" fill="#ffffff" font-family="Inter, sans-serif" font-size="16" font-weight="700" text-anchor="middle">${escapeXml(params.stack[1] || "Core API")}</text>
      <text x="609" y="328" fill="#94a3b8" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">Business Engine</text>

      <line x1="734" y1="292" x2="834" y2="292" stroke="${accent}" stroke-width="2.5"/>
      <polygon points="834,286 846,292 834,298" fill="${accent}"/>

      <rect x="846" y="226" width="232" height="132" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="962" y="272" fill="#64748b" font-family="Inter, sans-serif" font-size="11" font-weight="600" text-anchor="middle">DATA &amp; SYNC</text>
      <text x="962" y="302" fill="#0f172a" font-family="Inter, sans-serif" font-size="16" font-weight="700" text-anchor="middle">${escapeXml(params.stack[2] || "ERP / Cache")}</text>
      <text x="962" y="328" fill="#64748b" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">Webhooks &amp; Persistence</text>

      <rect x="122" y="416" width="956" height="168" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="156" y="458" fill="#64748b" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">VERIFIED PRODUCTION OUTCOMES</text>
      <text x="156" y="514" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="30" font-weight="700">${escapeXml(m0.value)}</text>
      <text x="156" y="546" fill="#475569" font-family="Inter, sans-serif" font-size="13">${escapeXml(m0.label)}</text>
      <text x="480" y="514" fill="#059669" font-family="Sora, Inter, sans-serif" font-size="30" font-weight="700">${escapeXml(m1.value)}</text>
      <text x="480" y="546" fill="#475569" font-family="Inter, sans-serif" font-size="13">${escapeXml(m1.label)}</text>
      <text x="800" y="514" fill="${accent}" font-family="Sora, Inter, sans-serif" font-size="30" font-weight="700">${escapeXml(m2.value)}</text>
      <text x="800" y="546" fill="#475569" font-family="Inter, sans-serif" font-size="13">${escapeXml(m2.label)}</text>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720">
  <defs>
    <linearGradient id="stageBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
  </defs>
  ${innerView}
</svg>`;

  try {
    fs.writeFileSync(filePath, svg, "utf8");
  } catch {
    // Read-only filesystem fallback (assets are already committed in public/uploads)
  }
  return `/uploads/galleries/${params.fileName}`;
}

function gaugeColor(score: number): string {
  if (score >= 90) return "#0cce6b";
  if (score >= 50) return "#ffa400";
  return "#ff4e42";
}

function gaugeRing(cx: number, cy: number, score: number, label: string): string {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(100, score)) / 100);
  const color = gaugeColor(score);
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="7"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="7"
      stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
      stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})"/>
    <text x="${cx}" y="${cy + 9}" fill="${color}" font-family="Sora, Inter, sans-serif" font-size="25" font-weight="700" text-anchor="middle">${score}</text>
    <text x="${cx}" y="${cy + 68}" fill="#334155" font-family="Inter, sans-serif" font-size="13" font-weight="600" text-anchor="middle">${escapeXml(label)}</text>
  `;
}

export function generatePageSpeedScreenshotSvg(params: {
  fileName: string;
  phase: "BEFORE" | "AFTER";
  testedUrl: string;
  device: string;
  metrics: PageSpeedMetrics;
}): string {
  const publicUrl = `/uploads/pagespeed/${params.fileName}`;
  if (process.env.VERCEL) return publicUrl;

  const dir = path.join(process.cwd(), "public", "uploads", "pagespeed");
  const filePath = path.join(dir, params.fileName);
  if (fs.existsSync(filePath)) return publicUrl;
  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  } catch {
    return publicUrl;
  }

  const isAfter = params.phase === "AFTER";
  const statusText = isAfter ? "#059669" : "#dc2626";
  const statusBg = isAfter ? "#dcfce7" : "#fee2e2";
  const statusLabel = isAfter ? "AFTER OPTIMIZATION" : "BEFORE OPTIMIZATION";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="680" viewBox="0 0 1100 680">
  <rect width="1100" height="680" rx="12" fill="#ffffff"/>
  <rect x="0" y="0" width="1100" height="64" fill="#f8fafc"/>
  <line x1="0" y1="64" x2="1100" y2="64" stroke="#e2e8f0"/>
  <text x="36" y="39" fill="#0f172a" font-family="Inter, sans-serif" font-size="16" font-weight="700">PageSpeed Insights</text>
  <rect x="220" y="16" width="520" height="32" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="236" y="37" fill="#475569" font-family="Inter, sans-serif" font-size="12">${escapeXml(params.testedUrl)}</text>
  <rect x="860" y="16" width="204" height="32" rx="6" fill="${statusBg}"/>
  <text x="962" y="36" fill="${statusText}" font-family="Inter, sans-serif" font-size="11" font-weight="700" text-anchor="middle">${statusLabel}</text>

  <text x="550" y="106" fill="#64748b" font-family="Inter, sans-serif" font-size="12" font-weight="600" text-anchor="middle">${escapeXml(params.device.toUpperCase())} LIGHTHOUSE AUDIT</text>

  ${gaugeRing(215, 190, params.metrics.performance, "Performance")}
  ${gaugeRing(438, 190, params.metrics.accessibility, "Accessibility")}
  ${gaugeRing(662, 190, params.metrics.bestPractices, "Best Practices")}
  ${gaugeRing(885, 190, params.metrics.seo, "SEO")}

  <rect x="44" y="324" width="1012" height="304" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="76" y="366" fill="#0f172a" font-family="Sora, Inter, sans-serif" font-size="15" font-weight="700">Core Web Vitals &amp; Metrics</text>

  <rect x="76" y="392" width="296" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="96" y="422" fill="#64748b" font-family="Inter, sans-serif" font-size="12">Largest Contentful Paint (LCP)</text>
  <text x="96" y="462" fill="${statusText}" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700">${escapeXml(params.metrics.lcp)}</text>

  <rect x="402" y="392" width="296" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="422" y="422" fill="#64748b" font-family="Inter, sans-serif" font-size="12">First Contentful Paint (FCP)</text>
  <text x="422" y="462" fill="${statusText}" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700">${escapeXml(params.metrics.fcp)}</text>

  <rect x="728" y="392" width="296" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="748" y="422" fill="#64748b" font-family="Inter, sans-serif" font-size="12">Cumulative Layout Shift (CLS)</text>
  <text x="748" y="462" fill="${statusText}" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700">${escapeXml(params.metrics.cls)}</text>

  <rect x="76" y="504" width="296" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="96" y="534" fill="#64748b" font-family="Inter, sans-serif" font-size="12">Interaction to Next Paint (INP)</text>
  <text x="96" y="574" fill="${statusText}" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700">${escapeXml(params.metrics.inp)}</text>

  <rect x="402" y="504" width="296" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="422" y="534" fill="#64748b" font-family="Inter, sans-serif" font-size="12">Time to First Byte (TTFB)</text>
  <text x="422" y="574" fill="${statusText}" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700">${escapeXml(params.metrics.ttfb)}</text>

  <rect x="728" y="504" width="296" height="92" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="748" y="534" fill="#64748b" font-family="Inter, sans-serif" font-size="12">Speed Index</text>
  <text x="748" y="574" fill="${statusText}" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700">${escapeXml(params.metrics.speedIndex)}</text>
</svg>`;

  try {
    fs.writeFileSync(filePath, svg, "utf8");
  } catch {
    // Read-only filesystem fallback
  }
  return `/uploads/pagespeed/${params.fileName}`;
}
