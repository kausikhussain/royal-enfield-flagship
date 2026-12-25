# ACCESSIBILITY REPORT — ROYAL ENFIELD DIGITAL FLAGSHIP 3.0

**Target Standard:** WCAG 2.2 AA  
**Automated Scanner:** `@axe-core/playwright` (`AxeBuilder` with `.setLegacyMode()`) run during live E2E suites in Chromium (`chromium-desktop`, `chromium-mobile`) and WebKit (`webkit-desktop`, `webkit-mobile`).

---

## Audited Routes & Results (Post-Final-Edit Run `task-1234`)

| Route / Interaction Flow | Critical Violations | Serious Violations | Status |
|---|---:|---:|---|
| `/` (Homepage Arrival, 3D Showroom, Showroom Inspector Modal, Garage Drawer, Pavilion, Families, Engineering Hotspots, Dispatches, Exchange, Footer) | `0` | `0` | **Passed** |
| `/models` (Complete 17-Bike Catalogue & Filter Bar) | `0` | `0` | **Passed** |
| `/models/[slug]` (Model Dossier, Variant Selector, Macro Zoom toggle, Lightbox) | `0` | `0` | **Passed** |
| `/compare` (2–3 Bike Specification Matrix) | `0` | `0` | **Passed** |
| `/pricing`, `/dealers`, `/ownership`, `/experiences`, `/archives/[slug]`, `/legal` | `0` | `0` | **Passed** |

---

## Implemented Accessibility Controls

1. **Landmark & Heading Hierarchy:** Semantic `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<section aria-labelledby>`, and `<footer>`, paired with `<h1> -> <h2> -> <h3>` document order (`sr-only` clean text inside kinetic split-word headings so screen readers announce natural phrases).
2. **Dialog & Drawer Focus Management:** Mobile navigation drawer, Showroom Bike Inspector dialog, Fullscreen Lightbox, Garage Drawer, and Enquiry Form Modal trap `Tab`/`Shift+Tab`, support `Escape` close, and restore focus to the triggering element on close.
3. **Keyboard & Screen Reader Parity:** All 3D Showroom pedestal selections have duplicate semantic HTML floating overlay buttons (`desktop`) and bottom dock buttons (`mobile`) plus Next/Prev bay stepper controls; Heritage Pavilion supports `ArrowLeft` / `ArrowRight` and tablist selection; Engineering hotspots provide labeled button triggers and tab-synced callout readouts.
4. **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables Lenis smooth-scroll interpolation, switches Preloader immediately to settled `is-done is-instant`, stops marquee/dust loops, and keeps full content readable without scroll-scrub traps (explicitly verified in Playwright Test #6 across all 4 browser configurations).
5. **Contrast Discipline:** Light text on dark slate (`#f9f7f2` / `#e3dcd0` on `#0b0b0a` / `#171715`) and dark ink on warm ivory (`#f4efe6` / `#f9f7f2`) satisfy AA contrast ratios, including strengthened scrims behind image badges (`FamiliesSection`, `PavilionSection`, `OwnershipPage`).
