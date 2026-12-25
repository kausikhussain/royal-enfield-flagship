import { Suspense } from "react";
import type { Metadata } from "next";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { CompareClient } from "@/components/compare/CompareClient";

export const metadata: Metadata = {
  title: "Side-by-Side Motorcycle Comparison",
  description:
    "Compare two or three Royal Enfield India motorcycles side-by-side with category tabs, difference filtering, consistent units, and honest missing-spec handling.",
};

export default function ComparePage() {
  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Technical Matrix · Consistent Units</span>
        <KineticHeading as="h1" text="Compare Specifications" />
        <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "62ch", margin: "0.65rem 0 1.75rem" }}>
          Inspect up to three Royal Enfield India motorcycles across different generations and engine
          platforms. Unpublished figures remain explicitly marked &ldquo;Not published&rdquo; rather than coerced to zero.
        </p>
        <Suspense fallback={<div style={{ minHeight: "1000px", color: "var(--text-on-dark-muted)" }}>Loading comparison matrix...</div>}>
          <CompareClient />
        </Suspense>
      </div>
    </main>
  );
}
