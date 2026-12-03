/**
 * Studio 3D VFX & Lighting Primitives for @remotion/three (100% Deterministic — NO useFrame!)
 * Provides Volumetric Cones, Multi-Mode Particle Systems (float, attraction, dispersion,
 * energyTrail, morphSphere/Helix/Ring), Animated Perspective Depth Grids, and Studio Strip-Light Sweeps.
 */
import React, { useMemo } from "react";
import * as THREE from "three";
import "@react-three/fiber";
import { createSeededRandom, clamp01, lerp } from "./physics";
import type { ParticleMode } from "./presets";

/** Sweeping Volumetric Light Rig + Soft God-Ray Cones + Audio-Reactive Accent Bounce */
export const VolumetricLightRig: React.FC<{
  t: number;
  sweepSpeed?: number;
  accentColor?: string;
  rimColor?: string;
  audioEnergy?: number;
  showCones?: boolean;
}> = ({
  t,
  sweepSpeed = 1.4,
  accentColor = "#FF6B1A",
  rimColor = "#38BDF8",
  audioEnergy = 0,
  showCones = true,
}) => {
  const az = t * sweepSpeed * 0.65;
  const keyX = Math.sin(az) * 7.8;
  const keyZ = Math.cos(az) * 6.5;
  const boost = 1 + clamp01(audioEnergy) * 0.45;

  return (
    <group>
      <ambientLight intensity={0.38} color="#CBD5E1" />
      <directionalLight
        position={[keyX, 6.8, Math.max(3.2, keyZ + 3.0)]}
        intensity={2.45 * boost}
        color="#FFF7ED"
      />
      <directionalLight
        position={[-keyX * 0.9, -1.8, -5.8]}
        intensity={1.9 * boost}
        color={rimColor}
      />
      <pointLight
        position={[Math.cos(az * 0.8) * 3.8, 1.5, 3.4]}
        intensity={(0.75 + audioEnergy * 1.8)}
        color={accentColor}
        distance={14}
      />

      {/* Translucent Volumetric Studio Light Cones (Additive depth atmosphere) */}
      {showCones && (
        <group>
          <mesh position={[-3.2 + Math.sin(t * 0.4) * 0.8, 4.6, -3.2]} rotation={[0.18, 0, -0.32]}>
            <cylinderGeometry args={[0.35, 3.6, 13.5, 28, 1, true]} />
            <meshBasicMaterial
              color={rimColor}
              transparent
              opacity={0.045 * boost}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[3.4 + Math.cos(t * 0.35) * 0.7, 4.2, -3.6]} rotation={[0.14, 0, 0.34]}>
            <cylinderGeometry args={[0.28, 3.1, 12.8, 28, 1, true]} />
            <meshBasicMaterial
              color={accentColor}
              transparent
              opacity={0.04 * boost}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

/**
 * Multi-Mode Deterministic 3D Particle System
 * Supports float, attraction, dispersion, energyTrail, morphSphere, morphHelix, morphRing.
 */
export const StudioParticleField: React.FC<{
  t: number;
  mode?: ParticleMode;
  progress?: number; // 0..1 animation progress for dispersion/attraction/morph
  count?: number;
  seed?: number;
  primaryColor?: string;
  secondaryColor?: string;
  audioEnergy?: number;
  spread?: number;
}> = ({
  t,
  mode = "float",
  progress = 0.5,
  count = 110,
  seed = 9001,
  primaryColor = "#38BDF8",
  secondaryColor = "#FF6B1A",
  audioEnergy = 0,
  spread = 7.5,
}) => {
  const seeds = useMemo(() => {
    const rng = createSeededRandom(seed);
    return Array.from({ length: count }).map((_, i) => ({
      bx: (rng() - 0.5) * spread,
      by: (rng() - 0.5) * spread * 1.45,
      bz: (rng() - 0.5) * spread * 0.85 - 0.8,
      theta: rng() * Math.PI * 2,
      phi: Math.acos(2 * rng() - 1),
      r: 1.4 + rng() * 2.8,
      speed: 0.45 + rng() * 1.15,
      size: 0.018 + rng() * 0.036,
      phase: rng() * Math.PI * 2,
      isAccent: i % 4 === 0,
    }));
  }, [count, seed, spread]);

  const p = clamp01(progress);
  const pulse = 1 + clamp01(audioEnergy) * 0.65;

  return (
    <group>
      {seeds.map((s, i) => {
        let x = s.bx;
        let y = s.by;
        let z = s.bz;

        if (mode === "float") {
          x += Math.sin(t * s.speed + s.phase) * 0.24;
          y += Math.cos(t * s.speed * 0.78 + s.phase) * 0.30;
          z += Math.sin(t * s.speed * 0.55 + s.phase) * 0.16;
        } else if (mode === "dispersion") {
          const burst = p * (1.8 + s.r * 0.75) * pulse;
          x = Math.sin(s.phi) * Math.cos(s.theta + t * 0.4) * burst;
          y = Math.cos(s.phi) * burst * 1.15;
          z = Math.sin(s.phi) * Math.sin(s.theta + t * 0.4) * burst;
        } else if (mode === "attraction") {
          const inv = 1 - p * 0.78;
          x = s.bx * inv + Math.cos(s.theta + t * 1.6) * 0.55 * (1 - inv);
          y = s.by * inv + Math.sin(s.theta * 1.3 + t * 1.2) * 0.45 * (1 - inv);
          z = s.bz * inv;
        } else if (mode === "energyTrail") {
          const u = ((t * s.speed * 0.35 + i / count) % 1) * 2 - 1;
          const ang = u * Math.PI * 3.5 + s.phase;
          const rad = 1.6 + Math.sin(u * Math.PI) * 0.8 * pulse;
          x = Math.cos(ang) * rad;
          y = u * 5.2;
          z = Math.sin(ang) * rad;
        } else if (mode === "morphSphere") {
          const tx = Math.sin(s.phi) * Math.cos(s.theta + t * 0.6) * 2.4;
          const ty = Math.cos(s.phi) * 2.4;
          const tz = Math.sin(s.phi) * Math.sin(s.theta + t * 0.6) * 2.4;
          x = lerp(s.bx, tx, p);
          y = lerp(s.by, ty, p);
          z = lerp(s.bz, tz, p);
        } else if (mode === "morphHelix") {
          const u = (i / Math.max(1, count - 1)) * 2 - 1;
          const ang = u * Math.PI * 4.5 + t * 1.2 + (i % 2) * Math.PI;
          x = lerp(s.bx, Math.cos(ang) * 1.9, p);
          y = lerp(s.by, u * 4.4, p);
          z = lerp(s.bz, Math.sin(ang) * 1.9, p);
        } else if (mode === "morphRing") {
          const ang = (i / Math.max(1, count)) * Math.PI * 2 + t * 0.9;
          x = lerp(s.bx, Math.cos(ang) * 2.6, p);
          y = lerp(s.by, Math.sin(ang * 2) * 0.35, p);
          z = lerp(s.bz, Math.sin(ang) * 2.6, p);
        }

        const sz = s.size * pulse;
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[sz, 7, 7]} />
            <meshBasicMaterial
              color={s.isAccent ? secondaryColor : primaryColor}
              transparent
              opacity={(s.isAccent ? 0.55 : 0.32) * (0.75 + clamp01(audioEnergy) * 0.45)}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/** Subtle Animated 3D Studio Horizon Floor Grid (keeps background alive with real depth!) */
export const DynamicDepthGrid: React.FC<{
  t: number;
  y?: number;
  color?: string;
  opacity?: number;
}> = ({ t, y = -4.2, color = "#38BDF8", opacity = 0.16 }) => {
  const driftZ = (t * 0.65) % 1.0;
  return (
    <group position={[0, y, driftZ]}>
      <gridHelper args={[28, 28, color, "#1E293B"]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[12, 48]} />
        <meshBasicMaterial color={color} transparent opacity={opacity * 0.28} depthWrite={false} />
      </mesh>
    </group>
  );
};
