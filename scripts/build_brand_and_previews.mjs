/**
 * BUKAAN Brand Asset Suite & TOP 5 Theme Preview Generator
 * Generates precision vector SVGs + high-resolution transparent PNGs + social banners + theme preview cards.
 * Uses local Chrome via playwright-core for studio-grade anti-aliased rasterization.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "brand", "bukaan");
const LOGO_DIR = path.join(BRAND_DIR, "logo");
const ICON_DIR = path.join(BRAND_DIR, "icons");
const SOCIAL_DIR = path.join(BRAND_DIR, "social");
const DOCS_DIR = path.join(ROOT, "docs");
const PREVIEW_DIR = path.join(DOCS_DIR, "theme-previews");

for (const d of [LOGO_DIR, ICON_DIR, SOCIAL_DIR, PREVIEW_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}

/**
 * Precision 6-blade Camera Aperture "B" Mark (512x512 viewBox)
 * Faithfully matches the uploaded Bukaan emblem: bold slightly-italic capital "B"
 * built from 6 interlocking camera diaphragm blades forming a hexagonal aperture center.
 */
function buildMarkPaths(fillMode = "color") {
  let defs = "";
  let fills = [];

  if (fillMode === "color") {
    defs = `
      <linearGradient id="bkGradMain" x1="15%" y1="5%" x2="88%" y2="95%">
        <stop offset="0%" stop-color="#FFA52B"/>
        <stop offset="45%" stop-color="#FF6B1A"/>
        <stop offset="100%" stop-color="#E34308"/>
      </linearGradient>
      <linearGradient id="bkGradTopRight" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#FF9724"/>
        <stop offset="68%" stop-color="#F85A10"/>
        <stop offset="100%" stop-color="#C83405"/>
      </linearGradient>
      <linearGradient id="bkGradFold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#9A2603"/>
        <stop offset="100%" stop-color="#D9410A"/>
      </linearGradient>
      <linearGradient id="bkGradLower" x1="0%" y1="15%" x2="100%" y2="95%">
        <stop offset="0%" stop-color="#FF7F1F"/>
        <stop offset="60%" stop-color="#F7550F"/>
        <stop offset="100%" stop-color="#D83B07"/>
      </linearGradient>
    `;
    fills = [
      "url(#bkGradMain)",
      "url(#bkGradTopRight)",
      "url(#bkGradLower)",
      "url(#bkGradLower)",
      "url(#bkGradMain)",
      "url(#bkGradMain)",
      "url(#bkGradFold)",
    ];
  } else if (fillMode === "light") {
    // Optimized vibrant light-orange for pitch-dark surfaces
    defs = `
      <linearGradient id="bkGradLight" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#FFB23F"/>
        <stop offset="50%" stop-color="#FF7624"/>
        <stop offset="100%" stop-color="#F24F0E"/>
      </linearGradient>
    `;
    fills = new Array(7).fill("url(#bkGradLight)");
    fills[6] = "#B83406";
  } else if (fillMode === "dark") {
    // Rich burnt-orange + deep graphite depth for bright white surfaces
    defs = `
      <linearGradient id="bkGradDark" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#F25C0F"/>
        <stop offset="100%" stop-color="#C73806"/>
      </linearGradient>
    `;
    fills = new Array(7).fill("url(#bkGradDark)");
    fills[6] = "#7F2004";
  } else if (fillMode === "mono-white") {
    fills = new Array(7).fill("#FFFFFF");
    fills[6] = "rgba(255,255,255,0.55)";
  } else {
    // mono-black
    fills = new Array(7).fill("#0F1117");
    fills[6] = "rgba(15,17,23,0.55)";
  }

  // Exact 6 interlocking blades forming the capital B + central hexagonal aperture cavity
  // Coordinates tuned on a 512x512 master grid (bounding box ~ X: 98..418, Y: 72..440)
  const paths = `
    <!-- Subtle inner tuck under the upper B bowl (gives iconic ribbon-fold depth) -->
    <path d="M 326 196 C 358 196 368 209 354 221 C 343 229 322 217 308 204 Z" fill="${fills[6]}"/>

    <!-- Blade 1: Top-Left Wedge (forms top-left corner + upper-left aperture edge) -->
    <path d="M 142 74 L 278 74 L 182 232 L 122 152 Z" fill="${fills[0]}"/>

    <!-- Blade 2: Top-Right Curved Bowl of "B" (forms top aperture edge & upper right arch) -->
    <path d="M 294 74 C 378 74 416 122 406 176 C 402 198 386 210 366 208 C 346 206 326 196 300 196 L 216 196 Z" fill="${fills[1]}"/>

    <!-- Blade 3: Middle-Right Curved Blade (upper slope of lower B bowl) -->
    <path d="M 304 210 C 376 232 424 282 420 356 C 419 374 414 388 408 398 L 326 286 Z" fill="${fills[2]}"/>

    <!-- Blade 4: Bottom-Right Curved Corner Blade -->
    <path d="M 320 300 L 400 409 C 380 432 346 442 300 442 L 250 442 Z" fill="${fills[3]}"/>

    <!-- Blade 5: Bottom-Left Base Bar (forms flat bottom of B + lower aperture edge) -->
    <path d="M 102 380 L 304 316 L 234 442 L 96 442 Z" fill="${fills[4]}"/>

    <!-- Blade 6: Lower-Left Spine Triangle (connects left stem + lower-left aperture edge) -->
    <path d="M 119 170 L 204 286 L 105 362 Z" fill="${fills[5]}"/>
  `;

  return { defs, paths };
}

function makeIconSvg(fillMode, bg = "none", size = 512) {
  const { defs, paths } = buildMarkPaths(fillMode);
  const bgRect = bg === "none" ? "" : `<rect width="512" height="512" fill="${bg}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512" fill="none">
  <defs>${defs}</defs>
  ${bgRect}
  <g>${paths}</g>
</svg>`;
}

function makeWordmarkSvg(variant = "dark-bg") {
  // variant: "dark-bg" | "light-bg" | "mono-white" | "mono-black"
  const markMode =
    variant === "dark-bg"
      ? "light"
      : variant === "light-bg"
      ? "dark"
      : variant === "mono-white"
      ? "mono-white"
      : "mono-black";
  const textColor =
    variant === "dark-bg" || variant === "mono-white" ? "#F8FAFC" : "#0F1117";
  const subColor =
    variant === "dark-bg"
      ? "#94A3B8"
      : variant === "light-bg"
      ? "#475569"
      : variant === "mono-white"
      ? "rgba(255,255,255,0.68)"
      : "rgba(15,17,23,0.65)";
  const accentDot =
    variant === "mono-white"
      ? "#FFFFFF"
      : variant === "mono-black"
      ? "#0F1117"
      : "#FF6B1A";

  const { defs, paths } = buildMarkPaths(markMode);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="320" viewBox="0 0 1200 320" fill="none">
  <defs>${defs}</defs>
  <g transform="translate(46, 26) scale(0.52)">
    ${paths}
  </g>
  <g transform="translate(332, 0)">
    <text x="0" y="182" fill="${textColor}" font-family="'Segoe UI', 'Space Grotesk', Inter, Arial, sans-serif" font-size="126" font-weight="800" letter-spacing="14">BUKAAN</text>
    <circle cx="8" cy="232" r="5" fill="${accentDot}"/>
    <text x="26" y="238" fill="${subColor}" font-family="Consolas, 'JetBrains Mono', monospace" font-size="22" font-weight="600" letter-spacing="6">AI CONTENT &amp; MOTION STUDIO</text>
  </g>
</svg>`;
}

function makeAppIconSvg(size = 1024, cornerRadius = 224) {
  const { defs, paths } = buildMarkPaths("color");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024" fill="none">
  <defs>
    ${defs}
    <radialGradient id="appBg" cx="50%" cy="42%" r="72%">
      <stop offset="0%" stop-color="#1A1E28"/>
      <stop offset="65%" stop-color="#0C0E13"/>
      <stop offset="100%" stop-color="#050608"/>
    </radialGradient>
    <radialGradient id="orangeGlow" cx="50%" cy="50%" r="45%">
      <stop offset="0%" stop-color="#FF6B1A" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FF6B1A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1024" height="1024" rx="${cornerRadius}" fill="url(#appBg)"/>
  <circle cx="512" cy="512" r="390" fill="url(#orangeGlow)"/>
  <rect x="24" y="24" width="976" height="976" rx="${Math.max(0, cornerRadius - 18)}" stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="3"/>
  <g transform="translate(152, 152) scale(1.406)">
    ${paths}
  </g>
</svg>`;
}

function makeProfilePicSvg(dark = true) {
  const { defs, paths } = buildMarkPaths(dark ? "color" : "dark");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080" fill="none">
  <defs>
    ${defs}
    <radialGradient id="pfBg" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="${dark ? "#1B1F2A" : "#FFFFFF"}"/>
      <stop offset="100%" stop-color="${dark ? "#07080B" : "#F1ECE3"}"/>
    </radialGradient>
    <radialGradient id="pfGlow" cx="50%" cy="50%" r="44%">
      <stop offset="0%" stop-color="#FF6B1A" stop-opacity="${dark ? "0.24" : "0.10"}"/>
      <stop offset="100%" stop-color="#FF6B1A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1080" height="1080" fill="url(#pfBg)"/>
  <circle cx="540" cy="540" r="410" fill="url(#pfGlow)"/>
  <!-- Subtle optical focus ring framing for circular social avatars -->
  <circle cx="540" cy="540" r="468" stroke="${dark ? "#FFFFFF" : "#0F1117"}" stroke-opacity="0.10" stroke-width="2" stroke-dasharray="10 14"/>
  <g transform="translate(192, 192) scale(1.36)">
    ${paths}
  </g>
</svg>`;
}

function xmlEscape(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function makeBannerSvg(width, height, subtitle, isYoutube = false) {
  const safeSub = xmlEscape(subtitle);
  const { defs, paths } = buildMarkPaths("color");
  const cx = width / 2;
  const cy = height / 2;
  const scale = isYoutube ? 1.0 : width / 1500;
  const markScale = isYoutube ? 0.62 : 0.44 * scale;
  const markX = isYoutube ? cx - 495 : cx - 420 * scale;
  const markY = isYoutube ? cy - 160 : cy - 114 * scale;
  const textX = isYoutube ? cx - 135 : cx - 150 * scale;
  const titleSize = isYoutube ? 132 : Math.round(92 * scale);
  const subSize = isYoutube ? 27 : Math.round(20 * scale);
  const tagSize = isYoutube ? 20 : Math.round(15 * scale);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
  <defs>
    ${defs}
    <radialGradient id="bnBg" cx="46%" cy="50%" r="68%">
      <stop offset="0%" stop-color="#1B202C"/>
      <stop offset="55%" stop-color="#0D1017"/>
      <stop offset="100%" stop-color="#06070A"/>
    </radialGradient>
    <radialGradient id="bnGlow" cx="35%" cy="50%" r="36%">
      <stop offset="0%" stop-color="#FF6B1A" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FF6B1A" stop-opacity="0"/>
    </radialGradient>
    <pattern id="bnGrid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#FFFFFF" stroke-opacity="0.035" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bnBg)"/>
  <rect width="${width}" height="${height}" fill="url(#bnGrid)"/>
  <rect width="${width}" height="${height}" fill="url(#bnGlow)"/>

  <!-- Subtle optical viewfinder corner ticks inside safe area -->
  <g stroke="#FF6B1A" stroke-opacity="0.45" stroke-width="${isYoutube ? 2.5 : 2}" fill="none">
    <path d="M ${cx - (isYoutube ? 660 : 580 * scale)} ${cy - (isYoutube ? 145 : 155 * scale)} L ${cx - (isYoutube ? 660 : 580 * scale)} ${cy - (isYoutube ? 175 : 180 * scale)} L ${cx - (isYoutube ? 630 : 550 * scale)} ${cy - (isYoutube ? 175 : 180 * scale)}"/>
    <path d="M ${cx + (isYoutube ? 630 : 550 * scale)} ${cy - (isYoutube ? 175 : 180 * scale)} L ${cx + (isYoutube ? 660 : 580 * scale)} ${cy - (isYoutube ? 175 : 180 * scale)} L ${cx + (isYoutube ? 660 : 580 * scale)} ${cy - (isYoutube ? 145 : 155 * scale)}"/>
    <path d="M ${cx - (isYoutube ? 660 : 580 * scale)} ${cy + (isYoutube ? 145 : 155 * scale)} L ${cx - (isYoutube ? 660 : 580 * scale)} ${cy + (isYoutube ? 175 : 180 * scale)} L ${cx - (isYoutube ? 630 : 550 * scale)} ${cy + (isYoutube ? 175 : 180 * scale)}"/>
    <path d="M ${cx + (isYoutube ? 630 : 550 * scale)} ${cy + (isYoutube ? 175 : 180 * scale)} L ${cx + (isYoutube ? 660 : 580 * scale)} ${cy + (isYoutube ? 175 : 180 * scale)} L ${cx + (isYoutube ? 660 : 580 * scale)} ${cy + (isYoutube ? 145 : 155 * scale)}"/>
  </g>

  <!-- Centered Logo Mark + Wordmark (guaranteed inside YouTube mobile/desktop safe zone 1546x423!) -->
  <g transform="translate(${markX}, ${markY}) scale(${markScale})">
    ${paths}
  </g>

  <g transform="translate(${textX}, ${cy})">
    <text x="0" y="${-titleSize * 0.45}" fill="#FF6B1A" font-family="Consolas, 'JetBrains Mono', monospace" font-size="${tagSize}" font-weight="700" letter-spacing="5">LOCAL GPU · 9:16 VERTICAL · MULTI-AGENT STUDIO</text>
    <text x="0" y="${titleSize * 0.34}" fill="#F8FAFC" font-family="'Segoe UI', 'Space Grotesk', Inter, Arial, sans-serif" font-size="${titleSize}" font-weight="800" letter-spacing="14">BUKAAN</text>
    <text x="2" y="${titleSize * 0.72}" fill="#CBD5E1" font-family="'Segoe UI', Inter, Arial, sans-serif" font-size="${subSize}" font-weight="500" letter-spacing="2">${safeSub}</text>
  </g>
</svg>`;
}

/** Generate 5 crisp 9:16 Theme Visual Preview Cards for Phase 2 Research */
function buildThemePreviews() {
  const cards = [
    {
      file: "theme-1-dark-teardown.svg",
      num: "01",
      title: "DARK OPTICAL TEARDOWN",
      ref: "Apple × Branch Education",
      bg: "#0B0D12",
      surface: "#151923",
      text: "#F8FAFC",
      muted: "#94A3B8",
      accent: "#FF6B1A",
      sec: "#38BDF8",
      style: "dark-3d",
      caption: "17 Elemen Kaca · 4× XD Linear Motor",
    },
    {
      file: "theme-2-swiss-blueprint.svg",
      num: "02",
      title: "SWISS TECHNICAL CUTAWAY",
      ref: "Teenage Engineering × Animagraffs",
      bg: "#F6F4EE",
      surface: "#EAE6DC",
      text: "#14161A",
      muted: "#5C626E",
      accent: "#FF5514",
      sec: "#1E3A8A",
      style: "blueprint",
      caption: "f/1.2 vs f/1.8 · Penampang Optik",
    },
    {
      file: "theme-3-color-mechanism.svg",
      num: "03",
      title: "COLOR-CODED MECHANISM",
      ref: "Cleo Abram × Veritasium",
      bg: "#F3F0EA",
      surface: "#E5E0D6",
      text: "#18181B",
      muted: "#64748B",
      accent: "#F95725",
      sec: "#4D7C5D",
      style: "color-blocks",
      caption: "Rolling vs Global Shutter",
    },
    {
      file: "theme-4-editorial-collage.svg",
      num: "04",
      title: "EDITORIAL MIXED-MEDIA",
      ref: "Johnny Harris × Vox",
      bg: "#161412",
      surface: "#25211C",
      text: "#F7F3EA",
      muted: "#C4BAA8",
      accent: "#E85D26",
      sec: "#D4A359",
      style: "collage",
      caption: "12 Kamera NASA di Bulan",
    },
    {
      file: "theme-5-viewfinder-hud.svg",
      num: "05",
      title: "VIEWFINDER TACTILE HUD",
      ref: "Jordi Koalitic × 3Blue1Brown",
      bg: "#0E1014",
      surface: "#181C24",
      text: "#F1F5F9",
      muted: "#8B95A5",
      accent: "#FF6B1A",
      sec: "#22D3EE",
      style: "viewfinder",
      caption: "Dispersi Foton RGB & Kaca ED",
    },
  ];

  const svgs = [];
  for (const c of cards) {
    let art = "";
    if (c.style === "dark-3d") {
      art = `
        <ellipse cx="210" cy="400" rx="140" ry="185" fill="${c.sec}" fill-opacity="0.09"/>
        <rect x="135" y="255" width="150" height="44" rx="14" fill="#E2E8F0" fill-opacity="0.88"/>
        <ellipse cx="210" cy="340" rx="76" ry="20" fill="${c.sec}" fill-opacity="0.45" stroke="${c.sec}" stroke-width="2"/>
        <ellipse cx="210" cy="390" rx="68" ry="18" fill="${c.accent}" fill-opacity="0.55" stroke="${c.accent}" stroke-width="2"/>
        <ellipse cx="210" cy="442" rx="62" ry="16" fill="#34D399" fill-opacity="0.45" stroke="#34D399" stroke-width="2"/>
        <circle cx="210" cy="495" r="34" fill="#1E293B" stroke="${c.accent}" stroke-width="3"/>
        <circle cx="210" cy="495" r="14" fill="${c.bg}"/>
        <line x1="210" y1="245" x2="210" y2="545" stroke="${c.sec}" stroke-width="2.5" stroke-opacity="0.8"/>
        <polyline points="278,390 316,365 366,365" stroke="${c.text}" stroke-opacity="0.7" fill="none" stroke-width="1.5"/>
        <text x="305" y="356" fill="${c.accent}" font-family="Consolas,monospace" font-size="11" font-weight="700">XA GLASS</text>
      `;
    } else if (c.style === "blueprint") {
      art = `
        <rect x="46" y="255" width="328" height="290" fill="${c.surface}" stroke="${c.text}" stroke-width="1.5"/>
        <line x1="46" y1="400" x2="374" y2="400" stroke="${c.text}" stroke-opacity="0.25" stroke-dasharray="6 4"/>
        <path d="M 100 320 C 130 355 130 445 100 480 L 122 480 C 150 445 150 355 122 320 Z" fill="none" stroke="${c.text}" stroke-width="2.5"/>
        <path d="M 185 338 C 165 370 165 430 185 462 L 204 462 C 224 430 224 370 204 338 Z" fill="none" stroke="${c.sec}" stroke-width="2.2"/>
        <path d="M 260 355 L 260 445" stroke="${c.text}" stroke-width="4" stroke-dasharray="14 8"/>
        <polyline points="62,340 128,340 200,368 332,400" fill="none" stroke="${c.accent}" stroke-width="3"/>
        <polyline points="62,460 128,460 200,432 332,400" fill="none" stroke="${c.accent}" stroke-width="3"/>
        <rect x="332" y="355" width="12" height="90" fill="${c.text}"/>
        <text x="64" y="282" fill="${c.muted}" font-family="Consolas,monospace" font-size="11">FIG 02 // SECTION A-A · SCALE 1:1</text>
      `;
    } else if (c.style === "color-blocks") {
      art = `
        <rect x="52" y="265" width="96" height="250" rx="18" fill="#EAB308"/>
        <text x="100" y="396" text-anchor="middle" fill="#18181B" font-family="Inter,Arial" font-size="14" font-weight="800">LIGHT</text>
        <rect x="162" y="290" width="96" height="200" rx="18" fill="#4D7C5D"/>
        <text x="210" y="396" text-anchor="middle" fill="#FFFFFF" font-family="Inter,Arial" font-size="14" font-weight="800">OPTICS</text>
        <rect x="272" y="315" width="96" height="150" rx="18" fill="#6D5ACF"/>
        <text x="320" y="396" text-anchor="middle" fill="#FFFFFF" font-family="Inter,Arial" font-size="14" font-weight="800">MOTOR</text>
        <rect x="96" y="458" width="228" height="44" rx="22" fill="${c.accent}"/>
        <text x="210" y="485" text-anchor="middle" fill="#FFFFFF" font-family="Inter,Arial" font-size="13" font-weight="800">ACTIVE FOCUS LOCK</text>
      `;
    } else if (c.style === "collage") {
      art = `
        <g transform="rotate(-4 210 380)">
          <rect x="64" y="268" width="292" height="218" rx="6" fill="#EFE9DC"/>
          <rect x="82" y="286" width="256" height="145" fill="#2A2622"/>
          <circle cx="210" cy="358" r="46" fill="#3D3731" stroke="#D4A359" stroke-width="3"/>
          <circle cx="210" cy="358" r="22" fill="#141210"/>
          <text x="86" y="462" fill="#1A1815" font-family="Georgia,serif" font-size="16" font-weight="700">ARCHIVE #1969 — APOLLO 11</text>
        </g>
        <rect x="115" y="478" width="210" height="32" fill="${c.accent}" fill-opacity="0.92"/>
        <text x="220" y="499" text-anchor="middle" fill="#FFFFFF" font-family="Consolas,monospace" font-size="13" font-weight="700">HASSELBLAD 500EL</text>
      `;
    } else {
      art = `
        <rect x="52" y="264" width="316" height="270" rx="10" fill="${c.surface}" stroke="#FFFFFF" stroke-opacity="0.16"/>
        <path d="M 74 298 L 74 282 L 90 282 M 330 282 L 346 282 L 346 298 M 74 500 L 74 516 L 90 516 M 330 516 L 346 516 L 346 500" stroke="${c.accent}" stroke-width="2" fill="none"/>
        <rect x="168" y="356" width="84" height="84" stroke="#22C55E" stroke-width="2.5" fill="none"/>
        <line x1="68" y1="398" x2="180" y2="398" stroke="#FFFFFF" stroke-width="3"/>
        <line x1="180" y1="398" x2="342" y2="364" stroke="#FF6B1A" stroke-width="2.5"/>
        <line x1="180" y1="398" x2="342" y2="398" stroke="#22C55E" stroke-width="2.5"/>
        <line x1="180" y1="398" x2="342" y2="432" stroke="#22D3EE" stroke-width="2.5"/>
        <text x="210" y="505" text-anchor="middle" fill="#22D3EE" font-family="Consolas,monospace" font-size="12">1/1000 · f/2.8 · ISO 100 · AF-C</text>
      `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="746" viewBox="0 0 420 746" fill="none">
  <rect width="420" height="746" rx="28" fill="${c.bg}"/>
  <!-- Safe Area Top Indicator -->
  <rect x="24" y="24" width="372" height="62" rx="12" fill="${c.surface}" fill-opacity="0.72"/>
  <text x="42" y="50" fill="${c.accent}" font-family="Consolas,monospace" font-size="12" font-weight="700" letter-spacing="2">THEME ${c.num} // 9:16 PREVIEW</text>
  <text x="42" y="72" fill="${c.muted}" font-family="Inter,Arial" font-size="12">${c.ref}</text>

  <!-- Title inside Safe Box -->
  <text x="32" y="138" fill="${c.text}" font-family="'Segoe UI',Inter,Arial,sans-serif" font-size="25" font-weight="800">${xmlEscape(c.title)}</text>
  <text x="32" y="164" fill="${c.muted}" font-family="Inter,Arial" font-size="13">${xmlEscape(c.caption)}</text>

  <!-- Color Swatch Bar -->
  <g transform="translate(32, 184)">
    <rect x="0" y="0" width="34" height="16" rx="4" fill="${c.bg}" stroke="${c.muted}" stroke-opacity="0.4"/>
    <rect x="42" y="0" width="34" height="16" rx="4" fill="${c.surface}" stroke="${c.muted}" stroke-opacity="0.4"/>
    <rect x="84" y="0" width="34" height="16" rx="4" fill="${c.accent}"/>
    <rect x="126" y="0" width="34" height="16" rx="4" fill="${c.sec}"/>
    <rect x="168" y="0" width="34" height="16" rx="4" fill="${c.text}"/>
  </g>

  <!-- Theme Visual Artwork -->
  ${art}

  <!-- Safe Area Caption Pill (above TikTok/Reels bottom zone) -->
  <rect x="32" y="566" width="300" height="44" rx="10" fill="${c.accent}"/>
  <text x="182" y="593" text-anchor="middle" fill="#FFFFFF" font-family="'Segoe UI',Inter,Arial" font-size="13" font-weight="800">SAFE CAPTION ZONE (Y ≤ 1380px)</text>

  <!-- Simulated Bottom Platform Safe Margin -->
  <rect x="0" y="636" width="420" height="110" fill="#000000" fill-opacity="0.22"/>
  <text x="210" y="694" text-anchor="middle" fill="${c.muted}" font-family="Consolas,monospace" font-size="11">PLATFORM UI BUFFER (TIKTOK / REELS / SHORTS)</text>
</svg>`;

    fs.writeFileSync(path.join(PREVIEW_DIR, c.file), svg, "utf8");
    svgs.push({ ...c, svg });
  }
  return svgs;
}

async function renderSvgToPng(page, svgString, outPath, width, height, transparent = true) {
  await page.setViewportSize({ width, height });
  const html = `<!doctype html><html><head><style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: ${width}px; height: ${height}px; overflow: hidden; background: transparent; }
    svg { width: 100%; height: 100%; display: block; }
  </style></head><body>${svgString}</body></html>`;
  await page.setContent(html, { waitUntil: "load" });
  await page.screenshot({ path: outPath, omitBackground: transparent, type: "png" });
}

async function main() {
  console.log("Building BUKAAN vector brand kit + TOP 5 theme previews...");

  // 1. Write all SVG brand files
  const iconVariants = [
    { name: "bukaan-icon-color", mode: "color" },
    { name: "bukaan-icon-light", mode: "light" },
    { name: "bukaan-icon-dark", mode: "dark" },
    { name: "bukaan-icon-mono-white", mode: "mono-white" },
    { name: "bukaan-icon-mono-black", mode: "mono-black" },
  ];

  const wordmarkVariants = [
    { name: "bukaan-wordmark-dark-bg", variant: "dark-bg" },
    { name: "bukaan-wordmark-light-bg", variant: "light-bg" },
    { name: "bukaan-wordmark-mono-white", variant: "mono-white" },
    { name: "bukaan-wordmark-mono-black", variant: "mono-black" },
  ];

  const svgTasks = [];

  for (const v of iconVariants) {
    const svg = makeIconSvg(v.mode, "none", 512);
    fs.writeFileSync(path.join(LOGO_DIR, `${v.name}.svg`), svg, "utf8");
    svgTasks.push({ svg, out: path.join(LOGO_DIR, `${v.name}.png`), w: 2048, h: 2048, transparent: true });
  }

  for (const wv of wordmarkVariants) {
    const svg = makeWordmarkSvg(wv.variant);
    fs.writeFileSync(path.join(LOGO_DIR, `${wv.name}.svg`), svg, "utf8");
    svgTasks.push({ svg, out: path.join(LOGO_DIR, `${wv.name}.png`), w: 2400, h: 640, transparent: true });
  }

  // Update docs/logo.svg, docs/banner.svg, AND docs/banner.png (guaranteed crisp render on GitHub README!)
  fs.writeFileSync(path.join(DOCS_DIR, "logo.svg"), makeIconSvg("color", "none", 512), "utf8");
  const repoBannerSvg = makeBannerSvg(1500, 500, "Universal Multi-Agent AI Video & Social Content Studio", false);
  fs.writeFileSync(path.join(DOCS_DIR, "banner.svg"), repoBannerSvg, "utf8");
  svgTasks.push({ svg: repoBannerSvg, out: path.join(DOCS_DIR, "banner.png"), w: 1500, h: 500, transparent: false });

  // Favicons & App Icons
  const faviconSvg = makeAppIconSvg(512, 112);
  fs.writeFileSync(path.join(ICON_DIR, "favicon.svg"), faviconSvg, "utf8");
  svgTasks.push({ svg: faviconSvg, out: path.join(ICON_DIR, "favicon-16x16.png"), w: 16, h: 16, transparent: true });
  svgTasks.push({ svg: faviconSvg, out: path.join(ICON_DIR, "favicon-32x32.png"), w: 32, h: 32, transparent: true });
  svgTasks.push({ svg: faviconSvg, out: path.join(ICON_DIR, "favicon-48x48.png"), w: 48, h: 48, transparent: true });
  svgTasks.push({ svg: makeAppIconSvg(180, 40), out: path.join(ICON_DIR, "apple-touch-icon.png"), w: 180, h: 180, transparent: true });
  svgTasks.push({ svg: makeAppIconSvg(512, 112), out: path.join(ICON_DIR, "app-icon-512.png"), w: 512, h: 512, transparent: true });
  svgTasks.push({ svg: makeAppIconSvg(1024, 224), out: path.join(ICON_DIR, "app-icon-1024.png"), w: 1024, h: 1024, transparent: true });

  // Social Media Avatars & Banners
  const pfDarkSvg = makeProfilePicSvg(true);
  const pfLightSvg = makeProfilePicSvg(false);
  fs.writeFileSync(path.join(SOCIAL_DIR, "profile-picture-dark.svg"), pfDarkSvg, "utf8");
  fs.writeFileSync(path.join(SOCIAL_DIR, "profile-picture-light.svg"), pfLightSvg, "utf8");
  svgTasks.push({ svg: pfDarkSvg, out: path.join(SOCIAL_DIR, "profile-picture-dark.png"), w: 1080, h: 1080, transparent: false });
  svgTasks.push({ svg: pfLightSvg, out: path.join(SOCIAL_DIR, "profile-picture-light.png"), w: 1080, h: 1080, transparent: false });

  const ytBannerSvg = makeBannerSvg(2560, 1440, "AI Content & Motion Studio · Precision Visual Storytelling", true);
  fs.writeFileSync(path.join(SOCIAL_DIR, "youtube-banner.svg"), ytBannerSvg, "utf8");
  svgTasks.push({ svg: ytBannerSvg, out: path.join(SOCIAL_DIR, "youtube-banner.png"), w: 2560, h: 1440, transparent: false });

  const xBannerSvg = makeBannerSvg(1500, 500, "AI Content & Motion Studio · 9:16 Local GPU Workflow", false);
  fs.writeFileSync(path.join(SOCIAL_DIR, "social-banner-twitter-x.svg"), xBannerSvg, "utf8");
  svgTasks.push({ svg: xBannerSvg, out: path.join(SOCIAL_DIR, "social-banner-twitter-x.png"), w: 1500, h: 500, transparent: false });

  const ogCardSvg = makeBannerSvg(1200, 630, "Universal Multi-Agent Video & Social Content Studio", false);
  fs.writeFileSync(path.join(SOCIAL_DIR, "social-banner-og-card.svg"), ogCardSvg, "utf8");
  svgTasks.push({ svg: ogCardSvg, out: path.join(SOCIAL_DIR, "social-banner-og-card.png"), w: 1200, h: 630, transparent: false });

  // Build TOP 5 Theme preview SVGs + combined comparison board PNG
  const themeCards = buildThemePreviews();
  const boardSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="2280" height="880" viewBox="0 0 2280 880" fill="none">
    <rect width="2280" height="880" fill="#090B10"/>
    <text x="56" y="54" fill="#FF6B1A" font-family="Consolas,monospace" font-size="18" font-weight="700" letter-spacing="4">PHASE 2 RESEARCH // TOP 5 VISUAL THEMES (PENDING USER SELECTION)</text>
    <text x="56" y="88" fill="#F8FAFC" font-family="'Segoe UI',Inter,Arial" font-size="30" font-weight="800">Pilih 1 Tema Utama atau Kombinasi Hybrid (70 / 20 / 10) untuk BUKAAN</text>
    ${themeCards.map((c, idx) => `<g transform="translate(${40 + idx * 444}, 110)">${c.svg.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`).join("\n")}
  </svg>`;
  svgTasks.push({ svg: boardSvg, out: path.join(PREVIEW_DIR, "top5-themes-comparison.png"), w: 2280, h: 880, transparent: false });

  // 2. Render every PNG cleanly via local Chrome
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const browser = await chromium.launch({
    executablePath: fs.existsSync(chromePath) ? chromePath : undefined,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu-sandbox"],
  });

  try {
    const page = await browser.newPage();
    for (const t of svgTasks) {
      await renderSvgToPng(page, t.svg, t.out, t.w, t.h, t.transparent);
      console.log(`  [OK] ${path.relative(ROOT, t.out)} (${t.w}x${t.h})`);
    }
  } finally {
    await browser.close();
  }

  console.log(`\nDone! Generated ${svgTasks.length} raster PNG assets + all vector SVGs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
