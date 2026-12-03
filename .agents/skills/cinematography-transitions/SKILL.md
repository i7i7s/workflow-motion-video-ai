---
name: cinematography-transitions
description: Professional videographer camera movement, seamless in-camera transitions, speed ramping, mechanical physics, and J-cut/L-cut audio continuity for 3D, Remotion, HyperFrames, and hybrid AI video.
---

# Cinematography & Videographer Transitions Skill

Amateur motion graphics look stiff because objects slide linearly while a static camera cuts awkwardly between slides. Professional videography creates **flow**: every camera move is motivated by the subject's energy, every transition happens *through* motion or geometry, and audio leads the eye before every cut.

## 1. The 6 Golden Laws of Fluid Camera & Motion

1. **Never Freeze the Camera (Continuous Motivated Flow):** Use C1-continuous camera paths (monotone Hermite / smooth orbital curves) with gentle inertia and subtle optical breathing. Never ease a camera to a hard dead stop between beats unless executing an intentional dramatic hold.
2. **Hierarchical Staggered Motion (Zero Lockstep):** Never animate 15 parts with one shared `0 -> 1` scalar. Separate parts by physical sequence and mass:
   - Unlock twist / anticipation counter-pulse first (3 to 6 frames).
   - Outer housings detach before inner mechanisms emerge.
   - Internal layers cascade sequentially (`0.04s to 0.12s` stagger per element) with subtle damped spring settle (`1.5% to 4%` overshoot on lightweight parts, near-critically-damped on heavy glass/metal).
   - Subtle offset micro-hover while suspended (`1 to 2 mm` phase-shifted sine drift) so the frame stays alive without distracting.
3. **Speed Ramping (Slow -> Fast -> Slow):** Transition between wide overview and tight macro detail by accelerating cleanly through the middle of the camera move, then decelerating silky-smooth onto the focal target.
4. **Dynamic Focal Length Storytelling (Live FOV Rack):** Pair physical camera distance with FOV shifts (`38 deg` establishing scale -> `28 deg` telephoto compression on internal hero elements -> `34 deg` clean closing silhouette). Always call `camera.updateProjectionMatrix()` every frame when FOV animates!
5. **Physical Cause & Effect (Coupled Mechanisms):** When an iris closes, the passing light beam *must* physically narrow and change intensity. When linear motors fire, an electromagnetic pulse travels along the coils *while* the floating lens group accelerates along its titanium guide rails.
6. **Dynamic Studio Lighting (Moving Strip-Light Sweeps):** Static lights make PBR glass and anodized metal look like plastic. Sweep a soft specular strip-light across curved glass and barrel contours in sync with camera beats so coatings glint naturally like a live studio commercial.

---

## 2. Seamless Videographer Transition Playbook (No Cheap Plug-in Wipes!)

| Transition Technique | How It Works | Best Moment to Use |
|---|---|---|
| **Match Cut on Geometry / Action** | End Shot A on a circular aperture or rotating ring; start Shot B with the exact same circle/motion velocity. | Switching from exterior barrel to internal 11-blade iris or camera sensor. |
| **Z-Depth Push-Through** | Camera dives physically *through* a front glass element or opening gap until glass fills the frame, emerging inside the mechanism. | Entering a teardown or jumping from macro surface to internal physics. |
| **Whip-Rotate / Whip-Pan** | Rapid rotational sweep with matching exit/entry angular velocity (paired with brief directional swoosh SFX). | Fast energy pivot between two contrasting setups or before/after specs. |
| **Mechanical Shutter / Iris Wipe** | 2 to 3 frame intentional aperture snap or shutter curtain blink timed directly to a crisp metallic click. | High-impact beat change or spec lock. |
| **Explode-to-Reassemble Snap** | Slow ease-out expansion -> floating inspection -> swift ease-in magnetic snap-lock with 2-frame camera micro-recoil. | Signature closing beat that delivers physical satisfaction. |

---

## 3. Audio-First Continuity (J-Cut & L-Cut Rules)

Sound makes visual transitions feel twice as smooth:

- **J-Cut (Audio Leads Visual by 0.15s to 0.35s):** Start the mechanical unlock click, rising air whoosh, or next narration phrase *just before* the camera accelerates or parts separate. The brain anticipates the move so it feels effortless.
- **L-Cut (Audio Trails Visual):** Let glass shimmer resonance or room-tone reverb decay softly across the start of the next beat instead of hard-chopping audio tails.
- **Tactical Micro-Silence:** Drop background energy for `0.15s to 0.25s` immediately before the hero mechanical snap so the impact hits twice as hard.

---

## 4. 9:16 Vertical Framing Discipline (TikTok · Reels · Shorts)

- Orient tall or elongated hardware (lenses, towers, devices) along the vertical or steep diagonal (`~70 deg to 90 deg`) axis so exploded layers utilize the full vertical height inside the **Universal Safe Zone** (`X: 72..900 px`, `Y: 260..1380 px`).
- Keep active callout boxes on the clean left or top-left column (`X <= 880 px`), NEVER behind the right-hand Like/Comment/Share button rail (`X > 900 px`) or the bottom caption bar (`Y > 1380 px`).
- Render at **60 FPS** locally whenever GPU hardware encoding (`h264_nvenc`) is available so fast mechanical snaps, iris clicks, and camera speed ramps look genuinely fluid on modern 120Hz phone screens.
