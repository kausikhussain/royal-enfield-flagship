"use client";

import { useState } from "react";
import Link from "next/link";
import { BIKES } from "@/data/bikes";
import { SITE_CONFIG } from "@/data/siteConfig";
import { formatINR } from "@/lib/format";

const VERIFIED_CITIES = [
  { id: "Chennai", label: "Chennai, Tamil Nadu (Ex-Showroom Baseline)" },
  { id: "Delhi", label: "New Delhi, Delhi NCR (Ex-Showroom)" },
  { id: "Mumbai", label: "Mumbai, Maharashtra (Ex-Showroom)" },
] as const;

export function PricingClient() {
  const [city, setCity] = useState<string>("Chennai");
  const [familyFilter, setFamilyFilter] = useState<string>("all");

  const rows = BIKES.filter((b) => familyFilter === "all" || b.family === familyFilter);

  return (
    <div>
      <div
        className="pricing-controls-bar"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem",
          padding: "1.1rem",
          background: "var(--cast-slate)",
          border: "1px solid var(--border-brass-hairline)",
          borderRadius: "4px",
          marginBottom: "1.5rem",
        }}
      >
        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)", textTransform: "uppercase" }}>
            Select Verified City Context
          </span>
          <select
            className="re-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            data-testid="pricing-city-select"
          >
            {VERIFIED_CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Filter by Family
          </span>
          <select
            className="re-select"
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
          >
            <option value="all">All 17 Active Models</option>
            <option value="heritage">Heritage</option>
            <option value="adventure">Adventure</option>
            <option value="twins">650 Twins</option>
            <option value="cruiser">Cruisers</option>
            <option value="roadster">Roadsters</option>
            <option value="scrambler">Scramblers</option>
          </select>
        </label>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.35rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Live On-Road / State RTO Quote
          </span>
          <a
            href={SITE_CONFIG.officialPricingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="re-btn re-btn--brass"
          >
            Official India Pricelist &amp; On-Road ↗
          </a>
        </div>
      </div>

      {/* Explicit Price Component Breakdown */}
      <div
        className="pricing-policy-note"
        style={{
          padding: "1rem 1.15rem",
          background: "rgba(197, 155, 67, 0.08)",
          border: "1px solid var(--border-dark-hairline)",
          borderRadius: "4px",
          marginBottom: "1.5rem",
          fontSize: "0.88rem",
          color: "var(--aged-bone)",
        }}
      >
        <strong>Price Breakdown Policy ({city}):</strong> Values below display verified{" "}
        <strong>Ex-Showroom ({city})</strong> prices extracted directly from Royal Enfield India
        product pages on <code>2026-12-18</code> (official HTML exposes identical{" "}
        <code>data-price-ch / dl / mb</code> baselines across Chennai, Delhi, and Mumbai). State{" "}
        <strong>RTO Registration</strong>, <strong>Mandatory Insurance</strong>, and optional
        accessories are not fabricated—consult the{" "}
        <a href={SITE_CONFIG.officialPricingUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}>
          official Royal Enfield India Pricelist
        </a>{" "}
        or an authorised dealership for live on-road invoices in your city.
      </div>

      <div className="re-table-wrap pricing-table-wrap" tabIndex={0} role="region" aria-label="India Ex-Showroom Pricing Table">
        <table className="re-table pricing-table">
          <thead>
            <tr>
              <th>Model &amp; Status</th>
              <th>Variant / Colourway</th>
              <th>Ex-Showroom ({city})</th>
              <th>RTO / Insurance / On-Road</th>
              <th>Source &amp; Verified Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.flatMap((bike) =>
              bike.variants.map((variant, vIdx) => (
                <tr key={`${bike.slug}-${variant.id}`}>
                  <td>
                    {vIdx === 0 ? (
                      <div>
                        <Link href={`/models/${bike.slug}`} style={{ fontWeight: 700, color: "var(--parchment)" }}>
                          {bike.name}
                        </Link>
                        <div style={{ fontSize: "0.74rem", color: "var(--text-on-dark-muted)" }}>
                          {bike.officialSeriesLabel}
                        </div>
                      </div>
                    ) : (
                      <span style={{ fontSize: "0.78rem", color: "var(--text-on-dark-subtle)" }}>
                        {bike.name}
                      </span>
                    )}
                  </td>
                  <td>
                    {variant.name}
                    {variant.trimLabel ? (
                      <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-on-dark-muted)" }}>
                        {variant.trimLabel}
                      </span>
                    ) : null}
                  </td>
                  <td className="tabular" style={{ fontWeight: 700, color: "var(--accent-brass-bright)" }}>
                    {variant.exShowroomINR ? `${formatINR(variant.exShowroomINR)}*` : "Not published"}
                  </td>
                  <td style={{ fontSize: "0.82rem", color: "var(--text-on-dark-muted)" }}>
                    State-dependent ·{" "}
                    <a href={SITE_CONFIG.officialPricingUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                      Check live on-road ↗
                    </a>
                  </td>
                  <td style={{ fontSize: "0.78rem", color: "var(--text-on-dark-muted)" }}>
                    <a href={bike.officialUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                      Official Page ↗
                    </a>{" "}
                    · {bike.priceVerificationDate}
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
