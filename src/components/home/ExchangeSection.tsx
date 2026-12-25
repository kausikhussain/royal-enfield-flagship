"use client";

import Link from "next/link";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { ROUTE_LINKS, SITE_CONFIG } from "@/data/siteConfig";
import { showroomActions } from "@/state/showroomStore";

export function ExchangeSection() {
  return (
    <section
      id="exchange"
      className="exchange-section"
      aria-labelledby="exchange-title"
    >
      <h2 id="exchange-title" className="sr-only">
        Reown Exchange &amp; Next Motorcycle Discovery
      </h2>
      <div className="exchange-split">
        <div className="exchange-pane exchange-pane--reown">
          <div>
            <span className="eyebrow-label">Section 07A · Pre-Owned Exchange Pathway</span>
            <KineticHeading
              as="h3"
              text="Reown Your Current Machine"
              className=""
            />
            <p style={{ marginTop: "0.85rem", color: "var(--aged-bone)", maxWidth: "50ch" }}>
              Interested in trading your current motorcycle through Royal Enfield&apos;s official Reown
              pre-owned inspection and exchange channel? Submit a transparent trade-in enquiry or
              head straight to the live official Reown portal—without fabricated instant price algorithms.
            </p>
          </div>

          <figure className="exchange-vignette exchange-vignette--dark">
            <img
              src="/media/bikes/interceptor-650/gallery-1.jpg"
              alt="Royal Enfield Interceptor 650 in sunset light representing certified motorcycle continuity"
              width={720}
              height={320}
            />
            <figcaption className="exchange-vignette__cap">
              Official Reown Workshop Evaluation · Zero Algorithmic Estimates
            </figcaption>
          </figure>

          <div className="exchange-actions">
            <button
              type="button"
              className="re-btn re-btn--brass"
              onClick={() =>
                showroomActions.openEnquiryModal({ enquiryType: "reown_exchange" })
              }
            >
              Submit Exchange Enquiry
            </button>
            <a
              href={`${SITE_CONFIG.officialSiteUrl}reown/`}
              target="_blank"
              rel="noopener noreferrer"
              className="re-btn re-btn--ghost"
            >
              Official Reown Portal ↗
            </a>
          </div>
        </div>

        <div className="exchange-pane exchange-pane--discover">
          <div>
            <span className="eyebrow-label" style={{ color: "#7a5315" }}>
              Section 07B · Next Machine &amp; Pricing
            </span>
            <KineticHeading
              as="h3"
              text="Discover Your Next Ride"
              className=""
            />
            <p style={{ marginTop: "0.85rem", color: "var(--text-on-light-muted)", maxWidth: "50ch" }}>
              Explore verified Ex-Showroom India prices across all 17 models, compare technical specs
              side-by-side, inspect authorised dealerships across 36 states, or launch Royal Enfield&apos;s
              official Make It Yours configurator.
            </p>
          </div>

          <figure className="exchange-vignette exchange-vignette--light">
            <img
              src="/media/bikes/super-meteor-650/variant-interstellar-green.webp"
              alt="Royal Enfield Super Meteor 650 Interstellar Green studio profile"
              width={720}
              height={320}
            />
            <figcaption className="exchange-vignette__cap">
              17 Active India Models · Transparent Ex-Showroom Chennai Baseline
            </figcaption>
          </figure>

          <div className="exchange-actions">
            <Link href={ROUTE_LINKS.models} className="re-btn re-btn--crimson">
              Explore 17 Models
            </Link>
            <Link href={ROUTE_LINKS.pricing} className="re-btn re-btn--light-outline">
              India Pricing Ledger
            </Link>
            <Link href={ROUTE_LINKS.dealers} className="re-btn re-btn--light-outline">
              Authorised Dealers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
