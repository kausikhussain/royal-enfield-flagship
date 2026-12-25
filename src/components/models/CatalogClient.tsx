"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BIKES,
  DISCONTINUED_REFERENCE_MODELS,
  getBikeBySlug,
  type EditorialFamilyId,
} from "@/data/bikes";
import { EDITORIAL_FAMILIES } from "@/data/families";
import { formatINR, formatPriceRange } from "@/lib/format";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";

interface CatalogClientProps {
  initialFamily?: string;
}

export function CatalogClient({ initialFamily = "all" }: CatalogClientProps) {
  const store = useShowroomStore();
  const [search, setSearch] = useState("");
  const [family, setFamily] = useState<string>(initialFamily);
  const [ccBracket, setCcBracket] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = BIKES.filter((b) => {
      if (q) {
        const hit =
          b.name.toLowerCase().includes(q) ||
          b.officialSeriesLabel.toLowerCase().includes(q) ||
          b.specs.engineArchitecture.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (family !== "all" && b.family !== (family as EditorialFamilyId)) {
        return false;
      }
      if (ccBracket === "350" && b.displacementCC > 360) return false;
      if (ccBracket === "440-450" && (b.displacementCC < 440 || b.displacementCC > 460)) return false;
      if (ccBracket === "650-750" && b.displacementCC < 640) return false;
      if (maxPrice !== "all") {
        const cap = Number(maxPrice);
        if ((b.exShowroomMinINR ?? 9999999) > cap) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => (a.exShowroomMinINR ?? 0) - (b.exShowroomMinINR ?? 0));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => (b.exShowroomMinINR ?? 0) - (a.exShowroomMinINR ?? 0));
    }
    if (sortBy === "cc-desc") {
      return [...list].sort((a, b) => b.displacementCC - a.displacementCC);
    }
    return list;
  }, [search, family, ccBracket, maxPrice, sortBy]);

  const recentBikes = store.recentBikeSlugs
    .map((s) => getBikeBySlug(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div>
      {recentBikes.length > 0 && (
        <div
          style={{
            marginBottom: "1.5rem",
            padding: "0.85rem 1rem",
            background: "var(--cast-slate)",
            border: "1px solid var(--border-brass-hairline)",
            borderRadius: "4px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.55rem",
          }}
          data-testid="recently-inspected-strip"
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)", textTransform: "uppercase" }}>
            Recently Inspected:
          </span>
          {recentBikes.map((rb) => (
            <Link key={rb.slug} href={`/models/${rb.slug}`} className="re-badge re-badge--brass">
              {rb.name}
            </Link>
          ))}
        </div>
      )}

      {/* Filter Bar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
          gap: "0.8rem",
          padding: "1rem",
          background: "var(--cast-slate)",
          border: "1px solid var(--border-dark-hairline)",
          borderRadius: "4px",
          marginBottom: "1.75rem",
        }}
      >
        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Search Model
          </span>
          <input
            type="search"
            className="re-input"
            placeholder="e.g. Himalayan, 650, J-Series"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="catalog-search-input"
          />
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Editorial Family
          </span>
          <select
            className="re-select"
            value={family}
            onChange={(e) => setFamily(e.target.value)}
            data-testid="catalog-family-select"
          >
            <option value="all">All Families ({BIKES.length})</option>
            {EDITORIAL_FAMILIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.title}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Engine Capacity
          </span>
          <select
            className="re-select"
            value={ccBracket}
            onChange={(e) => setCcBracket(e.target.value)}
            data-testid="catalog-cc-select"
          >
            <option value="all">All Displacements</option>
            <option value="350">350 cc J-Series</option>
            <option value="440-450">440 – 452 cc Singles</option>
            <option value="650-750">648 – 743 cc Twins</option>
          </select>
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Ex-Showroom Ceiling
          </span>
          <select
            className="re-select"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          >
            <option value="all">Any Price</option>
            <option value="210000">Up to ₹ 2,10,000</option>
            <option value="340000">Up to ₹ 3,40,000</option>
            <option value="450000">Up to ₹ 4,50,000</option>
          </select>
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Sort Order
          </span>
          <select
            className="re-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Showroom Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="cc-desc">Displacement: High to Low</option>
          </select>
        </label>
      </div>

      {/* Persistent Compare Dock */}
      {store.compareSlugs.length > 0 && (
        <div
          style={{
            marginBottom: "1.25rem",
            padding: "0.75rem 1rem",
            background: "rgba(197, 155, 67, 0.08)",
            border: "1px solid var(--border-brass-hairline)",
            borderRadius: "4px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--brushed-brass)" }}>
              COMPARE SELECTION ({store.compareSlugs.length}/3):
            </span>
            {store.compareSlugs.map((slug) => {
              const b = getBikeBySlug(slug);
              return b ? (
                <button
                  key={slug}
                  type="button"
                  className="re-badge re-badge--brass"
                  onClick={() => showroomActions.toggleCompareSlug(slug)}
                >
                  {b.name} ✕
                </button>
              ) : null;
            })}
          </div>
          <Link
            href={`/compare?bikes=${store.compareSlugs.join(",")}`}
            className="re-btn re-btn--brass"
            style={{ minHeight: "36px", fontSize: "0.76rem" }}
          >
            Open Side-by-Side Compare →
          </Link>
        </div>
      )}

      {/* Results Count */}
      <div style={{ marginBottom: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-on-dark-muted)" }}>
        Showing {filtered.length} of {BIKES.length} available Royal Enfield India models
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: "2.5rem", background: "var(--cast-slate)", border: "1px solid var(--border-dark-hairline)", borderRadius: "4px" }}>
          <p style={{ marginTop: 0 }}>No motorcycles match the active filter combination.</p>
          <button
            type="button"
            className="re-btn re-btn--brass"
            onClick={() => {
              setSearch("");
              setFamily("all");
              setCcBracket("all");
              setMaxPrice("all");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="cat-grid">
          {filtered.map((bike) => {
            const inCompare = store.compareSlugs.includes(bike.slug);
            return (
              <article key={bike.slug} className="cat-card" data-testid={`catalog-card-${bike.slug}`}>
                <Link href={`/models/${bike.slug}`} className="cat-media" aria-label={`Inspect ${bike.name} dossier`}>
                  <img src={bike.heroImage} alt={`${bike.name} studio profile`} />
                </Link>
                <div className="cat-card__body">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem" }}>
                    <span className="re-badge re-badge--brass">{bike.officialSeriesLabel}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)" }}>
                      {bike.variants.length} colours
                    </span>
                  </div>

                  <div>
                    <h2 className="display-heading" style={{ fontSize: "1.45rem" }}>
                      <Link href={`/models/${bike.slug}`}>{bike.name}</Link>
                    </h2>
                    <div className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.86rem", color: "var(--accent-brass-bright)", marginTop: "0.2rem" }}>
                      {formatPriceRange(bike.exShowroomMinINR, bike.exShowroomMaxINR)}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-on-dark-subtle)" }}>
                      Ex-showroom {bike.priceCity}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-on-dark-muted)", flex: 1 }}>
                    {bike.specs.maxPower} · {bike.specs.maxTorque} · {bike.specs.kerbWeight}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", paddingTop: "0.5rem", borderTop: "1px solid var(--border-dark-hairline)" }}>
                    <Link
                      href={`/models/${bike.slug}`}
                      className="re-btn re-btn--crimson"
                      style={{ minHeight: "38px", padding: "0.4rem 0.75rem", fontSize: "0.74rem", flex: 1 }}
                    >
                      Open Dossier →
                    </Link>
                    <button
                      type="button"
                      className={`re-btn ${inCompare ? "re-btn--brass" : "re-btn--ghost"}`}
                      style={{ minHeight: "38px", padding: "0.4rem 0.75rem", fontSize: "0.74rem" }}
                      onClick={() => showroomActions.toggleCompareSlug(bike.slug)}
                    >
                      {inCompare ? "Compared ✓" : "+ Compare"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Discontinued / Reference Directory */}
      <section style={{ marginTop: "3.5rem", paddingTop: "2rem", borderTop: "1px solid var(--border-dark-hairline)" }}>
        <span className="eyebrow-label">Reference Directory · Superseded Models</span>
        <h2 className="display-heading" style={{ fontSize: "1.65rem", marginTop: "0.35rem" }}>
          Discontinued &amp; Redirected India Entries
        </h2>
        <div className="re-table-wrap" tabIndex={0} role="region" aria-label="Discontinued Reference Models Table" style={{ marginTop: "1rem" }}>
          <table className="re-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Market Status</th>
                <th>Displacement</th>
                <th>Superseded By</th>
                <th>Official Verification Note</th>
              </tr>
            </thead>
            <tbody>
              {DISCONTINUED_REFERENCE_MODELS.map((ref) => (
                <tr key={ref.id}>
                  <td style={{ fontWeight: 700 }}>{ref.name}</td>
                  <td><span className="re-badge re-badge--crimson">{ref.marketStatus}</span></td>
                  <td className="tabular">{ref.displacementCC} cc</td>
                  <td>
                    <Link href={`/models/${ref.supersededBySlug}`} style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}>
                      {ref.supersededByName} →
                    </Link>
                  </td>
                  <td style={{ color: "var(--text-on-dark-muted)", fontSize: "0.86rem" }}>
                    {ref.notes} (Verified {ref.verifiedDate})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
