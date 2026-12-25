# IMPROVEMENT & IMPLEMENTATION PLAN

**Project:** Royal Enfield — Pure Motorcycling Digital Flagship 2.0  
**Mode:** Greenfield Complete Implementation  

---

## Phase 01 — Discovery & Research (Completed)
- Verified `e:\RE` is empty and checked Node `v22.18.0`, npm `11.2.0`, Python `3.13.5`, and Playwright browser cache.
- Scraped and cross-verified all 17 active Royal Enfield India model pages, technical brochures (PDFs), variant colourways, and Ex-Showroom prices (`royalenfield.com/in/en/`).
- Verified `Scram 411` redirects permanently to `Scram 440` and separated it into a Reference Directory.
- Verified Royal Enfield India's authorized dealer directory (`4,031` locations across `36` states/UTs and `1,119` cities) and Garage Café Goa details.
- Queried Wikimedia Commons for high-resolution `CC BY` / `CC BY-SA` / `Public Domain` photographs of classic models, Redditch, Ladakh/Khardung La, and Bonneville racing.

## Phase 02 — Art Direction & Design System
- Configure `next.config.ts`, `tsconfig.json` (`strict: true`), and install `@fontsource-variable/saira`, `three`, `@types/three`, `gsap`, `lenis`, `zod`, `playwright`, and `@axe-core/playwright`.
- Author `src/styles/tokens.css` with Foundry Ink (`#0D0C0A`), Cast Slate (`#171614`), Deep Charcoal (`#24211D`), Pewter (`#8A857C`), Aged Bone (`#E3DCD0`), Exhibition Parchment (`#F4EFE6`), Brushed Brass (`#C59B43`), Heritage Crimson (`#B82927`), Warm Steel (`#B7B2A9`), and Muted Leather (`#775744`).
- Implement pointer-responsive Saira Variable (`wdth` `55–115`) `KineticHeading` with zero layout shift (locked span width) and `sr-only` accessibility text.

## Phase 03 — Authentic Media Foundation
- Generate 2 bespoke **Architectural Concept Renders** (`hero-exterior.png`, `hero-interior.png`) via `image-generator` containing dusk cast-iron/brick/glass pavilion architecture only (no motorcycles inside AI renders).
- Download and verify local integrity (dimensions, non-zero size, aspect ratio) of authentic OEM studio cutouts, factory colour variants, engine macro photos, and gallery photography for all 17 active India models under `public/media/bikes/<slug>/`.
- Download verified Wikimedia Commons `CC BY` / `CC BY-SA` / `Public Domain` images into `public/media/heritage/`.
- Populate `src/data/assetManifest.ts` and `ASSET_MANIFEST.md` logging exact resolution, license, source URL, and attribution for every single file.

## Phase 04 — Architectural Walk-In (Hero, Showroom & Pavilion)
- **Hero Arrival (`ArrivalSection` + `ArrivalEngine`):** Immediate SSR `<img>` first frame, progressive scroll-driven architectural portal walk-in, 4 timed editorial statements, KPI strip, and clean reduced-motion / no-WebGL degradation.
- **Flagship Showroom (`ShowroomSection` + `ShowroomEngine`):** 5 flagship India motorcycles (`Classic 350`, `Himalayan 450`, `Interceptor 650`, `Continental GT 650`, `Super Meteor 650`) on chamfered basalt/brass plinths with 4 overhead softbox baffles, subtle atmospheric dust, floor reflection, mobile `3+2` bottom dock (`>= 44px` hit targets), WebGL-disabled HTML fallback grid, and full-screen Studio Inspector dialog (`Museum Softbox` / `Brass Atelier` lighting toggle, genuine variant photo switching, specs, Save to Garage, Book Test Ride).
- **Heritage Exhibition Pavilion (`PavilionSection` + `PavilionEngine`):** 4 chapters (`Redditch & Madras`, `Himalayan Expeditions`, `The 650 Twin Story`, `Pure Motorcycling`) with spring-damped navigation, angled backlit murals + legible `CanvasTexture` bottom placards, brass floor strips, hairline walk progress, keyboard `ArrowLeft`/`ArrowRight`, and `Skip Pavilion ↓`.

## Phase 05 — Motorcycle Families, Engineering, Dispatches, Reown & Footer
- Pauseable angled marquee (`OffersMarquee`), desktop skewed family blades / mobile accordions (`FamiliesSection`), 4-tab hardware dossier (`EngineeringSection`), curved editorial carousel + lightbox (`DispatchesSection`), Reown vs Discovery split (`ExchangeSection`), and bolted cast-brass & crimson badge plate footer (`Footer`).

## Phase 06 — Full Multi-Route Application
- `/models` + `/models/[slug]` (SSG, `1.45×` pointer-follow macro zoom pan, full colour gallery, specs, `Recently Inspected`, lightbox).
- `/compare` (2–3 bikes, specification category tabs, highlight differences toggle, URL + `localStorage` sync).
- `/pricing` (city selector + Ex-Showroom vs RTO/Insurance breakdown notice + `Intl.NumberFormat("en-IN")`).
- `/dealers` (real authorized India dealer search by State, City, PIN, and Sales/Service/Spares type via `dealers.json` + `/api/dealers`).
- `/ownership`, `/experiences`, `/archives`, `/archives/[slug]`, `/legal`, `/sitemap.xml`, `/robots.txt`, and `POST /api/enquiries`.

## Phase 07 — Automated Gates, Visual Inspection & Reporting
- Wire `scripts/check-catalog.mjs` into `npm run build`.
- Run `npm run check:catalog; npm run typecheck; npm run build`.
- Execute Playwright E2E + WebGL fallback + responsive (320×568 to 1920×1080) + `@axe-core/playwright` WCAG 2.2 AA matrix across Chromium & WebKit (`workers: 1`).
- Capture `.playwright-qa/*.png` screenshots across all routes/viewports, inspect visually via `read_file`, fix any alignment/typography/aspect/responsive flaws, re-verify, and author final delivery reports.
