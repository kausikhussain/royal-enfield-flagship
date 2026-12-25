"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { getBikeBySlug } from "@/data/bikes";
import { formatINR } from "@/lib/format";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";

export function GarageDrawer() {
  const store = useShowroomStore();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!store.garageOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") showroomActions.toggleGarage(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [store.garageOpen]);

  if (!store.garageOpen) return null;

  return (
    <div
      className="re-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Garage Motorcycles"
      data-testid="garage-drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) showroomActions.toggleGarage(false);
      }}
    >
      <div className="re-drawer-panel">
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1rem", borderBottom: "1px solid var(--border-dark-hairline)" }}>
            <div>
              <span className="eyebrow-label">Persistent Collection</span>
              <h2 className="display-heading" style={{ fontSize: "1.6rem", marginTop: "0.25rem" }}>
                Your Garage ({store.garage.length})
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="re-burger"
              style={{ display: "inline-flex" }}
              aria-label="Close garage drawer"
              onClick={() => showroomActions.toggleGarage(false)}
            >
              ✕
            </button>
          </div>

          {store.garage.length === 0 ? (
            <div style={{ padding: "2rem 0", color: "var(--text-on-dark-muted)" }}>
              <p>No motorcycles saved yet. Inspect any flagship bike in the showroom or catalogue to shortlist colourways for comparison or test-ride enquiry.</p>
              <Link
                href="/models"
                className="re-btn re-btn--brass"
                onClick={() => showroomActions.toggleGarage(false)}
              >
                Browse All 17 Motorcycles
              </Link>
            </div>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0", display: "grid", gap: "0.85rem" }}>
              {store.garage.map((entry) => {
                const bike = getBikeBySlug(entry.slug);
                if (!bike) return null;
                const variant = bike.variants.find((v) => v.name === entry.colorName) ?? bike.variants[0];
                return (
                  <li
                    key={entry.slug}
                    style={{
                      background: "var(--foundry-ink)",
                      border: "1px solid var(--border-dark-hairline)",
                      padding: "0.85rem",
                      borderRadius: "4px",
                      display: "grid",
                      gridTemplateColumns: "92px 1fr",
                      gap: "0.85rem",
                      alignItems: "center",
                    }}
                  >
                    <img
                      src={variant?.image ?? bike.heroImage}
                      alt={`${bike.name} ${entry.colorName}`}
                      style={{ width: "92px", height: "58px", objectFit: "contain" }}
                    />
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "0.5rem" }}>
                        <Link
                          href={`/models/${bike.slug}`}
                          style={{ fontWeight: 700, color: "var(--parchment)" }}
                          onClick={() => showroomActions.toggleGarage(false)}
                        >
                          {bike.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => showroomActions.removeFromGarage(bike.slug)}
                          aria-label={`Remove ${bike.name} from garage`}
                          style={{ background: "none", border: "none", color: "var(--text-on-dark-muted)", padding: "2px 6px" }}
                        >
                          ✕
                        </button>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-on-dark-muted)" }}>
                        Colour: {entry.colorName}
                      </div>
                      <div className="tabular" style={{ fontSize: "0.82rem", color: "var(--accent-brass-bright)", marginTop: "0.15rem" }}>
                        {formatINR(variant?.exShowroomINR ?? bike.exShowroomMinINR)}*
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.55rem" }}>
                        <button
                          type="button"
                          className="re-btn re-btn--crimson"
                          style={{ minHeight: "34px", padding: "0.3rem 0.65rem", fontSize: "0.72rem" }}
                          onClick={() => {
                            showroomActions.toggleGarage(false);
                            showroomActions.openEnquiryModal({
                              modelSlug: bike.slug,
                              enquiryType: "test_ride",
                            });
                          }}
                        >
                          Enquire
                        </button>
                        <Link
                          href={`/compare?bikes=${store.garage.slice(0, 3).map((g) => g.slug).join(",")}`}
                          className="re-btn re-btn--ghost"
                          style={{ minHeight: "34px", padding: "0.3rem 0.65rem", fontSize: "0.72rem" }}
                          onClick={() => showroomActions.toggleGarage(false)}
                        >
                          Compare
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div style={{ paddingTop: "1rem", borderTop: "1px solid var(--border-dark-hairline)", fontSize: "0.78rem", color: "var(--text-on-dark-muted)" }}>
          Saved in local browser storage across showroom, catalogue, and dossier pages.
        </div>
      </div>
    </div>
  );
}
