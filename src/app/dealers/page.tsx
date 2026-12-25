import type { Metadata } from "next";
import dealersRaw from "@/data/dealers.json";
import type { DealerRecord } from "@/app/api/dealers/route";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { DealersClient } from "@/components/dealers/DealersClient";

export const metadata: Metadata = {
  title: "Authorised Royal Enfield Dealers Across India",
  description:
    "Search 4,031 verified Royal Enfield India authorised showrooms and spares centres by State, City, or PIN code.",
};

const DEALERS = dealersRaw as DealerRecord[];

export default function DealersPage() {
  const states = Array.from(new Set(DEALERS.map((d) => d.state))).sort();
  const chennaiInitial = DEALERS.filter(
    (d) => d.state.toLowerCase() === "tamil nadu" && d.city.toLowerCase() === "chennai",
  ).slice(0, 48);

  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Verified Network · {DEALERS.length.toLocaleString("en-IN")} Records</span>
        <KineticHeading as="h1" text="Authorised India Dealers" />
        <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "66ch", margin: "0.65rem 0 1.75rem" }}>
          Authorised showroom, service, and spares directory sourced directly from Royal Enfield
          India&apos;s official locator (<code>dealers.royalenfield.com</code>) across 36 states &amp;
          union territories and 1,119 cities.
        </p>
        <DealersClient
          states={states}
          initialDealers={chennaiInitial}
          totalCount={DEALERS.length}
        />
      </div>
    </main>
  );
}
