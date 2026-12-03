import { Easing, interpolate, useCurrentFrame } from "remotion";

export const EASE = {
  in: Easing.in(Easing.cubic),
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  back: Easing.out(Easing.back(1.4)),
  linear: Easing.linear,
} as const;

export type EaseName = keyof typeof EASE;

export type Keyframe = {
  f: number;
  ease?: EaseName;
  [prop: string]: number | string | undefined;
};

export type BeatSpec = {
  what: string;
  keys: Keyframe[];
  contact?: number;
  stagger?: number;
};

export type KeysFile = {
  fps: number;
  durationInFrames: number;
  size: [number, number];
  beats: Record<string, BeatSpec>;
};

/**
 * Interpolate a numeric property across keyframes defined in keys.json.
 * Every keyframe carries its own easing curve so motion never feels robotic.
 */
export function key(frame: number, keys: Keyframe[], prop: string): number {
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f || i === keys.length - 2) {
      const fromVal = Number(a[prop] ?? 0);
      const toVal = Number(b[prop] ?? fromVal);
      return interpolate(frame, [a.f, b.f], [fromVal, toVal], {
        easing: EASE[b.ease ?? "inOut"],
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }
  return Number(keys[0]?.[prop] ?? 0);
}

/**
 * Volume-preserving squash & stretch tied directly to a contact frame from keys.json.
 * When @timing shifts the contact frame in keys.json, squash follows automatically.
 */
export function useSquash(contactFrame: number, strength = 0.32, decay = 6, freq = 2.2) {
  const frame = useCurrentFrame();
  const t = frame - contactFrame;
  const s = t < 0 ? 0 : strength * Math.exp(-t / decay) * Math.cos(t / freq);
  return {
    transform: `scale(${(1 + s).toFixed(4)}, ${(1 / (1 + s)).toFixed(4)})`,
    transformOrigin: "50% 100%",
  } as const;
}
