# ROYAL ENFIELD DIGITAL FLAGSHIP 3.0 — DESIGN SYSTEM

**Document Scope:** Formalized visual tokens, typographic hierarchy, 12-column architectural grid, surface materials, and coordinated motion contracts governing all sections and routes (`src/styles/tokens.css`, `typography.css`, `layout.css`, `motion.css`, `sections.css`).

---

## 1. Colour Palette & Surface Architecture

Surfaces alternate deliberately between dark gallery chambers and warm exhibition parchment so sections retain architectural depth rather than collapsing into monochrome slabs.

| Token Name | Hex Value | Semantic Role |
|---|---|---|
| `--foundry-ink` | `#0b0b0a` | Dominant architectural exterior, showroom hall, pavilion corridor, and gallery plate base |
| `--cast-slate` | `#171715` | Elevated plinth panels, HUD bars, dossier inspection cards, dark chrome surfaces |
| `--deep-charcoal` | `#24211d` | Recessed framing, subtle hairlines, muted card containers |
| `--pewter` | `#8a857c` | Muted editorial metadata, secondary specifications, subtle borders |
| `--warm-steel` | `#b7b2a9` | Secondary readable body ink on dark exhibition grounds |
| `--aged-bone` | `#e3dcd0` | Crisp primary light text and architectural labels on dark surfaces |
| `--parchment` | `#f1ede4` / `--exhibition-parchment` `#f4efe6` | Light editorial bands (Motorcycle Families, India Pricing, Catalogue filters) |
| `--gallery-white` | `#f9f7f2` | High-contrast daylight surfaces and highlighted comparison cells |
| `--brushed-brass` | `#b99658` / `#c59b43` | Controlled active indicators, gallery plaques, corner rivets, active tab highlights |
| `--heritage-crimson` | `#a52b28` / `#b82927` | Primary high-intent CTAs (`Book a Test Ride`, `Enter the Showroom`, model inspector CTAs) |
| `--muted-leather` | `#775744` | Supporting warm tactile accent rules |

### Accent Discipline
- Brass (`#b99658`) and Heritage Crimson (`#a52b28`) are strictly capped at primary interactive triggers, active progress lines, and micro-details. Never flood full section backgrounds with brass gradients.

---

## 2. Typography System

Four bundled self-hosted `@fontsource` families (`Saira Variable`, `Space Grotesk`, `Newsreader`, `IBM Plex Mono`) loaded via Next.js root layout so no runtime external CDN font failures occur:

| Role | Token | Specimen Usage |
|---|---|---|
| **Display Headlines** | `--font-display` (`Saira Condensed` / `Saira`) | Condensed industrial capitals (`THE ART OF PURE MOTORCYCLING.`, `THE FLAGSHIP SHOWROOM`, model dossier titles) |
| **UI & Editorial Body** | `--font-sans` (`Space Grotesk`) | Navigation items, lead statements, specification labels, button UI |
| **Heritage Prose** | `--font-serif` (`Newsreader`) | Archival subheadings, museum curatorial captions, long-form article pullquotes |
| **Technical Data** | `--font-mono` (`IBM Plex Mono`) | Section eyebrows, ex-showroom prices (`font-variant-numeric: tabular-nums`), license badges, engineering telemetry |

### Responsive Typographic Scaling Rules
- Below `400px` (`320×568` small mobile baseline), oversized hero headlines step down with `clamp(2.25rem, 11vw, 3.1rem)` and tight `--gutter: clamp(0.85rem, 3.6vw, 3.75rem)` so zero words clip off right viewport edges.
- Numeric badges, model displacement pills, and image attribution tags apply `white-space: nowrap` where short (`CC BY-SA 2.0`, `648 CC`) and use `tabular-nums` across pricing and specification comparison tables.

---

## 3. Spatial Grid & Section Rhythm

1. **12-Column Asymmetric Architecture (`layout.css`):** Full-width visual showcases pair spanning `col-span-7` photography panels against `col-span-5` technical dossiers, rather than uniform 3- or 4-column card grids.
2. **Surface Alternation Cadence:**
   - **01 Arrival (Dark Dusk Exterior -> Warm Atrium):** Foundry Ink (`#0b0b0a`)
   - **02 Flagship Showroom (3D WebGL Hall):** Cast Slate (`#171715`) & Dark Fluted Concrete
   - **03 Heritage Pavilion (Museum Corridor):** Foundry Ink (`#0b0b0a`) with Brushed Brass plaques
   - **04 Motorcycle Families (Curated Lineup):** Warm Ivory / Exhibition Parchment (`#f4efe6`)
   - **05 Engineering Atelier (Macro Technical Exhibit):** Deep Foundry (`#0b0b0a`)
   - **06 Rider Dispatches (Editorial Journal):** Dark Editorial Plate (`#12110f`)
   - **07 Reown & Discovery Split:** Dual Contrast (Dark Exchange Slate left / Warm Exhibition Parchment right)
   - **08 Heritage Plate Footer:** Brushed Brass pinned Gallery Enamel Plate (`#0b0b0a`)
3. **Interactive Hit Targets:** All mobile navigation controls, bay selectors, filter chips, and accordion headers maintain a minimum `44×44 px` touch hit target.

---

## 4. Coordinated Motion & 3D Architecture

- **Single Motion Coordinator (`src/lib/scrollDirector.ts`):** Synchronizes `Lenis` desktop momentum inside `GSAP` ticker and `ScrollTrigger`; keeps native momentum on touch devices; immediately resolves animations when `prefers-reduced-motion: reduce` is active.
- **3D Scene Engineering (`ShowroomEngine.ts`, `PavilionEngine.ts`):**
  - Direct `THREE.WebGLRenderer` with shared `createEngineTextureCache()`, clamped pixel ratio (`<= 2`), visibility-gated animation pause via `IntersectionObserver`, and full geometry/material/texture disposal + `forceContextLoss()` on teardown.
  - WebGL-disabled / headless-software fallback surfaces the complete 5-bike architectural grid and 4-room interactive exhibition cleanly with identical inspection controls.

---

## 5. Component State Matrix

Every interactive button, tab, selector pill, dialog trigger, and form control defines explicit:
- `:hover` subtle elevation / border brightening
- `:focus-visible` `2px` high-contrast Brushed Brass outline (`outline-offset: 2px`)
- `[aria-current="page"]` / `[aria-selected="true"]` brass underline or filled contrast state
- `:disabled` muted opacity (`0.45`) with `cursor: not-allowed`
- Loading / unconfigured states (`503 SERVICE_UNCONFIGURED`, `429 RATE_LIMITED`) displayed honestly inline without optimistic success fabrication.
