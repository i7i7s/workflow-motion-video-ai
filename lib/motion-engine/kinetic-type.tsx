/**
 * Advanced Kinetic Typography, Cinematic Transitions & Animated HUD Primitives (SVG / CSS)
 * 100% deterministic from `frame` — zero CSS transitions, zero layout jitter.
 */
import React from "react";
import { clamp01, lerp, smootherstep, springPhysics } from "./physics";
import type { TransitionStyle } from "./presets";

/**
 * Character-by-character or word-by-word masked kinetic headline with dynamic tracking & audio emphasis
 */
export const KineticHeadline: React.FC<{
  text: string;
  frame: number;
  startFrame: number;
  x: number;
  y: number;
  fontSize?: number;
  color?: string;
  accentColor?: string;
  highlightWord?: string;
  mode?: "charMask" | "wordPop" | "trackingExpand";
  staggerFrames?: number;
  audioEnergy?: number;
  align?: "start" | "middle" | "end";
}> = ({
  text,
  frame,
  startFrame,
  x,
  y,
  fontSize = 44,
  color = "#F8FAFC",
  accentColor = "#FF6B1A",
  highlightWord,
  mode = "wordPop",
  staggerFrames = 2,
  audioEnergy = 0,
  align = "start",
}) => {
  const p = smootherstep(startFrame, startFrame + 24, frame);
  if (p <= 0.005) return null;

  if (mode === "trackingExpand") {
    const sp = springPhysics(frame, startFrame, { mass: 1.0, stiffness: 165, damping: 19 });
    const tracking = lerp(12, 1.2, clamp01(sp));
    const scale = 1 + clamp01(audioEnergy) * 0.035;
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={p}>
        <text
          x={0}
          y={0}
          textAnchor={align}
          fill={color}
          fontSize={fontSize}
          fontWeight={800}
          letterSpacing={tracking}
        >
          {text}
        </text>
      </g>
    );
  }

  const tokens = mode === "charMask" ? text.split("") : text.split(" ");
  const clipId = `kh-clip-${startFrame}-${Math.round(x)}-${Math.round(y)}`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={-520} y={-fontSize * 1.2} width={1040} height={fontSize * 1.65} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <text x={0} y={0} textAnchor={align} fontSize={fontSize} fontWeight={800}>
          {tokens.map((tok, idx) => {
            const sp = springPhysics(frame, startFrame + idx * staggerFrames, {
              mass: 0.85,
              stiffness: 230,
              damping: 18,
            });
            const dy = (1 - sp) * (fontSize * 0.95);
            const isHi =
              highlightWord && tok.toLowerCase().includes(highlightWord.toLowerCase());
            return (
              <tspan
                key={idx}
                dy={idx === 0 ? dy : 0}
                fill={isHi ? accentColor : color}
                fillOpacity={clamp01(sp * 1.25)}
              >
                {mode === "wordPop" && idx > 0 ? " " : ""}
                {tok}
              </tspan>
            );
          })}
        </text>
      </g>
    </g>
  );
};

/**
 * Dynamic In-Camera & Graphic Scene Transitions (Zero cheap PowerPoint fades!)
 * Drive `progress` from 0 -> 1 across the transition window (peaks at 0.5!).
 */
export const DynamicTransitionOverlay: React.FC<{
  style: TransitionStyle;
  progress: number;
  width?: number;
  height?: number;
  accentColor?: string;
  secondaryColor?: string;
}> = ({
  style,
  progress,
  width = 1080,
  height = 1920,
  accentColor = "#FF6B1A",
  secondaryColor = "#38BDF8",
}) => {
  const p = clamp01(progress);
  if (p <= 0.005 || p >= 0.995) return null;

  // Bell curve intensity peaking cleanly at p = 0.5
  const peak = Math.sin(p * Math.PI);
  const cx = width * 0.5;
  const cy = height * 0.5;

  if (style === "irisBladeWipe") {
    const blades = 8;
    const openR = (1 - peak) * Math.hypot(cx, cy) * 1.05;
    return (
      <g>
        <defs>
          <mask id="iris-wipe-mask">
            <rect width={width} height={height} fill="#FFFFFF" />
            <circle cx={cx} cy={cy} r={Math.max(0, openR)} fill="#000000" />
          </mask>
        </defs>
        <rect width={width} height={height} fill="#07090E" mask="url(#iris-wipe-mask)" />
        {Array.from({ length: blades }).map((_, i) => {
          const ang = (i / blades) * Math.PI * 2 + p * 1.4;
          const x2 = cx + Math.cos(ang) * 1400;
          const y2 = cy + Math.sin(ang) * 1400;
          return (
            <line
              key={i}
              x1={cx + Math.cos(ang) * openR}
              y1={cy + Math.sin(ang) * openR}
              x2={x2}
              y2={y2}
              stroke={accentColor}
              strokeOpacity={peak * 0.65}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
    );
  }

  if (style === "geometricShutterSlice") {
    const slices = 7;
    const sliceH = height / slices;
    return (
      <g>
        {Array.from({ length: slices }).map((_, i) => {
          const dir = i % 2 === 0 ? 1 : -1;
          const localP = clamp01((p - i * 0.03) / 0.78);
          const sweep = Math.sin(localP * Math.PI);
          const w = width * sweep * 1.15;
          const x = dir > 0 ? 0 : width - w;
          return (
            <g key={i}>
              <rect x={x} y={i * sliceH} width={w} height={sliceH + 2} fill="#080B12" />
              <rect
                x={dir > 0 ? x + w - 4 : x}
                y={i * sliceH}
                width={4}
                height={sliceH}
                fill={i % 2 === 0 ? accentColor : secondaryColor}
                fillOpacity={sweep}
              />
            </g>
          );
        })}
      </g>
    );
  }

  if (style === "liquidMorphMask") {
    const r = peak * Math.hypot(cx, cy) * 1.12;
    return (
      <g>
        <circle cx={cx} cy={cy} r={r * 1.06} fill={secondaryColor} fillOpacity={0.28 * peak} />
        <circle cx={cx} cy={cy} r={r} fill="#07090F" fillOpacity={0.94 * peak} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={accentColor} strokeWidth={4} strokeOpacity={peak} />
      </g>
    );
  }

  // cameraFlashLeak / radialZoomBlur / zDepthPushThrough optical light-streak bridge
  return (
    <g>
      <defs>
        <radialGradient id="cine-flare-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={peak * 0.72} />
          <stop offset="35%" stopColor={accentColor} stopOpacity={peak * 0.45} />
          <stop offset="72%" stopColor={secondaryColor} stopOpacity={peak * 0.20} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill="url(#cine-flare-grad)" />
      {/* Anamorphic horizontal lens flare streak */}
      <rect
        x={0}
        y={cy - 18 * peak}
        width={width}
        height={36 * peak}
        fill={secondaryColor}
        fillOpacity={peak * 0.48}
      />
    </g>
  );
};

/** Animated SVG Technical Arc Gauge / Data Ring for HUD Infographics */
export const AnimatedDataRing: React.FC<{
  cx: number;
  cy: number;
  radius: number;
  progress: number; // 0..1
  label: string;
  valueText: string;
  accentColor?: string;
}> = ({ cx, cy, radius, progress, label, valueText, accentColor = "#FF6B1A" }) => {
  const p = clamp01(progress);
  const circ = 2 * Math.PI * radius;
  const dash = circ * p;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r={radius} fill="#0A0D15" fillOpacity={0.78} stroke="#FFFFFF" strokeOpacity={0.14} strokeWidth={4} />
      <circle
        r={radius}
        fill="none"
        stroke={accentColor}
        strokeWidth={5}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90)"
      />
      <text x={0} y={4} textAnchor="middle" fill="#F8FAFC" fontSize={24} fontWeight={800} fontFamily="Consolas, monospace">
        {valueText}
      </text>
      <text x={0} y={24} textAnchor="middle" fill="#94A3B8" fontSize={12} fontWeight={700} fontFamily="Consolas, monospace" letterSpacing={1.4}>
        {label}
      </text>
    </g>
  );
};
