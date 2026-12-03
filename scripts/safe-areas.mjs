/**
 * Vertical 9:16 (1080x1920) Social Media Safe Area Specification
 * Research-verified pixel margins for TikTok, Instagram Reels, and YouTube Shorts (2025/2026).
 * Single source of truth shared by Remotion overlays, Studio Preview UI, and Automated QC.
 */

export const CANVAS_VERTICAL = {
  width: 1080,
  height: 1920,
  aspectRatio: "9:16",
};

export const PLATFORM_SAFE_AREAS = {
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    top: 220,       // Status bar + LIVE / Following / For You + Search icon
    bottom: 520,    // Username + 2-3 line caption + scrolling audio + bottom nav + possible CTA pill
    left: 64,       // Edge breathing room
    right: 176,     // Avatar, Like, Comment, Bookmark, Share, Sound disc rail
    rightRailTop: 840,
    rightRailBottom: 1620,
    notes: "Keep primary text, subtitles, and 3D focal targets left of X=904 and above Y=1400.",
  },
  reels: {
    id: "reels",
    name: "Instagram Reels",
    top: 260,       // Reels header + camera icon + status bar
    bottom: 540,    // Profile + Follow + caption + audio pill + bottom tab bar
    left: 64,
    right: 150,     // Like, Comment, Repost, Share, More dots, Audio thumbnail
    rightRailTop: 940,
    rightRailBottom: 1680,
    feedCrop4x5Top: 285,
    feedCrop4x5Bottom: 285,
    notes: "Instagram also crops Reels to 4:5 in the main feed (~285px top/bottom). Keep hero focal point centered!",
  },
  shorts: {
    id: "shorts",
    name: "YouTube Shorts",
    top: 190,       // Top status + Search + More menu
    bottom: 430,    // Channel handle + Subscribe button + title + audio + bottom bar
    left: 64,
    right: 148,     // Like, Dislike, Comment, Share, Remix, Audio square
    rightRailTop: 920,
    rightRailBottom: 1660,
    notes: "Bottom-left is dense due to Channel Handle + Subscribe pill + video title.",
  },
  universal: {
    id: "universal",
    name: "Universal Safe Zone (TikTok + Reels + Shorts)",
    top: 260,       // Strictest top clearance
    bottom: 540,    // Strictest bottom clearance (Y <= 1380 for critical text/subtitles)
    left: 72,       // Clean symmetrical left padding
    right: 180,     // Strictest right action rail clearance (X <= 900)
    // Resulting guaranteed-safe content box: X [72..900] (828px wide), Y [260..1380] (1120px tall)
    safeBox: {
      x: 72,
      y: 260,
      width: 828,
      height: 1120,
      xMax: 900,
      yMax: 1380,
      centerX: 486,
      visualCenterX: 540,
      centerY: 820,
    },
    // Center-weighted hero zone that ALSO survives Instagram 4:5 feed crop (Y 285..1635)
    heroFocusZone: {
      x: 90,
      y: 300,
      width: 810,
      height: 980,
    },
  },
};

/**
 * Validate whether a bounding box { x, y, width, height } is safely inside the chosen platform zone.
 */
export function checkSafeAreaBox(box, platformId = "universal") {
  const spec = PLATFORM_SAFE_AREAS[platformId] || PLATFORM_SAFE_AREAS.universal;
  const minX = spec.left;
  const maxX = CANVAS_VERTICAL.width - spec.right;
  const minY = spec.top;
  const maxY = CANVAS_VERTICAL.height - spec.bottom;

  const violations = [];
  if (box.x < minX) violations.push(`Left overflow (${Math.round(box.x)} < ${minX}px)`);
  if (box.x + box.width > maxX) {
    violations.push(`Right UI rail collision (${Math.round(box.x + box.width)} > ${maxX}px — covered by Like/Comment/Share)`);
  }
  if (box.y < minY) violations.push(`Top UI bar collision (${Math.round(box.y)} < ${minY}px)`);
  if (box.y + box.height > maxY) {
    violations.push(`Bottom caption/nav collision (${Math.round(box.y + box.height)} > ${maxY}px)`);
  }

  return {
    pass: violations.length === 0,
    platform: spec.name,
    safeBounds: { minX, maxX, minY, maxY },
    violations,
  };
}
