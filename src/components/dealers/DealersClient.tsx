"use client";

import { useEffect, useMemo, useState } from "react";
import type { DealerRecord } from "@/app/api/dealers/route";
import { SITE_CONFIG } from "@/data/siteConfig";
import { showroomActions } from "@/state/showroomStore";

interface DealersClientProps {
  states: string[];
  initialDealers: DealerRecord[];
  totalCount: number;
}

export function DealersClient({
  states,
  initialDealers,
  totalCount,
}: DealersClientProps) {
  const [selectedState, setSelectedState] = useState("Tamil Nadu");
  const [city, setCity] = useState("Chennai");
  const [pincode, setPincode] = useState("");
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const [dealers, setDealers] = useState<DealerRecord[]>(initialDealers);
  const [totalMatched, setTotalMatched] = useState<number>(initialDealers.length);
  const [loading, setLoading] = useState(false);

  const runSearch = async (opts?: {
    stateVal?: string;
    cityVal?: string;
    pinVal?: string;
    typeVal?: string;
    qVal?: string;
  }) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      const st = opts?.stateVal ?? selectedState;
      const ct = opts?.cityVal ?? city;
      const pin = opts?.pinVal ?? pincode;
      const tp = opts?.typeVal ?? type;
      const qv = opts?.qVal ?? query;

      if (st) params.set("state", st);
      if (ct) params.set("city", ct);
      if (pin) params.set("pincode", pin);
      if (tp) params.set("type", tp);
      if (qv) params.set("q", qv);
      params.set("limit", "48");

      const res = await fetch(`/api/dealers?${params.toString()}`);
      const json = (await res.json()) as {
        totalMatched: number;
        items: DealerRecord[];
      };
      setDealers(json.items ?? []);
      setTotalMatched(json.totalMatched ?? 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial Chennai load via props; refetch only on user interaction
  }, []);

  const uniqueCitiesHint = useMemo(() => {
    return Array.from(new Set(dealers.map((d) => d.city))).slice(0, 8);
  }, [dealers]);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runSearch();
        }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
          gap: "0.8rem",
          padding: "1.1rem",
          background: "var(--cast-slate)",
          border: "1px solid var(--border-brass-hairline)",
          borderRadius: "4px",
          marginBottom: "1.5rem",
          alignItems: "end",
        }}
      >
        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            State / UT
          </span>
          <select
            className="re-select"
            value={selectedState}
            onChange={(e) => {
              const nextState = e.target.value;
              setSelectedState(nextState);
              setCity("");
              void runSearch({ stateVal: nextState, cityVal: "" });
            }}
            data-testid="dealer-state-select"
          >
            <option value="">All India ({states.length} States/UTs)</option>
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            City
          </span>
          <input
            className="re-input"
            placeholder="e.g. Chennai, Delhi, Pune"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            data-testid="dealer-city-input"
          />
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            PIN Code
          </span>
          <input
            className="re-input tabular"
            placeholder="e.g. 600002"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Centre Type
          </span>
          <select
            className="re-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Sales &amp; Spares</option>
            <option value="sales">Sales Showrooms</option>
            <option value="spares">Genuine Parts / Spares</option>
          </select>
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
            Locality / Name
          </span>
          <input
            className="re-input"
            placeholder="Road, locality, or showroom"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <button type="submit" className="re-btn re-btn--crimson" disabled={loading} data-testid="dealer-search-btn">
          {loading ? "Searching..." : "Search Directory"}
        </button>
      </form>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-on-dark-muted)" }}>
          Showing {dealers.length} of {totalMatched} matching dealers ({totalCount.toLocaleString("en-IN")} total verified India records)
        </span>
        <a
          href={SITE_CONFIG.officialDealersUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: "0.82rem", color: "var(--accent-brass-bright)", textDecoration: "underline" }}
        >
          Live Official Royal Enfield Dealer Locator ↗
        </a>
      </div>

      {uniqueCitiesHint.length > 1 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.1rem" }}>
          {uniqueCitiesHint.map((ct) => (
            <button
              key={ct}
              type="button"
              className="re-badge"
              onClick={() => {
                setCity(ct);
                void runSearch({ cityVal: ct });
              }}
            >
              {ct}
            </button>
          ))}
        </div>
      )}

      {dealers.length === 0 ? (
        <div style={{ padding: "2rem", background: "var(--cast-slate)", border: "1px solid var(--border-dark-hairline)", borderRadius: "4px" }}>
          <p style={{ marginTop: 0 }}>No authorised dealerships matched your exact query.</p>
          <button
            type="button"
            className="re-btn re-btn--brass"
            onClick={() => {
              setSelectedState("");
              setCity("");
              setPincode("");
              setType("");
              setQuery("");
              void runSearch({ stateVal: "", cityVal: "", pinVal: "", typeVal: "", qVal: "" });
            }}
          >
            Reset Dealer Filters
          </button>
        </div>
      ) : (
        <div className="cat-grid">
          {dealers.map((dealer) => (
            <article
              key={`${dealer.id}-${dealer.pincode}-${dealer.name}`}
              style={{
                background: "var(--cast-slate)",
                border: "1px solid var(--border-dark-hairline)",
                borderRadius: "4px",
                padding: "1.15rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "0.8rem",
              }}
              data-testid="dealer-card"
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.45rem" }}>
                  <span className="re-badge re-badge--brass">{dealer.type || "Sales"}</span>
                  <span className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--text-on-dark-muted)" }}>
                    PIN {dealer.pincode}
                  </span>
                </div>
                <h2 className="display-heading" style={{ fontSize: "1.2rem" }}>
                  {dealer.name}
                </h2>
                <div style={{ fontSize: "0.82rem", color: "var(--accent-brass-bright)", marginTop: "0.2rem" }}>
                  {dealer.city}, {dealer.state}
                </div>
                <p style={{ margin: "0.6rem 0 0", fontSize: "0.86rem", color: "var(--text-on-dark-muted)" }}>
                  {dealer.address}
                </p>
                {dealer.phone && (
                  <p className="tabular" style={{ margin: "0.45rem 0 0", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--aged-bone)" }}>
                    Tel: {dealer.phone}
                  </p>
                )}
                {dealer.hours && (
                  <p className="tabular" style={{ margin: "0.2rem 0 0", fontSize: "0.76rem", color: "var(--text-on-dark-subtle)" }}>
                    Hours: {dealer.hours}
                  </p>
                )}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", paddingTop: "0.65rem", borderTop: "1px solid var(--border-dark-hairline)" }}>
                {dealer.mapUrl && (
                  <a
                    href={dealer.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="re-btn re-btn--ghost"
                    style={{ minHeight: "36px", padding: "0.35rem 0.65rem", fontSize: "0.72rem" }}
                  >
                    Map &amp; Directions ↗
                  </a>
                )}
                <button
                  type="button"
                  className="re-btn re-btn--crimson"
                  style={{ minHeight: "36px", padding: "0.35rem 0.65rem", fontSize: "0.72rem" }}
                  onClick={() =>
                    showroomActions.openEnquiryModal({
                      enquiryType: "test_ride",
                      city: dealer.city,
                      dealerName: dealer.name,
                    })
                  }
                >
                  Enquire Here
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
