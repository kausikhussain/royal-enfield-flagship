<div align="center">

<br />

`SINCE 1901 · MADE LIKE A GUN · PURE MOTORCYCLING · SCROLLING IS WALKING IN`

# ROYAL ENFIELD — DIGITAL FLAGSHIP 3.0

**An architectural 3D exhibition, verified 17-motorcycle India dossier, heritage museum pavilion, and transparent ownership experience engineered with Next.js 15, TypeScript, direct Three.js, GSAP, and Lenis.**

<br />

[![Live Deployment](https://img.shields.io/badge/Vercel-Live%20Production-0B0B0A?style=for-the-badge&logo=vercel&logoColor=B99658)](https://royal-enfield-flagship.vercel.app)
[![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-171715?style=for-the-badge&logo=nextdotjs&logoColor=F9F7F2)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-Direct%20WebGL-0B0B0A?style=for-the-badge&logo=threedotjs&logoColor=B99658)](https://threejs.org/)
[![Playwright QA](https://img.shields.io/badge/Playwright-24%2F24%20Passed-A52B28?style=for-the-badge&logo=playwright&logoColor=F9F7F2)](./docs/reports/FUNCTIONAL_TEST_REPORT.md)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2%20AA-0%20Violations-B99658?style=for-the-badge&labelColor=0B0B0A)](./docs/reports/ACCESSIBILITY_REPORT.md)

<p>
  <a href="https://royal-enfield-flagship.vercel.app"><strong>Visit Live Flagship ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-architectural-walk-in--eight-exhibition-spaces"><strong>Exhibition Spaces</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-catalogue-dossiers--india-utilities"><strong>Routes &amp; Tools</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-architecture--design-system"><strong>Architecture</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-quality-gates--telemetry"><strong>Verification</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-quickstart--environment-variables"><strong>Setup</strong></a>
</p>

<br />

<img src="docs/screenshots/01-arrival-hero.png" alt="Royal Enfield Digital Flagship 3.0 — Architectural Brick & Cast-Iron Arrival with Classic 350 Atrium Centerpiece" width="100%" />

</div>

<br />

---

## Core Mandate — Reality Over Demonstration

Most automotive web concepts compromise authenticity for visual tricks. **Royal Enfield Digital Flagship 3.0** enforces strict product, visual, and API honesty alongside high-craft 3D spatial storytelling:

| Dimension | Engineered Standard |
|---|---|
| **Genuine Product Media** | `162` locally verified assets under `public/media/` — real Royal Enfield India factory cutouts, variant finishes, engine hardware, and gallery frames. Zero CSS `hue-rotate` repaints, zero hotlinked remote images, zero low-poly fake 3D bike primitives. |
| **Verified India Lineup** | `17` active India motorcycles in `src/data/bikes.ts` (`349 cc J-Series` to `743 cc Himalayan 750`), separated strictly from the discontinued `Scram 411` Reference Archive (`scram411` redirects upstream to `scram-440`). Unpublished specs stay explicitly `"Not published"` or `null`. |
| **3D With True Fallback** | Custom direct `Three.js` architectural spaces (`ShowroomEngine`, `PavilionEngine`) featuring honed basalt textures, fluted concrete walls, visibility-gated section sleep (`IntersectionObserver`), GPU disposal (`forceContextLoss`), and an accessible 5-card photographic fallback when WebGL is unavailable or disabled. |
| **Authorised India Dealers** | `4,031` verified Royal Enfield sales, service, and spares locations queryable by state/UT, city, PIN code, centre type, and search query via `GET /api/dealers`. |
| **Honest Enquiry Backend** | `POST /api/enquiries` validates payloads via shared `Zod` schemas, blocks honeypot submissions, enforces sliding-window IP rate limits (`12 req / 60s` + 30s duplicate guard), and returns **`503 SERVICE_UNCONFIGURED`** rather than simulating a fake booking confirmation when CRM/email secrets are absent. |

---

## Architectural Walk-In — Eight Exhibition Spaces

Scrolling behaves as a continuous architectural threshold: arriving outside a cast-iron pavilion at dusk, stepping inside an illuminated motorcycle showroom, walking four chronological museum chambers, and concluding at an industrial brass-bolted gallery plate.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/02-showroom-3d.png">
        <img src="docs/screenshots/02-showroom-3d.png" alt="02 — Five-bay 3D WebGL Flagship Showroom on honed basalt" width="100%" />
      </a>
      <br />
      <strong>02 · The Flagship Showroom (Three.js)</strong>
      <p>Semitransparent volumetric spotlight cones, brass-inlaid plinths, bay reflections, drag-to-walk camera control, ambient acoustic toggle (muted by default), and floating 3D-projected nameplate badges across five flagship models.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/03-showroom-inspector.png">
        <img src="docs/screenshots/03-showroom-inspector.png" alt="03 — Full-screen Himalayan 450 Mana Black Showroom Inspector Dialog" width="100%" />
      </a>
      <br />
      <strong>02B · Multi-View Atelier Inspector</strong>
      <p>Interactive studio, engine hardware, and detail photography switchers paired with authentic colour swatches (<code>Hanle Black</code>, <code>Kamet White</code>, <code>Mana Black</code>), 3 lighting presets (<code>Museum Softbox</code>, <code>Brass Atelier</code>, <code>Dusk Rim</code>), Garage persistence, and Compare actions.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/04-heritage-pavilion.png">
        <img src="docs/screenshots/04-heritage-pavilion.png" alt="03 — Four-room 3D Heritage Exhibition Pavilion corridor" width="100%" />
      </a>
      <br />
      <strong>03 · The Heritage Exhibition Pavilion</strong>
      <p>Four WebGL exhibition rooms (<em>Redditch to Madras</em>, <em>The Spirit of Exploration</em>, <em>The 650 Twin Story</em>, <em>Pure Motorcycling</em>) with offset milestone steles, matte brass exhibit plaques, keyboard arrow controls, and skip navigation.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/05-motorcycle-families.png">
        <img src="docs/screenshots/05-motorcycle-families.png" alt="04 — 12-column asymmetric Motorcycle Families Showcase" width="100%" />
      </a>
      <br />
      <strong>04 · Motorcycle Families Collection</strong>
      <p>Twelve-column architectural split framing six editorial families (<code>Heritage</code>, <code>Adventure</code>, <code>650 Twins</code>, <code>Cruisers</code>, <code>Roadsters</code>, <code>Scramblers</code>) with instant silhouette and Chennai baseline price previews across all 17 India models.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/06-engineering-atelier.png">
        <img src="docs/screenshots/06-engineering-atelier.png" alt="05 — Engineering & Architecture interactive hotspot showcase" width="100%" />
      </a>
      <br />
      <strong>05 · The Engineering Atelier</strong>
      <p>Documented macro mechanical plates covering <code>Harris Performance &amp; Twin-Spar Frames</code>, <code>J-Series 349 cc</code>, <code>Sherpa 452 cc Liquid DOHC</code>, and the <code>648 cc 270° Parallel Twin</code> with interactive component callout pins.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/07-dispatches-journal.png">
        <img src="docs/screenshots/07-dispatches-journal.png" alt="06 — Dispatches & Rider Culture editorial lead spread" width="100%" />
      </a>
      <br />
      <strong>06 · Dispatches &amp; Rider Culture</strong>
      <p>Editorial journal lead spread and topic-filterable dispatch stream (<em>Bonneville Salt Flats 157 mph</em>, <em>Madras Motors 1955</em>, <em>Moto Himalaya</em>) with full Wikimedia Commons photography credits and fullscreen lightbox inspection.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/08-exchange-split.png">
        <img src="docs/screenshots/08-exchange-split.png" alt="07 — Reown Exchange and Discovery high-contrast split band" width="100%" />
      </a>
      <br />
      <strong>07 · Reown &amp; Next Ride Split</strong>
      <p>Dual dark-slate / warm-parchment split uniting official Reown pre-owned exchange enquiries (zero synthetic instant price quotes) with direct access to the 17-model catalogue, India pricing ledger, and authorised dealership finder.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/09-heritage-footer.png">
        <img src="docs/screenshots/09-heritage-footer.png" alt="08 — Bolted Brushed-Brass Enamel Heritage Plate Footer" width="100%" />
      </a>
      <br />
      <strong>08 · Bolted Heritage Plate Footer</strong>
      <p>Architectural closing gallery plate featuring machined corner rivets, serial stamping, a Classic 350 Madras Red profile resting on a cast datum seam, official India helpline details, and independent concept showcase disclosure.</p>
    </td>
  </tr>
</table>

---

## Catalogue, Dossiers & India Utilities

Every navigation item resolves to a real, statically pre-rendered or dynamically queryable application route (`39` built routes total):

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/10-catalogue-lineup.png">
        <img src="docs/screenshots/10-catalogue-lineup.png" alt="/models Complete 17-Bike India Catalogue" width="100%" />
      </a>
      <br />
      <strong><code>/models</code> — Complete Lineup &amp; Archive</strong>
      <p>Searchable, filterable directory across all 17 India motorcycles plus persistent Compare selection tray, Recently Inspected memory, and a separate Discontinued Reference section for <code>Scram 411</code>.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/11-model-dossier.png">
        <img src="docs/screenshots/11-model-dossier.png" alt="/models/classic-350 SSG Dossier with 1.45x zoom" width="100%" />
      </a>
      <br />
      <strong><code>/models/[slug]</code> — SSG Motorcycle Dossiers</strong>
      <p>Statically generated per-bike specification pages featuring a variant-tinted atmospheric banner, <code>1.45×</code> pointer-follow macro zoom stage, fullscreen lightbox, official colour selector, mechanical architecture callout, and Product JSON-LD schema.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/12-compare-matrix.png">
        <img src="docs/screenshots/12-compare-matrix.png" alt="/compare Technical Specification Matrix" width="100%" />
      </a>
      <br />
      <strong><code>/compare</code> — 2-to-3 Model Matrix</strong>
      <p>Synchronizes URL query state across up to three motorcycles with specification group tabs (Engine &amp; Gearbox, Chassis &amp; Brakes, Market &amp; Pricing), a differences-only filter toggle, and fixed-height media framing.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/13-pricing-ledger.png">
        <img src="docs/screenshots/13-pricing-ledger.png" alt="/pricing India Ex-Showroom Pricing Ledger" width="100%" />
      </a>
      <br />
      <strong><code>/pricing</code> — India INR Ex-Showroom Ledger</strong>
      <p>Verified Ex-Showroom figures formatted with <code>Intl.NumberFormat("en-IN")</code> across Chennai, Delhi, and Mumbai city baselines with transparent RTO/insurance disclosures and source links.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/14-dealers-network.png">
        <img src="docs/screenshots/14-dealers-network.png" alt="/dealers Authorised India Dealer Discovery across 4,031 centres" width="100%" />
      </a>
      <br />
      <strong><code>/dealers</code> — 4,031 India Dealerships</strong>
      <p>Live search backed by <code>src/data/dealers.json</code> across 36 states/UTs and 1,119 cities — filtering showroom sales, service workshops, and spares distributors by state, city, PIN code, and locality.</p>
    </td>
    <td width="50%" valign="top">
      <div align="center">
        <a href="docs/screenshots/15-mobile-arrival.png">
          <img src="docs/screenshots/15-mobile-arrival.png" alt="Mobile Arrival 390px view" width="46%" />
        </a>
        &nbsp;
        <a href="docs/screenshots/16-mobile-sheet.png">
          <img src="docs/screenshots/16-mobile-sheet.png" alt="Accessible Mobile Navigation Drawer" width="46%" />
        </a>
      </div>
      <br />
      <strong>Mobile Atelier (<code>320×568</code> – <code>390×844</code>)</strong>
      <p>Touch-first portrait framing, clamped fluid typography free of right-edge clipping down to <code>320px</code>, <code>44px+</code> dock targets, and a focus-trapped numbered full-screen navigation drawer.</p>
    </td>
  </tr>
</table>

Additional verified routes: `/ownership` (asymmetric editorial Service Cost Calculator, Ride Sure warranty, RSA & 1800 210 0007 helpline) · `/experiences` (Moto Himalaya, Slide School, Rentals & Garage Café Goa) · `/archives` & `/archives/[slug]` · `/legal` (complete 162-file asset & license ledger).

---

## Architecture & Design System

### Visual Tokens & Typography ([DESIGN_SYSTEM.md](./docs/reports/DESIGN_SYSTEM.md))

| Token | Hex | Role |
|---|---|---|
| `--foundry-ink` | `#0B0B0A` | Primary architectural steel, dusk showroom backdrop & dark plate ink |
| `--cast-slate` | `#171715` | Elevated plinths, inspector cards & floating header shell |
| `--exhibition-parchment` | `#F4EFE6` | Editorial contrast surface (`Motorcycle Families`, light discovery split) |
| `--gallery-white` | `#F9F7F2` | High-contrast display text & primary surface contrast |
| `--brushed-brass` | `#B99658` | Gallery brass accents, corner rivets & active borders |
| `--heritage-crimson` | `#A52B28` | Primary high-intent actions (`Book a Test Ride`, `Enter the Showroom`) |

Typography bundles self-hosted `@fontsource-variable/saira`, `@fontsource/space-grotesk`, `@fontsource-variable/lora`, and `@fontsource/ibm-plex-mono` — zero runtime external font fetches.

### Technology Stack & Repository Map

- **Framework & Language:** Next.js `15.3.2` (App Router, `39/39` built routes), React `19`, strict TypeScript (`strict: true`, `noUncheckedIndexedAccess`).
- **3D & Coordinated Motion:** Direct `Three.js` (`0.172.0`) paired with a single desktop ticker (`src/lib/scrollDirector.ts`) driving `Lenis` + `GSAP` (`ScrollTrigger`), native momentum preserved on touch pointers, and full `prefers-reduced-motion` support.
- **Persistence & Validation:** Hydration-safe `useSyncExternalStore` + `localStorage` store (`src/state/showroomStore.ts`) + `Zod` request validation (`src/lib/enquirySchema.ts`) and atomic filesystem/Upstash rate limiting (`src/lib/rateLimiter.ts`).

<details>
<summary><strong>Explore Complete Source Tree</strong></summary>

```text
.
├── docs/
│   ├── reports/             # 14 architecture, design system, product-source & QA deliverables
│   └── screenshots/         # 16 verified showcase & route captures referenced by README
├── public/media/
│   ├── architecture/        # 2 architectural concept renders (exterior & interior gallery; zero AI bikes)
│   ├── bikes/<slug>/        # 150 OEM studio profile PNG/WebPs, variant shots, engine & gallery assets
│   └── heritage/            # 10 verified Wikimedia Commons & public-domain photographs
├── scripts/
│   └── check-catalog.mjs    # Pre-build CI gate enforcing 162 assets, 17 models, zero duplicates or mocks
├── src/
│   ├── app/                 # Next.js App Router pages (/, /models, /models/[slug], /compare, /pricing, /dealers, /ownership, /experiences, /archives, /legal, /api/*)
│   ├── components/
│   │   ├── home/            # ArrivalSection, ShowroomSection, PavilionSection, FamiliesSection, EngineeringSection, DispatchesSection, ExchangeSection
│   │   ├── layout/          # Header (mega-menu + mobile focus-trap drawer), Footer, Preloader
│   │   ├── modals/          # GarageDrawer, EnquiryModal, LightboxModal
│   │   └── models|compare|dealers|pricing|archives/
│   ├── data/                # bikes.ts (17 active + Scram 411 archive), dealers.json (4,031 records), assetManifest.ts, engineering.ts, pavilion.ts, families.ts, dispatches.ts
│   ├── lib/                 # scrollDirector.ts, atelierAudio.ts, enquirySchema.ts, rateLimiter.ts, format.ts
│   ├── state/showroomStore.ts
│   ├── styles/              # Modular plain-CSS token, global, typography, 12-col layout, motion & section sheets
│   └── three/               # ShowroomEngine.ts, PavilionEngine.ts, textureCache.ts
└── tests/e2e.spec.ts        # 24-test Chromium & WebKit E2E + responsive + Axe WCAG 2.2 AA suite
```

</details>

---

## Quality Gates & Telemetry

Every commit and deployment is backed by automated validation suites documented in full across the project's audit reports:

| Gate | Command / Harness | Latest Verified Result | Report |
|---|---|---|---|
| **Catalogue & Asset Guard** | `npm run check:catalog` | **Passed** (`162` assets on disk, `17` models + Scram 411 archive, `0` duplicate photos, `0` forbidden mocks) | [ASSET_MANIFEST.md](./docs/reports/ASSET_MANIFEST.md) |
| **Strict Typecheck & Build** | `npm run typecheck && npm run build` | **Passed** (`0` TS errors, `39/39` routes built, `103 kB` shared First Load JS) | [PRODUCTION_READINESS.md](./docs/reports/PRODUCTION_READINESS.md) |
| **Cross-Browser E2E Matrix** | `npx playwright test --workers=1` | **24 / 24 Passed** (`chromium-desktop`, `chromium-mobile`, `webkit-desktop`, `webkit-mobile`) | [FUNCTIONAL_TEST_REPORT.md](./docs/reports/FUNCTIONAL_TEST_REPORT.md) |
| **WCAG 2.2 AA Accessibility** | `@axe-core/playwright` | **0 Critical / 0 Serious Violations** across `/`, `/models`, `/models/[slug]`, `/compare`, `/pricing`, `/dealers`, modals & reduced motion | [ACCESSIBILITY_REPORT.md](./docs/reports/ACCESSIBILITY_REPORT.md) |
| **Visual & Responsive QA** | `320×568` to `1920×1080` visual audit | **Passed** (`0` broken images across all checked routes, `0` horizontal overflow) | [VISUAL_QA_REPORT.md](./docs/reports/VISUAL_QA_REPORT.md) |

<details>
<summary><strong>All Engineering, Product & QA Reports</strong></summary>

- [PROJECT_AUDIT.md](./docs/reports/PROJECT_AUDIT.md) & [VISUAL_REFINEMENT_AUDIT.md](./docs/reports/VISUAL_REFINEMENT_AUDIT.md) — Baseline architectural and pixel-level visual audit findings
- [ARCHITECTURE.md](./docs/reports/ARCHITECTURE.md) & [DESIGN_SYSTEM.md](./docs/reports/DESIGN_SYSTEM.md) — System boundaries, Three.js memory lifecycle, and CSS token specifications
- [PRODUCT_DATA_SOURCES.md](./docs/reports/PRODUCT_DATA_SOURCES.md) — Model-by-model official India specification URLs, pricing verification dates, and documented discrepancies
- [RESPONSIVE_REPORT.md](./docs/reports/RESPONSIVE_REPORT.md) & [PERFORMANCE_REPORT.md](./docs/reports/PERFORMANCE_REPORT.md) — Viewport breakdown and headless CLS/FCP/bundle telemetry
- [OWNER_ACTIONS.md](./docs/reports/OWNER_ACTIONS.md) — Required CRM/email secrets, distributed Redis setup, and licensing actions prior to commercial use

</details>

---

## Quickstart & Environment Variables

### Local Development & Verification

```bash
# 1. Install dependencies
npm ci

# 2. Verify all 162 assets and 17 catalogue entries
npm run check:catalog

# 3. Run strict TypeScript checking
npm run typecheck

# 4. Run development server (http://localhost:3000)
npm run dev

# 5. Build & serve production bundle
npm run build
npm run start

# 6. Run full cross-browser E2E + Axe accessibility suite
npx playwright test --workers=1
```

### Optional Production Environment Variables

Configure inside your hosting provider (never commit `.env*` secrets):

| Variable | Purpose | Behaviour When Omitted |
|---|---|---|
| `ENQUIRY_WEBHOOK_URL` | CRM HTTPS webhook receiving validated test-ride / Reown payloads | If both webhook and Resend are unset, `POST /api/enquiries` transparently returns `503 SERVICE_UNCONFIGURED`. |
| `RESEND_API_KEY` + `ENQUIRY_RECIPIENT_EMAIL` | Transactional enquiry notifications via Resend (`RESEND_FROM_EMAIL` recommended) | Falls back cleanly to official Royal Enfield portal links without simulating bookings. |
| `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` | Distributed sliding-window rate limiter across multi-node serverless instances | Falls back to atomic temp-file storage in `os.tmpdir()`. |
| `NEXT_PUBLIC_SITE_URL` | Override site origin for canonical metadata and `sitemap.xml` | Automatically resolves via `VERCEL_PROJECT_PRODUCTION_URL`. |

---

## Disclosure & Attribution

> **Independent Concept Showcase:** This project is an independent architectural digital concept showcase and technical reference built on verified Royal Enfield India product data, official specification PDFs, and public dealership listings verified `2026-12-18`. It is **not affiliated with, sponsored by, or endorsed by Royal Enfield / Eicher Motors Limited**.
>
> All OEM product imagery remains the intellectual property of Royal Enfield / Eicher Motors Limited; architectural exterior/interior renders in `public/media/architecture/` are explicitly labeled **Architectural Concept Render** (zero AI-generated motorcycles); heritage photographs carry their respective Wikimedia Commons CC BY / CC BY-SA / Public Domain attributions inside the UI, `ASSET_MANIFEST.md`, and `/legal`.
