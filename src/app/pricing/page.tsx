import type { Metadata } from "next";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { PricingClient } from "@/components/pricing/PricingClient";

export const metadata: Metadata = {
  title: "India Ex-Showroom Pricing Ledger (INR)",
  description:
    "Verified Royal Enfield India Ex-Showroom pricing across all 17 active models and colourways with explicit city context and source dates.",
};

export default function PricingPage() {
  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <div className="pricing-intro-header">
          <span className="eyebrow-label">Verified INR Pricing · 2026-12-18</span>
          <KineticHeading as="h1" text="India Pricing Experience" />
          <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "66ch", margin: "0.65rem 0 1.75rem" }}>
            Authoritative Ex-Showroom figures sourced directly from Royal Enfield India model pages.
            We never extrapolate synthetic on-road fees or represent single-city pricing as a national quote.
          </p>
        </div>
        <PricingClient />
      </div>
    </main>
  );
}
