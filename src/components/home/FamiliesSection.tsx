"use client";

import { useState } from "react";
import Link from "next/link";
import { getBikeBySlug } from "@/data/bikes";
import { EDITORIAL_FAMILIES } from "@/data/families";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { atelierAudio } from "@/lib/atelierAudio";
import { formatINR } from "@/lib/format";

export function FamiliesSection() {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [expandedId, setExpandedId] = useState<string>(EDITORIAL_FAMILIES[0]?.id ?? "heritage");
  const [hoveredBikeSlugByFamily, setHoveredBikeSlugByFamily] = useState<Record<string, string>>({});

  const activeFamily =
    EDITORIAL_FAMILIES.find((f) => f.id === expandedId) ?? EDITORIAL_FAMILIES[0]!;
  const previewSlug =
    hoveredBikeSlugByFamily[activeFamily.id] ?? activeFamily.representativeSlug;
  const previewBike = getBikeBySlug(previewSlug) ?? getBikeBySlug(activeFamily.representativeSlug);

  return (
    <>
      <div
        className={`marquee-band ${marqueePaused ? "is-paused" : ""}`}
        aria-label="Royal Enfield Engineering Highlights Marquee"
      >
        <div className="container" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            type="button"
            className="re-btn re-btn--ghost"
            style={{
              minHeight: "34px",
              padding: "0.25rem 0.65rem",
              fontSize: "0.72rem",
              background: "#0b0b0a",
              borderColor: "rgba(255,255,255,0.45)",
              flexShrink: 0,
            }}
            onClick={() => setMarqueePaused((p) => !p)}
            aria-pressed={marqueePaused}
            data-testid="marquee-toggle-btn"
          >
            {marqueePaused ? "Resume" : "Pause"}
          </button>

          <div style={{ overflow: "hidden", flex: 1 }}>
            <div className="marquee-track">
              <span>SINCE 1901 · MADE LIKE A GUN</span>
              <span>349 CC J-SERIES LONG-STROKE</span>
              <span>452 CC SHERPA LIQUID DOHC</span>
              <span>648 CC 270° PARALLEL TWIN</span>
              <span>743 CC HIMALAYAN 750 TWIN</span>
              <span>HARRIS PERFORMANCE CHASSIS</span>
              <span>SINCE 1901 · MADE LIKE A GUN</span>
              <span>349 CC J-SERIES LONG-STROKE</span>
              <span>452 CC SHERPA LIQUID DOHC</span>
              <span>648 CC 270° PARALLEL TWIN</span>
            </div>
          </div>
        </div>
      </div>

      <section
        id="families"
        className="families-section"
        aria-labelledby="families-title"
      >
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "2rem" }}>
            <div>
              <span className="eyebrow-label" style={{ color: "#735418" }}>
                Section 04 · Architectural Motorcycle Collection
              </span>
              <KineticHeading as="h2" text="Motorcycle Families" />
              <h2 id="families-title" className="sr-only">
                Motorcycle Families
              </h2>
              <p style={{ margin: "0.55rem 0 0", maxWidth: "62ch", color: "var(--text-on-light-muted)" }}>
                Six curated editorial motorcycle families spanning Royal Enfield India&apos;s verified
                17-model lineup. Select any platform row or preview any motorcycle below to inspect its authentic silhouette and starting pricing.
              </p>
            </div>
            <Link href="/models" className="re-btn re-btn--light-outline">
              Explore Complete Lineup (17) →
            </Link>
          </div>

          {/* 12-Column Asymmetric Collection Stage */}
          <div className="grid-12 families-collection-grid">
            {/* Left Directory Index (4 columns) */}
            <div className="col-span-4 families-index-list" role="tablist" aria-label="Motorcycle Families">
              {EDITORIAL_FAMILIES.map((fam, idx) => {
                const isSelected = fam.id === activeFamily.id;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`family-index-item ${isSelected ? "is-expanded" : ""}`}
                    onClick={() => {
                      atelierAudio.playDetent();
                      setExpandedId(fam.id);
                    }}
                    data-testid={`family-blade-${fam.id}`}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <span className="family-index-num tabular">
                        0{idx + 1} · {fam.memberSlugs.length} INDIA MODELS
                      </span>
                      <span aria-hidden="true" style={{ fontSize: "0.9rem" }}>
                        {isSelected ? "→" : "·"}
                      </span>
                    </div>
                    <div className="display-heading family-index-title">{fam.title}</div>
                    <div className="family-index-sub">{fam.subtitle}</div>
                  </button>
                );
              })}
            </div>

            {/* Right Asymmetric Split Editorial Scene + Isolated Studio Silhouette Bay (8 columns) */}
            <div className="col-span-8 family-feature-stage" data-testid="family-feature-stage">
              <div className="family-feature-visual">
                {/* Left Scene Panel */}
                <div className="family-feature-scene">
                  <img
                    src={activeFamily.heroImage}
                    alt={`${activeFamily.title} riding and environment photograph`}
                    className="family-feature-bg"
                  />
                  <div className="family-feature-scrim" aria-hidden="true" />
                  <span className="re-badge" style={{ position: "relative", zIndex: 2, background: "rgba(11,11,10,0.85)", color: "#d4b272", borderColor: "rgba(185,150,88,0.45)", alignSelf: "flex-start" }}>
                    {activeFamily.classificationDisclosure}
                  </span>
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#d4b272", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                      {activeFamily.subtitle}
                    </span>
                    <h3 className="display-heading" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.25rem)", color: "#f9f7f2", marginTop: "0.2rem" }}>
                      {activeFamily.title}
                    </h3>
                  </div>
                </div>

                {/* Right Isolated Studio Bay (zero overlapping motorcycle imagery) */}
                {previewBike && (
                  <div className="family-feature-bay">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#d4b272", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                        {previewBike.officialSeriesLabel}
                      </span>
                      <span className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#f9f7f2", fontWeight: 700 }}>
                        {formatINR(previewBike.exShowroomMinINR)}*
                      </span>
                    </div>
                    <div className="family-feature-cutout">
                      <img
                        src={previewBike.heroImage}
                        alt={`${previewBike.name} authentic studio profile`}
                      />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "1px solid rgba(185, 150, 88, 0.3)", paddingTop: "0.55rem" }}>
                      <span className="display-heading" style={{ fontSize: "1.25rem", color: "#f9f7f2" }}>
                        {previewBike.name}
                      </span>
                      <span className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#c9c1b4" }}>
                        {previewBike.specs.kerbWeight}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="family-feature-panel">
                <p style={{ margin: 0, color: "#2b2823", fontSize: "0.96rem", maxWidth: "66ch" }}>
                  {activeFamily.editorialNote}
                </p>

                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#5e574c", marginBottom: "0.5rem" }}>
                    Verified {activeFamily.title} Models (Hover or Select to Preview Silhouette):
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {activeFamily.memberSlugs.map((slug) => {
                      const m = getBikeBySlug(slug);
                      if (!m) return null;
                      const isActiveBike = previewBike?.slug === slug;
                      return (
                        <button
                          key={slug}
                          type="button"
                          onMouseEnter={() =>
                            setHoveredBikeSlugByFamily((prev) => ({
                              ...prev,
                              [activeFamily.id]: slug,
                            }))
                          }
                          onClick={() => {
                            atelierAudio.playDetent();
                            setHoveredBikeSlugByFamily((prev) => ({
                              ...prev,
                              [activeFamily.id]: slug,
                            }));
                          }}
                          className={`family-model-pill ${isActiveBike ? "is-active" : ""}`}
                          data-testid={`family-preview-${slug}`}
                        >
                          <span>{m.name}</span>
                          <span className="tabular">{formatINR(m.exShowroomMinINR)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.5rem", borderTop: "1px solid rgba(11,11,10,0.12)" }}>
                  {previewBike && (
                    <Link href={`/models/${previewBike.slug}`} className="re-btn re-btn--crimson">
                      Inspect {previewBike.name} Dossier →
                    </Link>
                  )}
                  <Link href={`/models?family=${activeFamily.id}`} className="re-btn re-btn--light-outline">
                    Filter {activeFamily.title} in Catalogue →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
