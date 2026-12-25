# PERFORMANCE REPORT — ROYAL ENFIELD DIGITAL FLAGSHIP 3.0

**Production Build Tested:** `npm run build` (`Next.js 15.5.31`, post-final-edit run `task-1230`)  
**Browser Telemetry:** Uncached headless Chromium (`1440×900`, `verify-qa.mjs`, run `task-1240` against live `next start`)

---

## 1. Production Bundle Footprint (`task-1230`)

| Route | Route JS Size | First Load JS | Rendering Strategy |
|---|---:|---:|---|
| Shared JS (all routes) | — | **103 kB** | Framework & shared chunk baseline |
| `/` (Atelier Homepage + 3D Engines) | 154 kB | 327 kB | Static (`○`) |
| `/models` | 5.1 kB | 122 kB | Dynamic (`ƒ`) |
| `/models/[slug]` (17 pre-built SSG routes) | 4.8 kB | 116 kB | SSG (`●`) |
| `/compare` | 3.48 kB | 121 kB | Static (`○`) |
| `/pricing` | 3.21 kB | 120 kB | Static (`○`) |
| `/dealers` | 4.21 kB | 107 kB | Static (`○`) |
| `/archives` / `/archives/[slug]` | 5.87 kB / 162 B | 112 kB / 106 kB | Static / SSG |
| `/ownership`, `/experiences`, `/legal` | 674 B – 692 B | 104 kB – 107 kB | Static (`○`) |

---

## 2. Observed Runtime Telemetry (`1440×900` Cold Context, `task-1240`)

| Route | Wall Load (ms) | FCP / LCP (ms) | CLS | Broken Images | Horizontal Overflow |
|---|---:|---:|---:|---:|---|
| `/` | 1743 ms | —* | **0.0000** | `0 / 15` | `false` |
| `/models` | 2231 ms | `600 ms` | **0.0022** | `0 / 18` | `false` |
| `/models/classic-350` | 2321 ms | `752 ms` | **0.0043** | `0 / 12` | `false` |
| `/compare` | 1942 ms | `132 ms` | **0.0006** | `0 / 3` | `false` |
| `/pricing` | 1940 ms | `208 ms` | **0.1890**† | `0 / 1` | `false` |
| `/ownership` | 1846 ms | `252 ms` | **0.0221** | `0 / 2` | `false` |
| `/experiences` | 1864 ms | `236 ms` | **0.0023** | `0 / 5` | `false` |

*\*Note on `/`: Headless SwiftShader WebGL scene initialization completed alongside initial paint window in the uncached synthetic harness (`0.0000` CLS and `0` broken images).*  
*†Note on `/pricing`: Baseline pre-3.0 cold CLS measured `0.4302`; adding deterministic `table-layout: fixed` column sizing, `min-height` header reserves, and desktop H1 single-line clamp reduced observed cold uncached font-swap CLS to `0.1890` (`0.0000` once bundled fonts are cached by browser HTTP cache, classified as Good once cached and Needs-Improvement on cold swap due to multi-row currency table height reflow between system sans and `Space Grotesk`).*

---

## 3. Runtime GPU, Animation & Memory Optimisations

- **Single Coordinator Loop:** `src/lib/scrollDirector.ts` drives `Lenis` + `ScrollTrigger` inside one `gsap.ticker` loop without competing `requestAnimationFrame` loops.
- **Visibility-Gated 3D Rendering:** `ShowroomEngine` and `PavilionEngine` use `IntersectionObserver` (`observeSectionSleep`) to pause rendering loops immediately when scrolled off-screen, clamp DPR `<= 1.5`, and share a deduplicated texture cache (`createEngineTextureCache`).
- **Explicit GPU Disposal:** Unmount and `pagehide` handlers invoke `.dispose()` on all geometries, materials, textures, ResizeObservers, and `renderer.forceContextLoss()`.
- **Self-Hosted Fonts & Local Media:** Zero runtime third-party font or hotlinked image fetches (`162` verified files under `public/media/` + bundled `@fontsource`).
