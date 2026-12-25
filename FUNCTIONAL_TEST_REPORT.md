# FUNCTIONAL TEST REPORT — ROYAL ENFIELD DIGITAL FLAGSHIP 3.0

**Execution Date:** 2026-12-20  
**Command:** `npx playwright test --workers=1 --reporter=list` (executed against finalized production build `npm run build` — `check:catalog` + `typecheck` + `next build`)  
**Total Result:** **`24 passed` (`0` failed, `0` skipped) in `3.4m`**

---

## Cross-Browser Matrix Results (`tests/e2e.spec.ts`)

| Test Case | `chromium-desktop` | `chromium-mobile` | `webkit-desktop` | `webkit-mobile` |
|---|---|---|---|---|
| 1. Homepage walk-in, showroom inspector, garage persistence, pavilion, engineering, dispatches & Axe WCAG 2.2 AA scan | `ok` (46.9s) | `ok` (21.4s) | `ok` (14.6s) | `ok` (12.3s) |
| 2. WebGL disabled fallback (`?webgl=off`) renders 5 clickable showroom cards cleanly | `ok` (1.7s) | `ok` (1.7s) | `ok` (2.1s) | `ok` (1.9s) |
| 3. Catalogue (`/models`), Model Dossier macro zoom & lightbox, Recently Inspected, Compare matrix (`/compare`) | `ok` (4.5s) | `ok` (4.0s) | `ok` (5.7s) | `ok` (5.2s) |
| 4. Pricing (`/pricing`), Dealers search (`/dealers`), Ownership, Experiences, `/archives/[slug]`, Legal & API boundaries (`503` / `429`) | `ok` (7.4s) | `ok` (7.3s) | `ok` (10.4s) | `ok` (9.8s) |
| 5. Responsive layout integrity across 6 viewport sizes & mobile navigation sheet | `ok` (7.2s) | `ok` (9.2s) | `ok` (7.5s) | `ok` (8.1s) |
| 6. Reduced motion preference (`prefers-reduced-motion: reduce`) disables smooth-scroll interpolation cleanly | `ok` (3.8s) | `ok` (1.3s) | `ok` (1.4s) | `ok` (1.6s) |

---

## Verified Functional & Catalogue Integrity Gates

1. **`npm run check:catalog` (`scripts/check-catalog.mjs`):** `PASSED` — `162` local media assets verified on disk, `17` active India models plus `Scram 411` discontinued reference archive, `0` duplicate model photos, `0` synthetic mocks or unverified prices.
2. **`npm run typecheck` (`tsc --noEmit`):** `PASSED` with `0` errors under TypeScript strict mode.
3. **`npm run build`:** `PASSED` (`39/39` routes compiled cleanly).
4. **Honest API Boundaries (`POST /api/enquiries`):** Verified Zod validation errors (`400`), duplicate payload rate-limiting (`429`), and unconfigured provider response (`503 SERVICE_UNCONFIGURED`) with inline fallback guidance.
5. **Dealership Search (`/api/dealers` & `/dealers`):** Verified city, state, and PIN-code filtering across the `4,031` verified India dealer records.
