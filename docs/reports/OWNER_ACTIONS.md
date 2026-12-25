# OWNER ACTIONS — PRODUCTION CREDENTIALS, LICENSING & LAUNCH CHECKLIST

This document lists every external integration, commercial license item, and production operational action that requires owner credentials, third-party approval, or hosting configuration prior to public deployment.

---

## 1. Environment Variables Required Before Public Launch

Configure the following secrets inside your hosting provider (e.g., Vercel Environment Variables — never commit `.env.local` to source control):

### A. Enquiry Notification Provider (`POST /api/enquiries`)
Without at least one configured delivery path below, `/api/enquiries` intentionally returns **`503 SERVICE_UNCONFIGURED`** and displays a transparent notice directing visitors to official Royal Enfield channels.

Choose **Option 1** (CRM / Webhook forwarding) and/or **Option 2** (Resend transactional email):

| Variable | Purpose | Requirement |
|---|---|---|
| `ENQUIRY_WEBHOOK_URL` | Destination HTTPS endpoint to receive validated test-ride / exchange JSON payloads (`ticketId`, model, city, customer details) | Optional if using Resend; required for CRM pipeline forwarding |
| `RESEND_API_KEY` | Resend API key (`https://api.resend.com/emails`) | Required if forwarding enquiries via Resend |
| `ENQUIRY_RECIPIENT_EMAIL` | Destination mailbox receiving validated enquiry JSON alerts | Required when `RESEND_API_KEY` is set |
| `RESEND_FROM_EMAIL` | Verified sender domain address in Resend (defaults to `onboarding@resend.dev` for sandbox only) | Strongly recommended before production |

### B. Multi-Instance Durable Rate Limiting (`src/lib/rateLimiter.ts`)
The enquiry endpoint enforces **12 requests per 60 seconds per IP** plus a 30-second duplicate payload fingerprint lock:

| Variable | Purpose | Requirement |
|---|---|---|
| `UPSTASH_REDIS_REST_URL` | Shared Upstash Redis REST URL for cross-instance sliding-window rate limiting across serverless nodes | Strongly recommended for serverless / multi-node production |
| `UPSTASH_REDIS_REST_TOKEN` | Bearer token for Upstash Redis REST pipeline calls | Required alongside `UPSTASH_REDIS_REST_URL` |

*Current behavior when omitted:* Falls back to atomic temp-file persistence (`os.tmpdir()/re-flagship-rate-limits.json`), which works cleanly on single-node servers/VMs (verified returning `429 DUPLICATE_ENQUIRY` in Playwright E2E) but is isolated per serverless container instance.

---

## 2. Commercial Licensing & Legal Approvals

1. **Royal Enfield OEM Photography & Technical Assets (`150` files in `public/media/bikes/`):**
   - Studio profile cutouts, official colourway photography, gallery shots, and isolated engine/chassis images are mirrored locally from `royalenfield.com/content/dam/...` and logged individually in `ASSET_MANIFEST.md` and `/legal`.
   - **Action Required:** Obtain formal written permission/brand license from Royal Enfield / Eicher Motors Limited before deploying this project as an authorised dealership site or commercial property, OR keep the explicit non-affiliation showcase disclosure in `src/data/siteConfig.ts` and `/legal` for private portfolio/demonstration use only.
2. **Architectural Concept Renders (`2` files in `public/media/architecture/`):**
   - `hero-exterior.jpg` and `hero-interior.jpg` are pure-architecture concept renders (zero AI motorcycles) currently labeled `"Architectural Concept Render"` in the UI and manifest. Replace with commissioned architectural photography if moving to an official storefront build.
3. **Creative Commons Wikimedia Commons Attribution (`10` files in `public/media/heritage/`):**
   - Individual photographer credits and `CC BY 2.0` / `CC BY-SA 3.0` / `CC BY-SA 4.0` / `Public Domain` licenses are embedded in `src/data/pavilion.ts`, `src/data/dispatches.ts`, `ASSET_MANIFEST.md`, and `/legal`. Retain visible author + license attributions alongside these images in production.

---

## 3. Data Governance & Live Pricing Maintenance

1. **Canonical Domain Update (`src/app/layout.tsx` & `src/app/sitemap.ts`):**
   - Update `metadataBase` placeholder (`https://royalenfield-flagship.example.in`) to your actual custom production domain before enabling indexing.
2. **Authorized Dealer Dataset Sync (`src/data/dealers.json`):**
   - Currently houses `4,031` dealer records extracted from `dealers.royalenfield.com` on `2026-12-18`. Schedule periodic syncs with Royal Enfield's official partner feed if official dealer onboarding occurs.
3. **Ex-Showroom Pricing Verification Cadence:**
   - All baseline Chennai/Delhi/Mumbai Ex-Showroom INR figures carry verification date `2026-12-18` in `src/data/bikes.ts`. Update prices when Royal Enfield announces model-year or GST revisions, or connect an authorised DMS/pricing feed.
