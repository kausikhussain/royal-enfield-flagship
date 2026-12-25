# ARCHITECTURE — ROYAL ENFIELD THE ULTIMATE DIGITAL FLAGSHIP

## 1. Core Architectural Philosophy

**"SCROLLING IS WALKING IN · THE ART OF PURE MOTORCYCLING."**  
The application combines an automotive architectural design system (Foundry Black `#0B0B0A`, Deep Graphite `#171715`, Carbon `#242421`, Warm Ivory `#F1EDE4`, Gallery White `#F9F7F2`, Brushed Brass `#B99658`, Heritage Crimson `#A52B28`), Saira Variable + Space Grotesk + Lora + IBM Plex Mono typography, direct Three.js 3D exhibition spaces, synchronized GSAP + Lenis scroll physics, restrained user-initiated Web Audio hall acoustics (`atelierAudio.ts`), and a statically verified 17-model Royal Enfield India dossier.

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js 15 (`App Router`, `strict: true`) | Static generation (SSG) for all 17 model dossiers (`+ Product JSON-LD`) and 6 dispatch archives, plus REST routes for enquiries & dealers. |
| Language | TypeScript (`strict: true`, `noUncheckedIndexedAccess`) | Type-safe specs, honest `null` / `"Not published"` handling, zero silent numeric coercion. |
| Styling | Modular Design System (`tokens.css`, `global.css`, `typography.css`, `layout.css`, `motion.css`, `sections.css`) | Zero runtime CSS overhead, 12-column desktop editorial grid (`.grid-12`), Saira `wdth` variable font expansion, predictable Safari/WebKit layouts. |
| 3D / WebGL | Direct `three` (no R3F wrappers) | Isolated `EngineTextureCache` instances, `IntersectionObserver` lazy mount & section sleep, `ResizeObserver` size guards, `pagehide` + unmount + `forceContextLoss()` disposal. |
| Motion | `gsap` + `ScrollTrigger` + `lenis` (`src/lib/scrollDirector.ts`) | Single desktop ticker (`gsap.ticker`), native touch momentum on touch screens, full `prefers-reduced-motion` degradation. |
| Audio | Native Web Audio (`src/lib/atelierAudio.ts`) | Muted by default; explicit toggle enables low-pass architectural drone and quiet detent clicks on showroom/exhibition interaction. |
| State | `useSyncExternalStore` + `localStorage` (`src/state/showroomStore.ts`) | Hydration-safe Garage Basket, `recentBikeIds`, and `compareSlugs` across routes. |
| Validation | `zod` (`src/lib/enquirySchema.ts`) | Shared client/server validation, honeypot trap, 30s duplicate guard, durable IP rate limit (`12/60s`), explicit `503 SERVICE_UNCONFIGURED`. |
| QA & CI | `scripts/check-catalog.mjs`, Playwright, `@axe-core/playwright` | Pre-build asset/anti-mock guard + Desktop/Mobile Chromium & WebKit E2E + WCAG 2.2 AA audit. |

---

## 2. Directory Layout

```text
e:\RE\
├── public/media/
│   ├── architecture/          # Architectural Concept Renders (brick/iron exterior & interior gallery; zero AI bikes)
│   ├── bikes/<slug>/          # Authentic OEM studio profile cutouts, genuine factory colour photos, engine & gallery shots
│   └── heritage/              # Verified Wikimedia Commons & archival heritage photographs
├── scripts/
│   └── check-catalog.mjs      # CI gate verifying 162 assets, 17 models, Scram 411 archive, zero duplicates/mocks
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Saira Variable, Space Grotesk, Lora Variable, IBM Plex Mono fonts, Preloader, Header, Modals
│   │   ├── page.tsx           # 8-section architectural walk-in
│   │   ├── models/page.tsx    # Searchable 17-model lineup + Discontinued Reference Directory + Recently Inspected
│   │   ├── models/[slug]/     # SSG Model Dossier (+ Product JSON-LD, Mechanical Focus card, 1.45× macro zoom, lightbox)
│   │   ├── compare/page.tsx   # 2–3 motorcycle comparator, category tabs, diff-only toggle, fixed-height CLS-safe media boxes
│   │   ├── pricing/page.tsx   # Verified Chennai/Delhi/Mumbai Ex-Showroom INR tables + RTO disclosure
│   │   ├── dealers/page.tsx   # Searchable directory across 4,031 verified India dealers
│   │   ├── ownership/page.tsx # Service Cost Calculator, Ride Sure warranty, RSA & Owner Manuals
│   │   ├── experiences/       # Moto Himalaya, Slide School, Rentals & Garage Café Goa
│   │   ├── archives/          # Category-filterable Journal index + Lead Spread + SSG [slug] articles with Continue Reading
│   │   ├── legal/page.tsx     # Non-affiliation notice, privacy statement & full Asset Ledger
│   │   ├── sitemap.ts / robots.ts
│   │   └── api/{enquiries,dealers}/route.ts
│   ├── components/
│   │   ├── home/              # ArrivalSection (portal centerpiece + sliding glass), ShowroomSection (5-bay + Prev/Next + 3 light modes + multi-view), PavilionSection, FamiliesSection (12-col split stage + live silhouette), EngineeringSection (hotspot pins + callout cards), DispatchesSection (filters + lead spread), ExchangeSection
│   │   ├── layout/            # Header (mega-menu + mobile sheet), Footer (bolted enamel plate + road cutout), Preloader (useLayoutEffect)
│   │   └── modals/            # GarageDrawer, EnquiryModal, LightboxModal
│   ├── three/
│   │   ├── textureCache.ts    # Per-engine EngineTextureCache factory + native aspect scaling
│   │   ├── ShowroomEngine.ts  # Semicircular 5-bay hall, honed basalt Floor CanvasTexture, fluted concrete walls, louvred softbox gantries, volumetric cones, drag-to-orbit, 3 lighting presets
│   │   └── PavilionEngine.ts  # 4 distinct heritage rooms with accent lighting wash textures, archival milestone steles & CanvasTexture placards
│   └── styles/
│       ├── tokens.css / global.css / typography.css / layout.css / motion.css / sections.css
└── tests/
    └── e2e.spec.ts            # 24-test Chromium & WebKit desktop/mobile E2E + responsive + WCAG 2.2 AA suite
```

---

## 3. Authenticity & Production Integrity Guarantees

1. **Zero Procedural 3D Motorcycles:** All 3D bays and pedestals mount authentic high-resolution Royal Enfield OEM transparent cutouts and verified photography inside architectural 3D geometry—never toy-like `BoxGeometry`/`CylinderGeometry` approximations.
2. **Genuine OEM Colour Photography:** Switching colour variants in the Showroom Inspector or `/models/[slug]` loads each colour's real factory photograph—never CSS `hue-rotate` or color filters.
3. **Honest Backend Boundary:** `POST /api/enquiries` validates input with Zod, enforces honeypot + duplicate + durable `12 req / 60s` IP rate limiting, and returns explicit **`503 SERVICE_UNCONFIGURED`** when `ENQUIRY_WEBHOOK_URL` or `RESEND_API_KEY` are absent.
