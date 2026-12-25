"use client";

import { useState } from "react";
import Link from "next/link";
import { ENGINEERING_PILLARS } from "@/data/engineering";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { atelierAudio } from "@/lib/atelierAudio";

export function EngineeringSection() {
  const [activeId, setActiveId] = useState(ENGINEERING_PILLARS[0]?.id ?? "chassis-harris");
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    ENGINEERING_PILLARS[0]?.hotspots[0]?.id ?? null,
  );

  const pillar =
    ENGINEERING_PILLARS.find((p) => p.id === activeId) ?? ENGINEERING_PILLARS[0]!;
  const activeHotspot =
    pillar.hotspots.find((h) => h.id === selectedHotspotId) ?? pillar.hotspots[0]!;

  const selectPillar = (id: string) => {
    atelierAudio.playDetent();
    setActiveId(id);
    const nextPillar = ENGINEERING_PILLARS.find((p) => p.id === id);
    setSelectedHotspotId(nextPillar?.hotspots[0]?.id ?? null);
  };

  return (
    <section
      id="engineering"
      className="engineering-section"
      aria-labelledby="engineering-title"
    >
      <div className="container">
        <span className="eyebrow-label">Section 05 · The Engineering Atelier</span>
        <KineticHeading as="h2" text="Engineering & Architecture" />
        <h2 id="engineering-title" className="sr-only">
          Engineering &amp; Architecture
        </h2>
        <p style={{ margin: "0.55rem 0 0", maxWidth: "64ch", color: "var(--text-on-dark-muted)" }}>
          Four documented powertrain and chassis architectures photographed directly from Royal
          Enfield engineering hardware—complete with interactive mechanical component callouts verified
          per platform.
        </p>

        <div className="engineering-grid">
          <div className="engineering-tabs" role="tablist" aria-label="Engineering Pillars">
            {ENGINEERING_PILLARS.map((item) => {
              const active = item.id === pillar.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`engineering-tab ${active ? "is-active" : ""}`}
                  onClick={() => selectPillar(item.id)}
                  data-testid={`eng-tab-${item.id}`}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)" }}>
                    {item.code}
                  </span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.2rem", textTransform: "uppercase", color: "var(--gallery-white)" }}>
                    {item.title}
                  </span>
                  <span style={{ fontSize: "0.84rem", color: "var(--text-on-dark-muted)" }}>
                    {item.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="engineering-panel" role="tabpanel" data-testid="engineering-panel">
            {/* Photograph Stage with Interactive Verified Mechanical Hotspots */}
            <div className={`engineering-panel__media ${pillar.image.endsWith(".png") || pillar.image.endsWith(".webp") ? "is-cutout" : ""}`}>
              <img src={pillar.image} alt={pillar.imageAlt} />
              <span className="eng-stage-stamp" aria-hidden="true">
                {pillar.code} · VERIFIED PLATFORM HARDWARE
              </span>
              {pillar.hotspots.map((spot, idx) => {
                const isSelected = activeHotspot?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`eng-hotspot-pin ${isSelected ? "is-active" : ""}`}
                    style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                    onClick={() => {
                      atelierAudio.playDetent();
                      setSelectedHotspotId(spot.id);
                    }}
                    aria-pressed={isSelected}
                    aria-label={`Inspect mechanical feature ${idx + 1}: ${spot.label}`}
                    data-testid={`eng-hotspot-${spot.id}`}
                  >
                    <span className="tabular">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="engineering-panel__body">
              <span className="eyebrow-label">{pillar.code}</span>
              <h3 className="display-heading" style={{ fontSize: "1.75rem", marginTop: "0.35rem" }}>
                {pillar.title}
              </h3>
              <p style={{ margin: "0.65rem 0 0", color: "var(--aged-bone)" }}>{pillar.summary}</p>

              {/* Active Mechanical Hotspot Detail Callout */}
              {activeHotspot && (
                <div className="eng-callout-card" data-testid="eng-hotspot-detail">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "0.65rem" }}>
                    {pillar.hotspots.map((spot, idx) => (
                      <button
                        key={spot.id}
                        type="button"
                        className={`re-btn ${spot.id === activeHotspot.id ? "re-btn--brass" : "re-btn--ghost"}`}
                        style={{ minHeight: "34px", padding: "0.25rem 0.6rem", fontSize: "0.68rem" }}
                        onClick={() => setSelectedHotspotId(spot.id)}
                      >
                        0{idx + 1} · {spot.componentTag}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.02rem", color: "var(--accent-brass-bright)", textTransform: "uppercase" }}>
                    {activeHotspot.label}
                  </div>
                  <p style={{ margin: "0.3rem 0 0", fontSize: "0.86rem", color: "var(--gallery-white)" }}>
                    {activeHotspot.detail}
                  </p>
                </div>
              )}

              <div className="engineering-specs">
                {pillar.verifiedSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      background: "var(--foundry-ink)",
                      border: "1px solid var(--border-dark-hairline)",
                      padding: "0.7rem",
                      borderRadius: "3px",
                    }}
                  >
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
                      {spec.label}
                    </div>
                    <div className="tabular" style={{ fontSize: "0.9rem", fontWeight: 700, marginTop: "0.2rem", color: "var(--gallery-white)" }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "1rem" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)", textTransform: "uppercase", marginBottom: "0.35rem" }}>
                  Platform Applicability
                </div>
                <ul style={{ margin: 0, paddingLeft: "1.15rem", color: "var(--text-on-dark-muted)", fontSize: "0.86rem", display: "grid", gap: "0.25rem" }}>
                  {pillar.appliesTo.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "1rem", paddingTop: "0.85rem", borderTop: "1px solid var(--border-dark-hairline)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ fontSize: "0.76rem", color: "var(--text-on-dark-muted)" }}>
                  Source: {pillar.sourceRef}
                </span>
                <Link href="/compare" className="re-btn re-btn--brass" style={{ minHeight: "38px", fontSize: "0.76rem" }}>
                  Compare Platforms Side-by-Side →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
