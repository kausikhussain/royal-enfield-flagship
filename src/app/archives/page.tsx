import type { Metadata } from "next";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { ArchivesClient } from "@/components/archives/ArchivesClient";

export const metadata: Metadata = {
  title: "Dispatches & Heritage Archives",
  description:
    "Factual Royal Enfield editorial stories covering Bonneville speed runs, Tiruvottiyur & Oragadam manufacturing, Moto Himalaya, Harris Performance, and Slide School.",
};

export default function ArchivesPage() {
  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Verified Editorial Publication · Zero Fabricated Stories</span>
        <KineticHeading as="h1" text="Dispatches & Chronicles" />
        <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "66ch", margin: "0.65rem 0 1.75rem" }}>
          Six verified dispatches grounded in documented Royal Enfield engineering milestones,
          Indian manufacturing history, and official rider programmes—every photograph explicitly credited.
        </p>
        <ArchivesClient />
      </div>
    </main>
  );
}
