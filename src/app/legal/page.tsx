import type { Metadata } from "next";
import { ASSET_MANIFEST } from "@/data/assetManifest";
import { SITE_CONFIG } from "@/data/siteConfig";
import { KineticHeading } from "@/components/ui/KineticHeading";

export const metadata: Metadata = {
  title: "Legal Disclosure, Privacy & Asset Attribution Ledger",
  description:
    "Independent project disclosure, enquiry processing boundaries, and complete 162-entry media licensing and attribution ledger.",
};

export default function LegalPage() {
  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Governance &amp; Transparency</span>
        <KineticHeading as="h1" text="Legal & Asset Ledger" />

        <section style={{ marginTop: "1.5rem", display: "grid", gap: "1rem" }}>
          <div style={{ padding: "1.25rem", background: "var(--cast-slate)", border: "1px solid var(--border-brass-hairline)", borderRadius: "4px" }}>
            <h2 className="display-heading" style={{ fontSize: "1.35rem" }}>Independent Showcase Notice</h2>
            <p style={{ color: "var(--aged-bone)", marginBottom: 0 }}>{SITE_CONFIG.disclosure}</p>
          </div>

          <div style={{ padding: "1.25rem", background: "var(--cast-slate)", border: "1px solid var(--border-dark-hairline)", borderRadius: "4px" }}>
            <h2 className="display-heading" style={{ fontSize: "1.35rem" }}>Enquiry Processing &amp; Data Retention</h2>
            <p style={{ color: "var(--text-on-dark-muted)", marginBottom: 0 }}>
              <code>POST /api/enquiries</code> validates requests using Zod, enforces IP rate limits
              (12 requests / 60s), and returns <code>503 SERVICE_UNCONFIGURED</code> when live CRM or
              email credentials are absent—storing no personal details in unconfigured mode and never
              fabricating dealership confirmations.
            </p>
          </div>
        </section>

        <section style={{ marginTop: "2.5rem" }}>
          <span className="eyebrow-label">Complete Media Provenance ({ASSET_MANIFEST.length} Local Files)</span>
          <h2 className="display-heading" style={{ fontSize: "1.65rem", marginTop: "0.3rem", marginBottom: "1rem" }}>
            Asset Attribution Ledger
          </h2>
          <div className="re-table-wrap" tabIndex={0} role="region" aria-label="Asset Attribution Ledger Table">
            <table className="re-table">
              <thead>
                <tr>
                  <th>Local Asset Path</th>
                  <th>Category</th>
                  <th>Dimensions</th>
                  <th>Attribution &amp; License</th>
                </tr>
              </thead>
              <tbody>
                {ASSET_MANIFEST.map((asset) => (
                  <tr key={asset.localPath}>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>{asset.localPath}</td>
                    <td>{asset.category}</td>
                    <td className="tabular">{asset.width}×{asset.height}</td>
                    <td style={{ fontSize: "0.82rem", color: "var(--text-on-dark-muted)" }}>
                      {asset.attribution} · <em>{asset.license}</em>{" "}
                      {asset.sourceUrl.startsWith("http") && (
                        <a href={asset.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}>
                          Source ↗
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
