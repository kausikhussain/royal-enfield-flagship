"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BikeModel } from "@/data/bikes";
import { ENGINEERING_PILLARS } from "@/data/engineering";
import { formatINR, formatSpec } from "@/lib/format";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";
import { LightboxModal } from "@/components/modals/LightboxModal";

function getMatchedArchitecture(bike: BikeModel) {
  if (bike.specs.displacement.includes("452")) {
    return ENGINEERING_PILLARS.find((p) => p.id === "sherpa-452") ?? ENGINEERING_PILLARS[2]!;
  }
  if (bike.specs.displacement.includes("648") || bike.specs.displacement.includes("647")) {
    return ENGINEERING_PILLARS.find((p) => p.id === "parallel-twin-648") ?? ENGINEERING_PILLARS[3]!;
  }
  if (bike.displacementCC <= 360) {
    return ENGINEERING_PILLARS.find((p) => p.id === "j-series-349") ?? ENGINEERING_PILLARS[1]!;
  }
  return ENGINEERING_PILLARS[0]!;
}

export function DossierClient({ bike }: { bike: BikeModel }) {
  const store = useShowroomStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeMediaUrl, setActiveMediaUrl] = useState(
    bike.variants[0]?.image ?? bike.heroImage,
  );
  const [activeCaption, setActiveCaption] = useState(
    `Studio Profile (${bike.variants[0]?.name ?? "Standard"})`,
  );
  const [zoomActive, setZoomActive] = useState(false);
  const [originPct, setOriginPct] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const variant = bike.variants[selectedVariantIdx] ?? bike.variants[0]!;
  const matchedArch = getMatchedArchitecture(bike);

  useEffect(() => {
    showroomActions.recordRecentBike(bike.slug);
  }, [bike.slug]);

  const handleVariantSelect = (idx: number) => {
    const v = bike.variants[idx];
    if (!v) return;
    setSelectedVariantIdx(idx);
    setActiveMediaUrl(v.image);
    setActiveCaption(`Studio Profile (${v.name})`);
    setZoomActive(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!zoomActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOriginPct({ x, y });
  };

  const allThumbnails = [
    { url: variant.image, label: `Studio Profile (${variant.name})` },
    { url: bike.engineImage, label: "Engine & Crankcase Hardware" },
    ...bike.galleryImages.map((g, i) => ({
      url: g,
      label:
        i === 0
          ? "Front Three-Quarter / Road Profile"
          : i === 1
            ? "Chassis & Suspension Stance"
            : "Riding Environment / Detail",
    })),
  ];

  const isSaved = store.garage.some((g) => g.slug === bike.slug);
  const isCompared = store.compareSlugs.includes(bike.slug);

  const specRows: Array<[string, string | null]> = [
    ["Engine Architecture", bike.specs.engineArchitecture],
    ["Displacement", bike.specs.displacement],
    ["Bore × Stroke", bike.specs.boreStroke],
    ["Compression Ratio", bike.specs.compressionRatio],
    ["Maximum Power", bike.specs.maxPower],
    ["Maximum Torque", bike.specs.maxTorque],
    ["Transmission", bike.specs.transmission],
    ["Clutch", bike.specs.clutch],
    ["Cooling System", bike.specs.coolingSystem],
    ["Fuel System", bike.specs.fuelSystem],
    ["Chassis / Frame", bike.specs.frameType],
    ["Front Suspension", bike.specs.frontSuspension],
    ["Rear Suspension", bike.specs.rearSuspension],
    ["Front Brake", bike.specs.frontBrake],
    ["Rear Brake", bike.specs.rearBrake],
    ["ABS Configuration", bike.specs.absConfig],
    ["Seat Height", bike.specs.seatHeight],
    ["Ground Clearance", bike.specs.groundClearance],
    ["Wheelbase", bike.specs.wheelbase],
    ["Fuel Tank Capacity", bike.specs.fuelTankCapacity],
    ["Kerb Weight", bike.specs.kerbWeight],
    ["Front Tyre", bike.specs.frontTyre],
    ["Rear Tyre", bike.specs.rearTyre],
    ["Instrumentation", bike.specs.instrumentation],
    ["Riding Modes", bike.specs.ridingModes],
    ["Electronics & Equipment", bike.specs.electronics.join(" · ")],
  ];

  return (
    <div>
      {/* Model-Specific Atmospheric Color-Accented Header Strip */}
      <div
        className="dossier-banner"
        style={{ borderTop: `3px solid ${variant.swatchHex}` }}
      >
        <img
          src={bike.galleryImages[0] ?? bike.engineImage}
          alt={`${bike.name} atmospheric banner showcase`}
          className="dossier-banner__bg"
        />
        <div className="dossier-banner__scrim" aria-hidden="true" />
        <div className="dossier-banner__inner">
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <span
              aria-hidden="true"
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: variant.swatchHex,
                border: "1px solid rgba(255,255,255,0.65)",
              }}
            />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.12em", color: "var(--accent-brass-bright)", textTransform: "uppercase" }}>
              {bike.officialSeriesLabel} · {variant.name}
            </span>
          </div>
          <div className="dossier-banner__metrics tabular">
            <span>{bike.specs.displacement}</span>
            <span>·</span>
            <span>{bike.specs.maxPower}</span>
            <span>·</span>
            <span>{bike.specs.kerbWeight}</span>
          </div>
        </div>
      </div>

      {/* Hero Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
          gap: "2.25rem",
          alignItems: "start",
        }}
      >
        <div>
          <div
            className={`macro-stage ${zoomActive ? "is-zoomed" : ""}`}
            onClick={() => setZoomActive((z) => !z)}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setZoomActive(false)}
            role="button"
            tabIndex={0}
            aria-pressed={zoomActive}
            aria-label={`Toggle 1.45x macro zoom inspection on ${bike.name}`}
            data-testid="dossier-macro-stage"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setZoomActive((z) => !z);
              }
            }}
          >
            <img
              src={activeMediaUrl}
              alt={`${bike.name} (${activeCaption})`}
              style={{
                transformOrigin: `${originPct.x}% ${originPct.y}%`,
                transform: zoomActive ? "scale(1.45)" : "scale(1)",
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginTop: "0.65rem" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--text-on-dark-muted)" }}>
              {activeCaption} · Click stage for 1.45× macro pan
            </span>
            <button
              type="button"
              className="re-btn re-btn--ghost"
              style={{ minHeight: "36px", padding: "0.3rem 0.7rem", fontSize: "0.74rem" }}
              onClick={() => setLightboxOpen(true)}
              data-testid="dossier-lightbox-btn"
            >
              Fullscreen Lightbox ⤢
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(105px, 1fr))",
              gap: "0.55rem",
              marginTop: "0.85rem",
            }}
          >
            {allThumbnails.map((thumb) => (
              <button
                key={thumb.url}
                type="button"
                onClick={() => {
                  setActiveMediaUrl(thumb.url);
                  setActiveCaption(thumb.label);
                  setZoomActive(false);
                }}
                aria-label={`View ${thumb.label}`}
                style={{
                  padding: 0,
                  background: "#12100e",
                  border: `1px solid ${activeMediaUrl === thumb.url ? "var(--brushed-brass)" : "var(--border-dark-hairline)"}`,
                  borderRadius: "3px",
                  overflow: "hidden",
                  aspectRatio: "16 / 10",
                }}
              >
                <img
                  src={thumb.url}
                  alt={thumb.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Summary & Actions */}
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <span className="re-badge re-badge--brass">{bike.marketStatus}</span>
            <span className="re-badge">{bike.generation}</span>
          </div>

          <h1 className="display-heading" style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)" }}>
            {bike.name}
          </h1>
          <p className="editorial-serif" style={{ fontSize: "1.15rem", color: "var(--accent-brass-bright)", margin: "0.35rem 0 0.85rem" }}>
            {bike.editorialTagline}
          </p>
          <p style={{ color: "var(--aged-bone)", marginTop: 0 }}>{bike.shortDescription}</p>

          <div
            style={{
              background: "var(--cast-slate)",
              border: "1px solid var(--border-brass-hairline)",
              padding: "1rem 1.15rem",
              borderRadius: "4px",
              marginBlock: "1.1rem",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
              Selected Colourway · {variant.name} {variant.trimLabel ? `(${variant.trimLabel})` : ""}
            </div>
            <div className="tabular" style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.95rem", color: "var(--gallery-white)", marginTop: "0.2rem" }}>
              {formatINR(variant.exShowroomINR ?? bike.exShowroomMinINR)}*
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-on-dark-muted)" }}>
              Ex-showroom {bike.priceCity} · Verified {bike.priceVerificationDate}
            </div>
          </div>

          {/* Official Colour Variants */}
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--brushed-brass)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Official India Colour Variants ({bike.variants.length})
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {bike.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleVariantSelect(idx)}
                  className={`re-btn ${idx === selectedVariantIdx ? "re-btn--brass" : "re-btn--ghost"}`}
                  style={{ minHeight: "38px", padding: "0.4rem 0.75rem", fontSize: "0.75rem" }}
                  data-testid={`dossier-variant-${v.id}`}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: "11px",
                      height: "11px",
                      borderRadius: "50%",
                      backgroundColor: v.swatchHex,
                      border: "1px solid rgba(255,255,255,0.45)",
                    }}
                  />
                  {v.name}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "1.35rem" }}>
            <button
              type="button"
              className="re-btn re-btn--crimson"
              onClick={() =>
                showroomActions.openEnquiryModal({
                  modelSlug: bike.slug,
                  enquiryType: "test_ride",
                })
              }
            >
              Test-Ride Enquiry
            </button>
            <button
              type="button"
              className="re-btn re-btn--brass"
              onClick={() => showroomActions.addToGarage(bike.slug, variant.name)}
            >
              {isSaved ? "Saved in Garage ✓" : "Save to Garage"}
            </button>
            <button
              type="button"
              className="re-btn re-btn--ghost"
              onClick={() => showroomActions.toggleCompareSlug(bike.slug)}
            >
              {isCompared ? "In Compare Matrix ✓" : "+ Compare"}
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem", fontSize: "0.84rem" }}>
            <a href={bike.configuratorUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}>
              Make It Yours Configurator ↗
            </a>
            <a href={bike.brochureUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gallery-white)", textDecoration: "underline" }}>
              Official Spec PDF ↗
            </a>
            <a href={bike.officialUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-on-dark-muted)", textDecoration: "underline" }}>
              Royal Enfield India Page ↗
            </a>
          </div>
        </div>
      </div>

      {/* Model-Specific Mechanical Architecture Feature Card */}
      <section
        style={{
          marginTop: "3rem",
          background: "var(--cast-slate)",
          border: "1px solid var(--border-brass-hairline)",
          borderRadius: "4px",
          padding: "1.5rem",
        }}
        aria-labelledby="arch-spotlight-heading"
      >
        <div className="grid-12" style={{ alignItems: "center" }}>
          <div className="col-span-5">
            <div className="cat-media" style={{ borderRadius: "3px", border: "1px solid var(--border-dark-hairline)" }}>
              <img src={bike.engineImage} alt={`${bike.name} mechanical assembly`} />
            </div>
          </div>
          <div className="col-span-7">
            <span className="eyebrow-label">Mechanical Focus · {matchedArch.code}</span>
            <h2 id="arch-spotlight-heading" className="display-heading" style={{ fontSize: "1.65rem", marginTop: "0.35rem" }}>
              {bike.specs.engineArchitecture}
            </h2>
            <p className="editorial-serif" style={{ color: "var(--aged-bone)", marginTop: "0.55rem" }}>
              {matchedArch.technicalNotes[0]}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "0.65rem", marginTop: "1rem" }}>
              <div style={{ background: "var(--foundry-ink)", padding: "0.65rem", borderRadius: "2px", border: "1px solid var(--border-dark-hairline)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--brushed-brass)" }}>FRAME ARCHITECTURE</div>
                <div style={{ fontSize: "0.86rem", fontWeight: 700, marginTop: "0.2rem" }}>{bike.specs.frameType}</div>
              </div>
              <div style={{ background: "var(--foundry-ink)", padding: "0.65rem", borderRadius: "2px", border: "1px solid var(--border-dark-hairline)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--brushed-brass)" }}>OUTPUT &amp; TORQUE</div>
                <div className="tabular" style={{ fontSize: "0.86rem", fontWeight: 700, marginTop: "0.2rem" }}>
                  {bike.specs.maxPower} · {bike.specs.maxTorque}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Model-Specific Verified Product Feature Stories */}
      {bike.galleryImages.length >= 2 && (
        <section style={{ marginTop: "2.75rem" }} aria-labelledby="feature-stories-heading">
          <span className="eyebrow-label">Model Feature Breakdown</span>
          <h2 id="feature-stories-heading" className="display-heading" style={{ fontSize: "1.7rem", marginTop: "0.3rem", marginBottom: "1rem" }}>
            Chassis, Braking &amp; Rider Architecture — {bike.name}
          </h2>
          <div className="dossier-stories-grid">
            <article className="dossier-story-card">
              <div className="dossier-story-card__media">
                <img src={bike.galleryImages[0]} alt={`${bike.name} suspension and rolling chassis`} />
              </div>
              <div className="dossier-story-card__body">
                <span className="eyebrow-label">01 · Suspension &amp; Stance</span>
                <p style={{ margin: "0.45rem 0 0", fontSize: "0.88rem", color: "var(--aged-bone)" }}>
                  Front: {bike.specs.frontSuspension}. Rear: {bike.specs.rearSuspension}. Ground clearance: {formatSpec(bike.specs.groundClearance)}.
                </p>
              </div>
            </article>
            <article className="dossier-story-card">
              <div className="dossier-story-card__media">
                <img src={bike.galleryImages[1]} alt={`${bike.name} braking hardware and wheel stance`} />
              </div>
              <div className="dossier-story-card__body">
                <span className="eyebrow-label">02 · Braking &amp; Tyres</span>
                <p style={{ margin: "0.45rem 0 0", fontSize: "0.88rem", color: "var(--aged-bone)" }}>
                  {bike.specs.absConfig}. Front {bike.specs.frontBrake}, Rear {bike.specs.rearBrake}.
                </p>
              </div>
            </article>
            <article className="dossier-story-card">
              <div className="dossier-story-card__media">
                <img src={bike.galleryImages[2] ?? bike.engineImage} alt={`${bike.name} cockpit and rider equipment`} />
              </div>
              <div className="dossier-story-card__body">
                <span className="eyebrow-label">03 · Cockpit &amp; Ergonomics</span>
                <p style={{ margin: "0.45rem 0 0", fontSize: "0.88rem", color: "var(--aged-bone)" }}>
                  Seat height {bike.specs.seatHeight} · Tank {bike.specs.fuelTankCapacity}. Cockpit: {bike.specs.instrumentation}.
                </p>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Full Specifications Table */}
      <section style={{ marginTop: "3.25rem" }} aria-labelledby="specs-heading">
        <span className="eyebrow-label">Verified Technical Sheet</span>
        <h2 id="specs-heading" className="display-heading" style={{ fontSize: "1.95rem", marginTop: "0.3rem", marginBottom: "1rem" }}>
          Complete Specifications — {bike.name}
        </h2>

        {bike.sourceNotes && (
          <p style={{ padding: "0.75rem 1rem", background: "rgba(185, 150, 88, 0.1)", border: "1px solid var(--border-brass-hairline)", borderRadius: "4px", fontSize: "0.88rem", color: "var(--aged-bone)" }}>
            <strong>Verification Note:</strong> {bike.sourceNotes}
          </p>
        )}

        <div className="re-table-wrap" tabIndex={0} role="region" aria-label={`${bike.name} Technical Specifications Table`}>
          <table className="re-table">
            <thead>
              <tr>
                <th style={{ width: "34%" }}>Parameter</th>
                <th>Verified India Specification</th>
              </tr>
            </thead>
            <tbody>
              {specRows.map(([label, value]) => (
                <tr key={label}>
                  <td style={{ fontWeight: 600, color: "var(--text-on-dark-muted)" }}>{label}</td>
                  <td className="tabular">{formatSpec(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: "1.25rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", fontSize: "0.8rem", color: "var(--text-on-dark-muted)" }}>
          <div>
            Sources:{" "}
            {bike.sourceUrls.map((u, idx) => (
              <span key={u}>
                <a href={u} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", color: "var(--accent-brass-bright)" }}>
                  Official Reference {idx + 1}
                </a>
                {idx < bike.sourceUrls.length - 1 ? " · " : ""}
              </span>
            ))}
          </div>
          <Link href={`/compare?bikes=${bike.slug},himalayan-450`} style={{ color: "var(--accent-brass-bright)", fontWeight: 700 }}>
            Compare {bike.name} in Matrix →
          </Link>
        </div>
      </section>

      <LightboxModal
        open={lightboxOpen}
        src={activeMediaUrl}
        alt={`${bike.name} ${variant.name}`}
        caption={`${bike.name} — ${activeCaption}`}
        credit="Royal Enfield India Official Product Media"
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
