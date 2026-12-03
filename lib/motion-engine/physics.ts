/**
 * Studio Motion Physics Engine (100% Deterministic, Frame-Driven)
 * Implements Disney/Studio animation principles: anticipation, spring overshoot,
 * follow-through, overlapping cascades, squash & stretch, speed ramping, and C1 spline cameras.
 */

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const u = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return u * u * (3 - 2 * u);
}

export function smootherstep(edge0: number, edge1: number, x: number): number {
  const u = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return u * u * u * (u * (u * 6 - 15) + 10);
}

/** Seeded deterministic PRNG (Mulberry32) — safe across parallel Remotion render workers */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface SpringConfig {
  mass?: number;
  stiffness?: number;
  damping?: number;
  fps?: number;
}

/**
 * Exact analytical damped harmonic oscillator (0 -> 1)
 * Guarantees real physical weight, momentum, overshoot, and silky settle.
 */
export function springPhysics(
  frame: number,
  startFrame: number,
  config: SpringConfig = {}
): number {
  if (frame <= startFrame) return 0;
  const mass = Math.max(0.1, config.mass ?? 1.0);
  const stiffness = Math.max(1, config.stiffness ?? 180);
  const damping = Math.max(1, config.damping ?? 18);
  const fps = config.fps ?? 60;
  const t = (frame - startFrame) / fps;

  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));

  if (zeta < 1) {
    // Underdamped (organic overshoot + settle)
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-zeta * w0 * t);
    return 1 - decay * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
  }
  if (Math.abs(zeta - 1) < 1e-4) {
    // Critically damped (fastest settle, zero overshoot)
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  }
  // Overdamped (heavy industrial weight)
  const r1 = -w0 * (zeta - Math.sqrt(zeta * zeta - 1));
  const r2 = -w0 * (zeta + Math.sqrt(zeta * zeta - 1));
  const c2 = r1 / (r1 - r2);
  const c1 = 1 - c2;
  return 1 - (c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t));
}

/**
 * Anticipation + Action curve: pulls back slightly (-dip) before accelerating to 1.0
 */
export function anticipationMove(
  frame: number,
  startFrame: number,
  anticipationFrames: number,
  actionFrames: number,
  dip = 0.08
): number {
  if (frame <= startFrame) return 0;
  const rel = frame - startFrame;
  if (rel < anticipationFrames) {
    const u = rel / Math.max(1, anticipationFrames);
    return -dip * Math.sin(u * Math.PI);
  }
  const u = clamp01((rel - anticipationFrames) / Math.max(1, actionFrames));
  return 1 - Math.pow(1 - u, 3.2);
}

/**
 * Overlapping hierarchical cascade for N elements (never move all parts in lockstep!)
 */
export function staggerWave(
  frame: number,
  index: number,
  startFrame: number,
  staggerFrames: number,
  config: SpringConfig = {}
): number {
  return springPhysics(frame, startFrame + index * staggerFrames, config);
}

/**
 * Volume-preserving Squash & Stretch scale vector [sx, sy, sz] around an impact frame
 */
export function squashStretch(
  frame: number,
  contactFrame: number,
  intensity = 0.06,
  axis: "x" | "y" | "z" = "y"
): [number, number, number] {
  const d = frame - contactFrame;
  if (d < -4 || d > 24) return [1, 1, 1];
  const wave = Math.exp(-Math.abs(d) / 5.2) * Math.cos(d * 0.58) * intensity;
  const compress = Math.max(0.75, 1 - wave);
  const expand = 1 / Math.sqrt(compress); // preserves exact 3D volume: compress * expand^2 = 1
  if (axis === "x") return [compress, expand, expand];
  if (axis === "z") return [expand, expand, compress];
  return [expand, compress, expand];
}

/**
 * Speed Ramp (Slow -> Fast -> Slow) time remapper for cinematic camera whips & reveals
 */
export function speedRamp(u: number, steepness = 3.2): number {
  const t = clamp01(u);
  const a = Math.pow(t, steepness);
  const b = Math.pow(1 - t, steepness);
  return a / Math.max(1e-6, a + b);
}

/**
 * Monotone Cubic Hermite Spline (Fritsch-Carlson) for continuous, zero-overshoot camera paths
 */
export function monotoneSpline(x: number, pts: Array<[number, number]>): number {
  const n = pts.length;
  if (n === 0) return 0;
  if (n === 1 || x <= pts[0][0]) return pts[0][1];
  if (x >= pts[n - 1][0]) return pts[n - 1][1];

  let i = 0;
  while (i < n - 2 && x > pts[i + 1][0]) i++;

  const dx: number[] = [];
  const dy: number[] = [];
  const sec: number[] = [];
  for (let k = 0; k < n - 1; k++) {
    dx[k] = pts[k + 1][0] - pts[k][0];
    dy[k] = pts[k + 1][1] - pts[k][1];
    sec[k] = dy[k] / Math.max(1e-6, dx[k]);
  }

  const m: number[] = new Array(n).fill(0);
  m[0] = sec[0];
  m[n - 1] = sec[n - 2];
  for (let k = 1; k < n - 1; k++) {
    m[k] = sec[k - 1] * sec[k] <= 0 ? 0 : (sec[k - 1] + sec[k]) * 0.5;
  }
  for (let k = 0; k < n - 1; k++) {
    if (Math.abs(sec[k]) < 1e-6) {
      m[k] = 0;
      m[k + 1] = 0;
    } else {
      const a = m[k] / sec[k];
      const b = m[k + 1] / sec[k];
      const h = Math.hypot(a, b);
      if (h > 3) {
        m[k] = (3 / h) * a * sec[k];
        m[k + 1] = (3 / h) * b * sec[k];
      }
    }
  }

  const h = dx[i];
  const s = (x - pts[i][0]) / h;
  const s2 = s * s;
  const s3 = s2 * s;
  return (
    (2 * s3 - 3 * s2 + 1) * pts[i][1] +
    (s3 - 2 * s2 + s) * h * m[i] +
    (-2 * s3 + 3 * s2) * pts[i + 1][1] +
    (s3 - s2) * h * m[i + 1]
  );
}

/** Multi-axis organic camera micro-breathing (eliminates frozen clinical frames) */
export function cameraBreathing(
  t: number,
  amp = 0.045
): [number, number, number] {
  return [
    Math.sin(t * 1.37) * amp + Math.sin(t * 0.61) * amp * 0.35,
    Math.cos(t * 1.09) * amp * 0.8 + Math.sin(t * 0.47) * amp * 0.25,
    Math.sin(t * 0.83) * amp * 0.4,
  ];
}
