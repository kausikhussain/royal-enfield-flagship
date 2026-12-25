import type { Metadata } from "next";
import Link from "next/link";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Ownership, Service, Ride Sure Warranty & Genuine Parts",
  description:
    "Official Royal Enfield India ownership services: Periodic Maintenance, Ride Sure Extended Warranty, 24x7 Roadside Assistance, Genuine Parts, and Owner Manuals.",
};

const OWNERSHIP_PROGRAMS = [
  {
    code: "SERVICE // 01",
    title: "Service Cost Calculator & Booking",
    summary:
      "Estimate periodic maintenance parts and labour by model and kilometre interval, and schedule workshop slots directly on Royal Enfield's official service portal.",
    href: "https://www.royalenfield.com/in/en/service/#scc",
    cta: "Open Service Cost Calculator ↗",
  },
  {
    code: "WARRANTY // 02",
    title: "Ride Sure Extended Warranty & AMC",
    summary:
      "Factory-backed Ride Sure packages extend standard warranty coverage (up to 4 years / 50,000 km depending on plan tier) with optional annual maintenance labour and wear-item coverage.",
    href: "https://www.royalenfield.com/in/en/service/ride-sure/",
    cta: "Explore Ride Sure Plans ↗",
  },
  {
    code: "ROADSIDE // 03",
    title: "24×7 Roadside Assistance (RSA)",
    summary:
      "Emergency on-site mechanical/electrical support, tyre assistance, battery jump-start, fuel support, and recovery towing to the nearest authorised Royal Enfield workshop.",
    href: "https://www.royalenfield.com/in/en/service/",
    cta: "View RSA Details ↗",
  },
  {
    code: "DOCUMENTATION // 04",
    title: "Owner's Manuals & Digital Quickstart",
    summary:
      "Access model-specific maintenance schedules, torque intervals, engine oil grades, and tyre pressures straight from Royal Enfield India's digital owner library.",
    href: "https://www.royalenfield.com/in/en/support/owners-manual/",
    cta: "Owner's Manuals Library ↗",
  },
];

export default function OwnershipPage() {
  const lead = OWNERSHIP_PROGRAMS[0]!;
  const rest = OWNERSHIP_PROGRAMS.slice(1);

  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Verified After-Sales &amp; Maintenance</span>
        <KineticHeading as="h1" text="Ownership & Workshop Care" />
        <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "66ch", margin: "0.65rem 0 2rem" }}>
          Official Royal Enfield India service, warranty, genuine parts, and roadside programmes are
          managed directly on manufacturer systems. Use the verified links below or contact official
          India customer support at <strong className="tabular">{SITE_CONFIG.officialSupportPhone}</strong>.
        </p>

        {/* Asymmetric 12-Column Editorial Workshop Lead + Verified Helpline Card */}
        <div className="grid-12" style={{ marginBottom: "1.5rem", alignItems: "stretch" }}>
          <article className="col-span-7 ownership-lead-card">
            <div className="ownership-lead-card__media">
              <img
                src="/media/bikes/classic-350/gallery-1.jpg"
                alt="Royal Enfield Classic 350 touring engineering and workshop readiness"
              />
              <div className="ownership-lead-card__scrim" aria-hidden="true" />
              <div className="ownership-lead-card__tag">
                <span className="eyebrow-label">{lead.code}</span>
              </div>
            </div>
            <div style={{ padding: "1.5rem", display: "grid", gap: "0.85rem" }}>
              <h2 className="display-heading" style={{ fontSize: "1.7rem" }}>
                {lead.title}
              </h2>
              <p style={{ margin: 0, color: "var(--aged-bone)" }}>{lead.summary}</p>
              <div>
                <a
                  href={lead.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="re-btn re-btn--brass"
                >
                  {lead.cta}
                </a>
              </div>
            </div>
          </article>

          <aside
            className="col-span-5"
            style={{
              background: "var(--cast-slate)",
              border: "1px solid var(--border-brass-hairline)",
              borderRadius: "4px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "1.25rem",
            }}
          >
            <div>
              <span className="eyebrow-label">Official Support &amp; Genuine Parts</span>
              <h2 className="display-heading" style={{ fontSize: "1.65rem", marginTop: "0.45rem" }}>
                Authorised Network Across 36 States
              </h2>
              <p style={{ color: "var(--text-on-dark-muted)", marginTop: "0.65rem" }}>
                Locate verified Royal Enfield sales dealerships, service workshops, and Genuine Spares
                Distributors across India—or call manufacturer support directly.
              </p>

              <div style={{ marginTop: "1rem", padding: "0.95rem", background: "var(--foundry-ink)", border: "1px solid var(--border-dark-hairline)", borderRadius: "3px" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--brushed-brass)" }}>
                  OFFICIAL INDIA TOLL-FREE HELPLINE
                </div>
                <div className="tabular" style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.65rem", color: "var(--gallery-white)", marginTop: "0.2rem" }}>
                  {SITE_CONFIG.officialSupportPhone}
                </div>
              </div>
            </div>

            <Link href="/dealers" className="re-btn re-btn--crimson" style={{ width: "100%" }}>
              Search 4,031 India Dealers &amp; Workshops →
            </Link>
          </aside>
        </div>

        {/* 3-Up Verified Support Cards */}
        <div className="ownership-secondary-grid">
          {rest.map((item) => (
            <article
              key={item.code}
              style={{
                background: "var(--cast-slate)",
                border: "1px solid var(--border-dark-hairline)",
                borderRadius: "4px",
                padding: "1.35rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div>
                <span className="eyebrow-label">{item.code}</span>
                <h2 className="display-heading" style={{ fontSize: "1.45rem", marginTop: "0.45rem" }}>
                  {item.title}
                </h2>
                <p style={{ color: "var(--text-on-dark-muted)", marginTop: "0.65rem" }}>{item.summary}</p>
              </div>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="re-btn re-btn--brass"
              >
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
