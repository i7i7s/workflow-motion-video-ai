# Credits, Open-Source Attribution & License Register

This project integrates open-source libraries, rendering engines, CLI toolkits, and optional commercial AI services. Every third-party component is installed cleanly via `package.json`, `requirements.txt`, or `tools/manifest.json` (`scripts/setup.ps1` / `scripts/setup.sh`) rather than committing third-party binaries or model weights to GitHub.

---

## 1. Core Video, 3D & Motion Engines (npm / System)

| Tool / Library | Role in Studio | License | Source / Attribution |
|---|---|---|---|
| **Remotion** (`remotion`, `@remotion/*`) | Deterministic frame-by-frame React video engine, `<ThreeCanvas>`, motion blur, transitions, Zod props | Remotion License (Free for individuals & small teams ≤3; commercial license for larger orgs) | https://github.com/remotion-dev/remotion |
| **HyperFrames** (`hyperframes`) | Open-source HTML/CSS/GSAP-to-MP4 engine & visual studio by HeyGen | Apache-2.0 | https://github.com/heygen-com/hyperframes |
| **FFmpeg & FFprobe** | Local hardware NVENC (`h264_nvenc` / `hevc_nvenc`) & `libx264` encoding, audio ducking, `-14 LUFS` loudnorm, `blackdetect`, contact sheets, QC probing | LGPL v2.1+ / GPL v2+ (build-dependent) | https://ffmpeg.org |
| **Three.js** (`three`) | WebGL / PBR 3D optical, hardware, and camera mechanism rendering | MIT | https://github.com/mrdoob/three.js |
| **React Three Fiber & Drei** (`@react-three/fiber`, `@react-three/drei`) | Declarative React bindings and helpers for Three.js | MIT | https://github.com/pmndrs/react-three-fiber |
| **GSAP** (`gsap`) | Precision timeline choreography & easing engine | Standard "No Charge" GreenSock License | https://github.com/greensock/GSAP |
| **Anime.js** (`animejs`) | Lightweight spring/timeline animation library | MIT | https://github.com/juliangarnier/anime |
| **Motion** (`motion`) | Spring physics & layout animation library | MIT | https://github.com/motiondivision/motion |
| **Lottie-Web** (`lottie-web`) | Vector JSON animation playback | MIT | https://github.com/airbnb/lottie-web |
| **D3.js** (`d3`) | Data-driven SVG charts, diagrams, and visualizations | ISC | https://github.com/d3/d3 |
| **Two.js** (`two.js`) | 2D vector drawing API | MIT | https://github.com/jonobr1/two.js |
| **Tone.js** (`tone`) | Web Audio API procedural SFX & music synthesis | MIT | https://github.com/Tonejs/Tone.js |
| **Postprocessing** (`postprocessing`) | Three.js bloom/DOF/filmic post-processing passes | Zlib | https://github.com/pmndrs/postprocessing |
| **Zod** (`zod`) | Runtime schema validation for parameterized scene props & JSON contracts | MIT | https://github.com/colinhacks/zod |
| **Playwright Core / Puppeteer Core** | Headless browser rendering, screenshot capture & visual verification | Apache-2.0 | https://playwright.dev |
| **ElevenLabs JS & Python SDKs** (`@elevenlabs/elevenlabs-js`, `elevenlabs`) | Official Text-to-Speech & word-level timestamp alignment API | MIT (SDK) / Commercial API | https://elevenlabs.io |
| **Google GenAI SDK** (`@google/genai`, `google-genai`) | Gemini API client (text agents, vision QC, Imagen, Veo) | Apache-2.0 | https://github.com/googleapis/js-genai |

---

## 2. Python Media & Scientific Motion Stack (`requirements.txt`)

| Package | Role | License | Free / Local? |
|---|---|---|---|
| **edge-tts** | Free fallback TTS + word boundary timestamps for zero-cost drafts | LGPL-3.0 | 100% Free |
| **ManimGX** (`manimgx`) | GPU-accelerated 3Blue1Brown-style mathematical & 3D explainer animation | MIT | 100% Free & Local |
| **Pillow** (`PIL`) | Raster image generation, contact sheets, PNG/ICO brand asset export | HPND / MIT-CMU | 100% Free & Local |
| **NumPy / SciPy** | Procedural DSP audio synthesis (mechanical clicks, risers, foley) | BSD-3-Clause | 100% Free & Local |

---

## 3. Open-Source Skill Packs & Reference Toolkits (`tools/manifest.json`)

Installed reproducibly via `npm run setup:win` or `npm run setup:unix` (never bundled raw into GitHub):

| Toolkit | Author / Maintainer | License | Repository |
|---|---|---|---|
| **Lemo-Opuscar** (99 code-rendered film styles) | SecondFirst Pty Ltd / LemoLab | Lemo-Opuscar License (see repo `LICENSE` & `REUSE.toml`) | https://github.com/lemomo-ai/lemo-opuscar |
| **Bang Motion** (6 Indonesian explainer styles) | Bang Tutorial | MIT | https://github.com/bangtutorial/bang-motion |
| **img2threejs** (reference image → procedural Three.js) | img2threejs Contributors | Apache-2.0 | https://github.com/img2threejs/img2threejs |
| **Remotion Skills** (14 official Remotion best-practice skills) | Remotion | MIT | https://github.com/remotion-dev/skills |
| **OpenMotion** (reference-driven motion studio) | Nexu.io | Apache-2.0 | https://github.com/nexu-io/openmotion |
| **Brag** (launch video generator) | Shunit Haviv Hakimi / Latent Spaces | MIT | https://github.com/latent-spaces/brag |
| **Transitions.dev** (43+ tuned UI transitions) | Jakub Antalik | Transitions.dev License | https://github.com/Jakubantalik/transitions.dev |
| **React Bits** (animated UI component references) | David Haz | MIT + Commons Clause v1.0 | https://github.com/DavidHDev/react-bits |
| **Gemini Skills / DemoLab / API CLI** | Google Gemini Team | Apache-2.0 | https://github.com/google-gemini |
| **Blender Skills** (28 Blender 5.x workflow skills) | EL4CTEO | MIT | https://github.com/EL4CTEO/blender-skills |
| **iArt Motion Skills** (9 packs / 22 skills) | iart.ai | MIT | https://github.com/iart-ai |

---

## 4. Paid API Services vs. Free / Open-Source Alternatives

No paid API is required to run the core local studio, write agent Markdown outputs, render 9:16 GPU videos, or run QC.

| Capability | Commercial API Option (`.env` key) | Cost Model | 100% Free / Open-Source Alternative Included |
|---|---|---|---|
| **Voiceover (TTS + Timestamps)** | ElevenLabs (`ELEVENLABS_API_KEY`) | Paid per character (free tier ~10k chars/mo) | `edge-tts` (`--draft` mode), Piper TTS, or local microphone recording |
| **AI Text Agents (10 Social + 12 Production)** | Gemini (`GEMINI_API_KEY`), OpenAI (`OPENAI_API_KEY`), or Anthropic (`ANTHROPIC_API_KEY`) | Pay-per-token | **Ollama** (`OLLAMA_BASE_URL` local LLM) OR built-in zero-API structured template generator |
| **AI Image / Video B-Roll** | fal.ai (`FAL_KEY`), Replicate, Gemini Imagen/Veo | Pay-per-generation | Procedural 3D Three.js + Remotion + HyperFrames + ManimGX (100% local & free) |
| **SFX & BGM** | Freesound API / Epidemic / Artlist | Freemium / Sub | Procedural Python DSP + Tone.js + CC0 Freesound packs |
| **Video Rendering** | Cloud render farms (NOT required) | Paid per render minute | **100% Local PC Rendering** (Intel Core i9 + NVIDIA RTX NVENC hardware encoding) |
