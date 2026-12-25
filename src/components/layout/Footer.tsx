"use client";

import Link from "next/link";
import { ROUTE_LINKS, SITE_CONFIG } from "@/data/siteConfig";
import { scrollToAnchor } from "@/lib/scrollDirector";
import { showroomActions } from "@/state/showroomStore";

export function Footer() {
  return (
    <footer id="contact" className="re-footer">
      <div className="container">
        <div className="footer-plate">
          <span className="footer-bolt footer-bolt--tl" aria-hidden="true" />
          <span className="footer-bolt footer-bolt--tr" aria-hidden="true" />
          <span className="footer-bolt footer-bolt--bl" aria-hidden="true" />
          <span className="footer-bolt footer-bolt--br" aria-hidden="true" />

          <div className="footer-plate__grid">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <span className="eyebrow-label">Final Gallery Plate · Since 1901</span>
                <span className="footer-serial-stamp">PLATE RE-IND · 1901–2026</span>
              </div>
              <h2
                className="display-heading"
                style={{
                  fontSize: "clamp(1.85rem, 4vw, 3.2rem)",
                  marginTop: "0.7rem",
                  color: "var(--parchment)",
                }}
              >
                Made Like a Gun. Pure Motorcycling.
              </h2>
              <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "56ch", margin: "0.85rem 0 1.25rem" }}>
                Built from verified Royal Enfield India product data, official technical brochures,
                authenticated local media assets, and an honest server enquiry boundary.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <button
                  type="button"
                  className="re-btn re-btn--crimson"
                  onClick={() => showroomActions.openEnquiryModal({ enquiryType: "test_ride" })}
                >
                  Book a Test Ride
                </button>
                <Link href={ROUTE_LINKS.dealers} className="re-btn re-btn--ghost">
                  Locate Authorised Dealers
                </Link>
              </div>
            </div>

            <div className="footer-road-stage">
              <img
                src="/media/bikes/classic-350/variant-madras-red.png"
                alt="Royal Enfield Classic 350 Madras Red studio profile"
                width={440}
                height={247}
              />
            </div>
          </div>
        </div>

        <nav className="footer-cols" aria-label="Footer Navigation">
          <div>
            <h3 className="footer-col__title">Exhibition Floors</h3>
            <ul className="footer-col__list">
              <li><Link href="/#home">01 · Architectural Arrival</Link></li>
              <li><Link href="/#motorcycles">02 · Flagship Showroom</Link></li>
              <li><Link href="/#legacy">03 · Heritage Pavilion</Link></li>
              <li><Link href="/#families">04 · Motorcycle Families</Link></li>
              <li><Link href="/#engineering">05 · Engineering Architecture</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">Motorcycles &amp; Tools</h3>
            <ul className="footer-col__list">
              <li><Link href={ROUTE_LINKS.models}>Complete India Lineup (17)</Link></li>
              <li><Link href={ROUTE_LINKS.compare}>Side-by-Side Comparison</Link></li>
              <li><Link href={ROUTE_LINKS.pricing}>India Ex-Showroom Pricing</Link></li>
              <li><Link href="/models/himalayan-750">Himalayan 750 Dossier</Link></li>
              <li><Link href="/models/classic-350">Classic 350 Dossier</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">Ownership &amp; Culture</h3>
            <ul className="footer-col__list">
              <li><Link href={ROUTE_LINKS.dealers}>Authorised India Dealers</Link></li>
              <li><Link href={ROUTE_LINKS.ownership}>Service, Warranty &amp; Manuals</Link></li>
              <li><Link href={ROUTE_LINKS.experiences}>Tours, Slide School &amp; Garage Café</Link></li>
              <li><Link href={ROUTE_LINKS.archives}>Dispatches &amp; Archives</Link></li>
              <li><Link href={ROUTE_LINKS.legal}>Legal, Privacy &amp; Asset Ledger</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">Official Destinations</h3>
            <ul className="footer-col__list">
              <li>
                <a href={SITE_CONFIG.officialSiteUrl} target="_blank" rel="noopener noreferrer">
                  Royal Enfield India Official ↗
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.officialConfiguratorUrl} target="_blank" rel="noopener noreferrer">
                  Make It Yours Configurator ↗
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.officialDealersUrl} target="_blank" rel="noopener noreferrer">
                  Official Dealer Locator ↗
                </a>
              </li>
              <li>
                <span style={{ color: "var(--aged-bone)" }}>
                  Official Support: {SITE_CONFIG.officialSupportPhone}
                </span>
              </li>
              <li>
                <span style={{ color: "var(--text-on-dark-subtle)", fontSize: "0.82rem" }}>
                  {SITE_CONFIG.garageCafeGoa.name} · {SITE_CONFIG.garageCafeGoa.phone}
                </span>
              </li>
            </ul>
          </div>
        </nav>

        <div className="footer-bottom">
          <p style={{ margin: 0, maxWidth: "74ch" }}>{SITE_CONFIG.disclosure}</p>
          <button
            type="button"
            className="re-btn re-btn--ghost"
            onClick={() => scrollToAnchor(0)}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
