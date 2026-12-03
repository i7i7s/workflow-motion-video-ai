/**
 * 10 Composable, Customizable Studio Animation Presets
 * Designed as modular building blocks (NOT rigid templates). Combine & override any field
 * per scene to achieve distinctive visual identity across any niche.
 */
import type { SpringConfig } from "./physics";

export type ParticleMode =
  | "float"
  | "attraction"
  | "dispersion"
  | "energyTrail"
  | "morphSphere"
  | "morphHelix"
  | "morphRing";

export type TransitionStyle =
  | "irisBladeWipe"
  | "liquidMorphMask"
  | "radialZoomBlur"
  | "geometricShutterSlice"
  | "cameraFlashLeak"
  | "zDepthPushThrough";

export interface AnimationPreset {
  id: string;
  name: string;
  intent: string;
  camera: {
    fovStart: number;
    fovEnd: number;
    orbitDegrees: number;
    dollyDeltaZ: number;
    breathingAmp: number;
    speedRampSteepness: number;
  };
  spring: Required<SpringConfig>;
  particles: {
    mode: ParticleMode;
    count: number;
    speed: number;
    audioReactivity: number;
  };
  lighting: {
    volumetricCones: boolean;
    stripSweepSpeed: number;
    bloomIntensity: number;
    lensFlareOpacity: number;
    rimColor: string;
    accentColor: string;
  };
  typography: {
    mode: "charMask" | "wordPop" | "trackingExpand" | "hudPlotter";
    trackingStart: number;
    trackingEnd: number;
    staggerFrames: number;
  };
  transitionIn: TransitionStyle;
  transitionOut: TransitionStyle;
}

export const ANIMATION_PRESETS: Record<string, AnimationPreset> = {
  cinematicIntro: {
    id: "cinematicIntro",
    name: "Cinematic Intro",
    intent: "Immediate Frame 0 visual hook with sweeping volumetric strip-light and dramatic FOV push.",
    camera: { fovStart: 42, fovEnd: 34, orbitDegrees: 18, dollyDeltaZ: -2.4, breathingAmp: 0.045, speedRampSteepness: 3.0 },
    spring: { mass: 1.1, stiffness: 170, damping: 19, fps: 60 },
    particles: { mode: "float", count: 80, speed: 0.7, audioReactivity: 0.35 },
    lighting: { volumetricCones: true, stripSweepSpeed: 1.3, bloomIntensity: 0.9, lensFlareOpacity: 0.45, rimColor: "#38BDF8", accentColor: "#FF6B1A" },
    typography: { mode: "trackingExpand", trackingStart: 10, trackingEnd: 2, staggerFrames: 2 },
    transitionIn: "cameraFlashLeak",
    transitionOut: "zDepthPushThrough",
  },
  extreme3DReveal: {
    id: "extreme3DReveal",
    name: "Extreme 3D Reveal",
    intent: "Hierarchical staggered exploded assembly with anticipation twist, mass-weighted cascade, and orbital sweep.",
    camera: { fovStart: 36, fovEnd: 30, orbitDegrees: 42, dollyDeltaZ: 2.8, breathingAmp: 0.038, speedRampSteepness: 3.4 },
    spring: { mass: 0.95, stiffness: 195, damping: 16, fps: 60 },
    particles: { mode: "dispersion", count: 120, speed: 1.1, audioReactivity: 0.55 },
    lighting: { volumetricCones: true, stripSweepSpeed: 1.8, bloomIntensity: 1.15, lensFlareOpacity: 0.35, rimColor: "#7DD3FC", accentColor: "#FF6B1A" },
    typography: { mode: "hudPlotter", trackingStart: 2, trackingEnd: 1.5, staggerFrames: 1.5 },
    transitionIn: "zDepthPushThrough",
    transitionOut: "irisBladeWipe",
  },
  futuristicTechnology: {
    id: "futuristicTechnology",
    name: "Futuristic Technology",
    intent: "High-precision holographic depth grids, traveling energy trails, and razor-sharp HUD telemetry.",
    camera: { fovStart: 38, fovEnd: 29, orbitDegrees: 30, dollyDeltaZ: -1.8, breathingAmp: 0.03, speedRampSteepness: 3.8 },
    spring: { mass: 0.8, stiffness: 240, damping: 20, fps: 60 },
    particles: { mode: "energyTrail", count: 140, speed: 1.6, audioReactivity: 0.7 },
    lighting: { volumetricCones: true, stripSweepSpeed: 2.2, bloomIntensity: 1.35, lensFlareOpacity: 0.5, rimColor: "#22D3EE", accentColor: "#818CF8" },
    typography: { mode: "charMask", trackingStart: 4, trackingEnd: 1.2, staggerFrames: 1.2 },
    transitionIn: "geometricShutterSlice",
    transitionOut: "radialZoomBlur",
  },
  scientificExplainer: {
    id: "scientificExplainer",
    name: "Scientific Explainer",
    intent: "Color-coded physical cause-and-effect clarity with smooth macro tracking along force/light paths.",
    camera: { fovStart: 35, fovEnd: 28, orbitDegrees: 24, dollyDeltaZ: -1.2, breathingAmp: 0.025, speedRampSteepness: 2.6 },
    spring: { mass: 1.0, stiffness: 180, damping: 21, fps: 60 },
    particles: { mode: "morphHelix", count: 95, speed: 0.9, audioReactivity: 0.4 },
    lighting: { volumetricCones: false, stripSweepSpeed: 1.0, bloomIntensity: 0.75, lensFlareOpacity: 0.2, rimColor: "#34D399", accentColor: "#38BDF8" },
    typography: { mode: "hudPlotter", trackingStart: 2, trackingEnd: 1, staggerFrames: 2 },
    transitionIn: "liquidMorphMask",
    transitionOut: "zDepthPushThrough",
  },
  dynamicProductShowcase: {
    id: "dynamicProductShowcase",
    name: "Dynamic Product Showcase",
    intent: "Commercial dark-studio hero lighting with sweeping specular highlights and tactile mechanical settle.",
    camera: { fovStart: 36, fovEnd: 32, orbitDegrees: 35, dollyDeltaZ: -0.9, breathingAmp: 0.04, speedRampSteepness: 2.8 },
    spring: { mass: 1.2, stiffness: 165, damping: 20, fps: 60 },
    particles: { mode: "float", count: 65, speed: 0.55, audioReactivity: 0.25 },
    lighting: { volumetricCones: true, stripSweepSpeed: 1.5, bloomIntensity: 0.95, lensFlareOpacity: 0.55, rimColor: "#E2E8F0", accentColor: "#FF6B1A" },
    typography: { mode: "trackingExpand", trackingStart: 8, trackingEnd: 1.5, staggerFrames: 2 },
    transitionIn: "irisBladeWipe",
    transitionOut: "cameraFlashLeak",
  },
  macroDetailExploration: {
    id: "macroDetailExploration",
    name: "Macro Detail Exploration",
    intent: "Shallow-telephoto intimate push-in showcasing precision coatings, gears, sensors, or micro-mechanisms.",
    camera: { fovStart: 32, fovEnd: 24, orbitDegrees: 14, dollyDeltaZ: -3.2, breathingAmp: 0.02, speedRampSteepness: 2.4 },
    spring: { mass: 1.05, stiffness: 160, damping: 22, fps: 60 },
    particles: { mode: "float", count: 55, speed: 0.35, audioReactivity: 0.3 },
    lighting: { volumetricCones: true, stripSweepSpeed: 0.9, bloomIntensity: 1.05, lensFlareOpacity: 0.4, rimColor: "#38BDF8", accentColor: "#F59E0B" },
    typography: { mode: "hudPlotter", trackingStart: 2, trackingEnd: 1, staggerFrames: 1.8 },
    transitionIn: "zDepthPushThrough",
    transitionOut: "radialZoomBlur",
  },
  kineticTypography: {
    id: "kineticTypography",
    name: "Kinetic Typography",
    intent: "Audio-synchronized bold character/word motion backed by living geometric parallax and depth glow.",
    camera: { fovStart: 40, fovEnd: 36, orbitDegrees: 10, dollyDeltaZ: -0.8, breathingAmp: 0.05, speedRampSteepness: 3.6 },
    spring: { mass: 0.75, stiffness: 260, damping: 18, fps: 60 },
    particles: { mode: "attraction", count: 90, speed: 1.25, audioReactivity: 0.85 },
    lighting: { volumetricCones: false, stripSweepSpeed: 1.6, bloomIntensity: 0.85, lensFlareOpacity: 0.3, rimColor: "#FF6B1A", accentColor: "#F8FAFC" },
    typography: { mode: "wordPop", trackingStart: 5, trackingEnd: 0, staggerFrames: 1.5 },
    transitionIn: "geometricShutterSlice",
    transitionOut: "liquidMorphMask",
  },
  particleExplosion: {
    id: "particleExplosion",
    name: "Particle Explosion",
    intent: "High-impact climax burst synchronizing radial particle dispersion with audio onset & camera recoil.",
    camera: { fovStart: 30, fovEnd: 42, orbitDegrees: 22, dollyDeltaZ: 2.2, breathingAmp: 0.06, speedRampSteepness: 4.0 },
    spring: { mass: 0.7, stiffness: 280, damping: 14, fps: 60 },
    particles: { mode: "dispersion", count: 220, speed: 2.1, audioReactivity: 0.95 },
    lighting: { volumetricCones: true, stripSweepSpeed: 2.5, bloomIntensity: 1.45, lensFlareOpacity: 0.7, rimColor: "#38BDF8", accentColor: "#FF6B1A" },
    typography: { mode: "wordPop", trackingStart: 6, trackingEnd: 0.5, staggerFrames: 1 },
    transitionIn: "radialZoomBlur",
    transitionOut: "cameraFlashLeak",
  },
  seamlessMorphing: {
    id: "seamlessMorphing",
    name: "Seamless Morphing",
    intent: "Fluid geometric & particle state transformation (e.g., Mark I -> Mark II or concept A -> concept B).",
    camera: { fovStart: 35, fovEnd: 35, orbitDegrees: 50, dollyDeltaZ: 0, breathingAmp: 0.032, speedRampSteepness: 3.2 },
    spring: { mass: 0.9, stiffness: 205, damping: 17, fps: 60 },
    particles: { mode: "morphRing", count: 150, speed: 1.3, audioReactivity: 0.6 },
    lighting: { volumetricCones: true, stripSweepSpeed: 1.7, bloomIntensity: 1.1, lensFlareOpacity: 0.45, rimColor: "#A78BFA", accentColor: "#38BDF8" },
    typography: { mode: "charMask", trackingStart: 4, trackingEnd: 1, staggerFrames: 1.5 },
    transitionIn: "liquidMorphMask",
    transitionOut: "liquidMorphMask",
  },
  cinematicOutro: {
    id: "cinematicOutro",
    name: "Cinematic Outro",
    intent: "Satisfying magnetic snap-lock conclusion with golden rim glint, perspective spec lock, and clean brand hold.",
    camera: { fovStart: 32, fovEnd: 36, orbitDegrees: 14, dollyDeltaZ: 1.4, breathingAmp: 0.028, speedRampSteepness: 2.5 },
    spring: { mass: 1.15, stiffness: 185, damping: 21, fps: 60 },
    particles: { mode: "attraction", count: 75, speed: 0.65, audioReactivity: 0.3 },
    lighting: { volumetricCones: true, stripSweepSpeed: 1.1, bloomIntensity: 1.0, lensFlareOpacity: 0.5, rimColor: "#F59E0B", accentColor: "#FF6B1A" },
    typography: { mode: "trackingExpand", trackingStart: 7, trackingEnd: 2, staggerFrames: 2 },
    transitionIn: "irisBladeWipe",
    transitionOut: "cameraFlashLeak",
  },
};

/** Customize or blend any preset cleanly without mutating the registry */
export function customizePreset(
  presetId: keyof typeof ANIMATION_PRESETS,
  overrides: {
    camera?: Partial<AnimationPreset["camera"]>;
    spring?: Partial<AnimationPreset["spring"]>;
    particles?: Partial<AnimationPreset["particles"]>;
    lighting?: Partial<AnimationPreset["lighting"]>;
    typography?: Partial<AnimationPreset["typography"]>;
    transitionIn?: TransitionStyle;
    transitionOut?: TransitionStyle;
  }
): AnimationPreset {
  const base = ANIMATION_PRESETS[presetId];
  return {
    ...base,
    camera: { ...base.camera, ...(overrides.camera || {}) },
    spring: { ...base.spring, ...(overrides.spring || {}) },
    particles: { ...base.particles, ...(overrides.particles || {}) },
    lighting: { ...base.lighting, ...(overrides.lighting || {}) },
    typography: { ...base.typography, ...(overrides.typography || {}) },
    transitionIn: overrides.transitionIn ?? base.transitionIn,
    transitionOut: overrides.transitionOut ?? base.transitionOut,
  };
}
