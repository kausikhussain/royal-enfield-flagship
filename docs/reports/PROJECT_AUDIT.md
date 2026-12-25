# PROJECT AUDIT — ROYAL ENFIELD PURE MOTORCYCLING DIGITAL FLAGSHIP 2.0

**Audit Date:** 2026-12-18  
**Workspace Audited:** `e:\RE`  
**Toolchain Verified:** Node `v22.18.0`, npm `11.2.0`, Python `3.13.5`, local Playwright cache (`chromium-1259`, `webkit-2405`).

---

## 1. Initial Workspace Inspection

Inspection of `e:\RE` (`Get-ChildItem -Force e:\RE`) confirmed an **empty greenfield workspace** containing no pre-existing codebase, routes, stylesheets, package manifests, or media directories.

Per the Antigravity Execution Protocol:
- Because the workspace is empty, we are implementing the complete production Next.js App Router architecture from scratch rather than migrating or patching legacy code.
- No existing UI or functionality had to be preserved or removed.

---

## 2. Official Royal Enfield India Research Findings

Before scaffolding any code or UI, live verification against official Royal Enfield India properties (`https://www.royalenfield.com/in/en/` and `https://dealers.royalenfield.com/`) established:

### A. Active India Lineup (17 Models Verified HTTP 200 on 2026-12-18)
1. **Himalayan 750** (`/in/en/motorcycles/himalayan-750/`) — 743 cc inline twin, 55 PS, 63 Nm — Ex-showroom Chennai from ₹ 4,89,490* to ₹ 6,29,000*
2. **Himalayan 450** (`/in/en/motorcycles/new-himalayan/`) — 452 cc liquid-cooled DOHC Sherpa, 40.02 PS, 40 Nm — Ex-showroom Chennai from ₹ 3,08,029* to ₹ 3,39,564*
3. **Himalayan 440** (`/in/en/motorcycles/himalayan-440/`) — 443 cc air-cooled SOHC, 25.4 BHP, 34 Nm — Ex-showroom Chennai ₹ 2,29,900*
4. **Scram 440** (`/in/en/motorcycles/scram-440/`) — 443 cc air-cooled SOHC, 25.4 BHP, 34 Nm — Ex-showroom Chennai from ₹ 2,24,805* to ₹ 2,32,371*
5. **Guerrilla 450** (`/in/en/motorcycles/guerrilla-450/`) — 452 cc liquid-cooled DOHC Sherpa, 40.02 PS, 40 Nm — Ex-showroom Chennai from ₹ 2,59,498* to ₹ 2,84,498*
6. **Classic 350** (`/in/en/motorcycles/classic-350/`) — 349 cc J-Series air-oil cooled, 20.2 BHP, 27 Nm — Ex-showroom Chennai from ₹ 1,88,934* to ₹ 2,26,069*
7. **Goan Classic 350** (`/in/en/motorcycles/goan-classic-350/`) — 349 cc J-Series bobber, 20.2 BHP, 27 Nm — Ex-showroom Chennai from ₹ 2,27,114* to ₹ 2,30,012*
8. **Bullet 350** (`/in/en/motorcycles/bullet-350/`) — 349 cc J-Series, 20.2 BHP, 27 Nm — Ex-showroom Chennai from ₹ 1,66,981* to ₹ 2,11,250*
9. **Meteor 350** (`/in/en/motorcycles/meteor/`) — 349.34 cc J-Series cruiser, 20.2 BHP, 27 Nm — Ex-showroom Chennai from ₹ 2,01,590* to ₹ 2,23,077*
10. **Hunter 350** (`/in/en/motorcycles/hunter-350/`) — 349 cc J-Series roadster, 20.2 BHP, 27 Nm — Ex-showroom Chennai from ₹ 1,37,640* to ₹ 1,72,445*
11. **Interceptor 650** (`/in/en/motorcycles/interceptor/`) — 648 cc 270° parallel twin, 34.9 kW, 52.3 Nm — Ex-showroom Chennai from ₹ 3,37,909* to ₹ 3,69,137*
12. **Continental GT 650** (`/in/en/motorcycles/continental-gt/`) — 648 cc 270° parallel twin, 34.9 kW (47.4 PS), 52.3 Nm — Ex-showroom Chennai from ₹ 3,58,427* to ₹ 3,87,667*
13. **Super Meteor 650** (`/in/en/motorcycles/super-meteor-650/`) — 648 cc 270° parallel twin cruiser, 34.6 kW (47 PS), 52.3 Nm — Ex-showroom Chennai from ₹ 4,05,988* to ₹ 4,39,960*
14. **Shotgun 650** (`/in/en/motorcycles/shotgun-650/`) — 648 cc 270° parallel twin custom, 34.6 kW, 52.3 Nm — Ex-showroom Chennai from ₹ 4,01,002* to ₹ 4,16,139*
15. **Bear 650** (`/in/en/motorcycles/bear-650/`) — 648 cc 270° parallel twin scrambler, 47.4 PS (34.9 kW), 56.5 Nm — Ex-showroom Chennai from ₹ 3,78,208* to ₹ 3,99,990*
16. **Classic 650** (`/in/en/motorcycles/classic-650/`) — 647.95 cc parallel twin, 34.6 kW, 52.3 Nm — Ex-showroom Chennai from ₹ 3,67,592* to ₹ 3,82,097*
17. **Bullet 650** (`/in/en/motorcycles/bullet-650/`) — 647.95 cc parallel twin, 34.6 kW, 52.3 Nm — Ex-showroom Chennai ₹ 3,64,856*

### B. Superseded / Discontinued Reference Model
- **Scram 411** (`/in/en/motorcycles/scram411/`): Permanently redirects on the official India site to `/in/en/motorcycles/scram-440/`. Catalogued separately in the Reference Archive with explicit status `"Discontinued / Superseded by Scram 440"` rather than mixed into active retail sales.

### C. Authorized Dealer Directory & Services
- `https://dealers.royalenfield.com/` exposes Royal Enfield India's official dealer network (`storeData.cityStateMap`: 4,031 authorized sales/service/spares points across 36 states/UTs and 1,119 cities).
- `https://www.royalenfield.com/in/en/locate-us/garagecafe/` confirms Garage Café Goa (`House #560, Villa Rodrigues, Arpora-Baga Creek Road, Arpora, Bardez, Goa-40516`, phone `9370918155`).
- `https://api.royalenfield.com/v3/core/dealers/dealers-around-me` returns HTTP 500 without client session auth, and `https://www.royalenfield.com/in/en/forms/book-a-test-ride/` uses reCAPTCHA/OTP auth. Therefore, our `/api/enquiries` endpoint will validate via Zod, apply honeypot + durable file-backed/shared IP rate limiting (`12 requests / 60s`), and explicitly return `HTTP 503 SERVICE_UNCONFIGURED` when Resend/CRM webhook keys (`ENQUIRY_WEBHOOK_URL` / `RESEND_API_KEY`) are absent—never faking booking confirmations.

---

## 3. Gaps & Licensing Governance Established Upfront

1. **Manufacturer Asset Commercial Licensing:** Official product studio PNG/WebP shots, gallery images, and engine photos downloaded locally from `royalenfield.com/content/dam/...` for demonstration authenticity will be catalogued in `ASSET_MANIFEST.md` and `/legal`, with commercial distribution permission flagged in `OWNER_ACTIONS.md` as an owner clearance item alongside Creative Commons Wikimedia Commons imagery (`CC BY 2.0`, `CC BY-SA 3.0`, `CC BY-SA 4.0`, `Public Domain`).
2. **Architectural Concept Renders:** Exterior-to-interior architectural hero stills (`hero-exterior.png`, `hero-interior.png`, `showroom-bay.png`) generated via `image-generator` contain architecture only (zero AI motorcycles) and will carry explicit `"Architectural Concept Render"` badges in the UI and manifest.
3. **City-Specific Pricing Scope:** Official product pages publish identical baseline Ex-Showroom prices across Chennai, Delhi, and Mumbai (`data-price-ch`, `data-price-dl`, `data-price-mb`). On-road charges (RTO, road tax, insurance) vary by state and are not hardcoded from guesses; `/pricing` clearly separates verified Ex-Showroom Chennai/Delhi/Mumbai numbers and links to `royalenfield.com/in/en/motorcycles/pricing-new/` for live state RTO/on-road calculation.
