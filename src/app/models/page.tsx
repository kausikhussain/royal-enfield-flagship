import type { Metadata } from "next";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { CatalogClient } from "@/components/models/CatalogClient";

export const metadata: Metadata = {
  title: "All 17 Royal Enfield India Motorcycles",
  description:
    "Browse all 17 verified Royal Enfield India retail motorcycles with search, family filters, engine brackets, Ex-Showroom INR pricing, and the Scram 411 reference directory.",
};

export default async function ModelsPage({
  searchParams,
}: {
  searchParams: Promise<{ family?: string }>;
}) {
  const params = await searchParams;
  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Verified India Catalogue · Updated 2026-12-18</span>
        <KineticHeading as="h1" text="Complete Motorcycle Lineup" />
        <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "66ch", margin: "0.65rem 0 1.75rem" }}>
          Every active Royal Enfield India model separated strictly by availability status, verified
          Ex-Showroom pricing, and authentic OEM studio photography.
        </p>
        <CatalogClient initialFamily={params.family ?? "all"} />
      </div>
    </main>
  );
}
