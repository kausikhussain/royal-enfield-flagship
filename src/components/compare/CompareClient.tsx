"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BIKES, getBikeBySlug, type BikeModel } from "@/data/bikes";
import { formatPriceRange, formatSpec } from "@/lib/format";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";

type CategoryTab = "all" | "market" | "engine" | "chassis";

interface SpecRowDef {
  id: string;
  category: Exclude<CategoryTab, "all">;
  label: string;
  getValue: (b: BikeModel) => string;
}

const COMPARE_ROWS: SpecRowDef[] = [
  { id: "status", category: "market", label: "Availability Status", getValue: (b) => b.marketStatus },
  { id: "gen", category: "market", label: "Model Generation", getValue: (b) => b.generation },
  {
    id: "price",
    category: "market",
    label: "Ex-Showroom Price (Chennai)",
    getValue: (b) => formatPriceRange(b.exShowroomMinINR, b.exShowroomMaxINR),
  },
  { id: "arch", category: "engine", label: "Engine Architecture", getValue: (b) => b.specs.engineArchitecture },
  { id: "cc", category: "engine", label: "Displacement", getValue: (b) => b.specs.displacement },
  { id: "power", category: "engine", label: "Maximum Power", getValue: (b) => b.specs.maxPower },
  { id: "torque", category: "engine", label: "Maximum Torque", getValue: (b) => b.specs.maxTorque },
  { id: "gearbox", category: "engine", label: "Transmission", getValue: (b) => b.specs.transmission },
  { id: "cooling", category: "engine", label: "Cooling System", getValue: (b) => b.specs.coolingSystem },
  { id: "frame", category: "chassis", label: "Frame Type", getValue: (b) => b.specs.frameType },
  { id: "front-susp", category: "chassis", label: "Front Suspension", getValue: (b) => b.specs.frontSuspension },
  { id: "rear-susp", category: "chassis", label: "Rear Suspension", getValue: (b) => b.specs.rearSuspension },
  { id: "brakes", category: "chassis", label: "Front / Rear Brakes", getValue: (b) => `${b.specs.frontBrake} | ${b.specs.rearBrake}` },
  { id: "abs", category: "chassis", label: "ABS", getValue: (b) => b.specs.absConfig },
  { id: "seat", category: "chassis", label: "Seat Height", getValue: (b) => formatSpec(b.specs.seatHeight) },
  { id: "gc", category: "chassis", label: "Ground Clearance", getValue: (b) => b.specs.groundClearance },
  { id: "wb", category: "chassis", label: "Wheelbase", getValue: (b) => b.specs.wheelbase },
  { id: "tank", category: "chassis", label: "Fuel Tank", getValue: (b) => b.specs.fuelTankCapacity },
  { id: "weight", category: "chassis", label: "Kerb Weight", getValue: (b) => b.specs.kerbWeight },
  { id: "tyres", category: "chassis", label: "Tyres (Front / Rear)", getValue: (b) => `${b.specs.frontTyre} | ${b.specs.rearTyre}` },
  { id: "dash", category: "chassis", label: "Instrumentation", getValue: (b) => formatSpec(b.specs.instrumentation) },
];

export function CompareClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const store = useShowroomStore();

  const [category, setCategory] = useState<CategoryTab>("all");
  const [diffOnly, setDiffOnly] = useState(false);

  // Sync URL ?bikes=slug1,slug2,slug3 into store on mount
  useEffect(() => {
    const param = searchParams.get("bikes");
    if (param) {
      const valid = param
        .split(",")
        .map((s) => s.trim())
        .filter((s) => Boolean(getBikeBySlug(s)))
        .slice(0, 3);
      if (valid.length >= 2) {
        showroomActions.setCompareSlugs(valid);
      }
    }
  }, [searchParams]);

  const selectedBikes = useMemo(() => {
    const list = store.compareSlugs
      .map((s) => getBikeBySlug(s))
      .filter((b): b is BikeModel => Boolean(b));
    return list.length > 0 ? list : [BIKES[0]!, BIKES[1]!];
  }, [store.compareSlugs]);

  const updateSlot = (slotIdx: number, newSlug: string) => {
    const next = [...selectedBikes.map((b) => b.slug)];
    if (!newSlug) {
      if (next.length > 2) next.splice(slotIdx, 1);
    } else {
      next[slotIdx] = newSlug;
    }
    const deduped = Array.from(new Set(next)).slice(0, 3);
    showroomActions.setCompareSlugs(deduped);
    router.replace(`/compare?bikes=${deduped.join(",")}`, { scroll: false });
  };

  const visibleRows = useMemo(() => {
    return COMPARE_ROWS.filter((row) => {
      if (category !== "all" && row.category !== category) return false;
      if (diffOnly && selectedBikes.length >= 2) {
        const vals = selectedBikes.map((b) => row.getValue(b));
        return new Set(vals).size > 1;
      }
      return true;
    });
  }, [category, diffOnly, selectedBikes]);

  return (
    <div>
      {/* Controls */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <div role="tablist" aria-label="Specification Category Filter" style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {(
            [
              ["all", "All Specifications"],
              ["market", "Market & Pricing"],
              ["engine", "Engine & Gearbox"],
              ["chassis", "Chassis, Brakes & Tyres"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={category === id}
              className={`re-btn ${category === id ? "re-btn--brass" : "re-btn--ghost"}`}
              style={{ minHeight: "38px", padding: "0.4rem 0.75rem", fontSize: "0.75rem" }}
              onClick={() => setCategory(id)}
              data-testid={`compare-tab-${id}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.86rem", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={diffOnly}
              onChange={(e) => setDiffOnly(e.target.checked)}
              style={{ width: "18px", height: "18px" }}
              data-testid="compare-diff-toggle"
            />
            <span>Highlight differences only</span>
          </label>

          {selectedBikes.length < 3 && (
            <button
              type="button"
              className="re-btn re-btn--ghost"
              style={{ minHeight: "38px", fontSize: "0.76rem" }}
              onClick={() => {
                const candidate = BIKES.find((b) => !selectedBikes.some((s) => s.slug === b.slug));
                if (candidate) updateSlot(selectedBikes.length, candidate.slug);
              }}
            >
              + Add 3rd Motorcycle
            </button>
          )}
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="re-table-wrap" tabIndex={0} role="region" aria-label="Motorcycle Side-by-Side Comparison Matrix">
        <table className="re-table" data-testid="compare-matrix">
          <thead>
            <tr>
              <th style={{ width: "22%" }}>Technical Metric</th>
              {selectedBikes.map((bike, idx) => (
                <th key={`${bike.slug}-${idx}`} style={{ width: `${78 / selectedBikes.length}%` }}>
                  <div style={{ display: "grid", gap: "0.65rem" }}>
                    <select
                      aria-label={`Select motorcycle slot ${idx + 1}`}
                      className="re-select"
                      value={bike.slug}
                      onChange={(e) => updateSlot(idx, e.target.value)}
                    >
                      {BIKES.map((opt) => (
                        <option key={opt.slug} value={opt.slug}>
                          {opt.name} ({opt.specs.displacement})
                        </option>
                      ))}
                    </select>
                    <Link href={`/models/${bike.slug}`} className="compare-media-box" style={{ borderRadius: "3px" }}>
                      <img src={bike.heroImage} alt={`${bike.name} studio shot`} />
                    </Link>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "var(--parchment)", fontSize: "0.95rem" }}>{bike.name}</span>
                      {selectedBikes.length > 2 && (
                        <button
                          type="button"
                          onClick={() => updateSlot(idx, "")}
                          style={{ background: "none", border: "none", color: "var(--text-on-dark-muted)", fontSize: "0.75rem" }}
                        >
                          Remove ✕
                        </button>
                      )}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => {
              const vals = selectedBikes.map((b) => row.getValue(b));
              const differs = new Set(vals).size > 1;
              return (
                <tr
                  key={row.id}
                  style={{
                    background: differs ? "rgba(197, 155, 67, 0.04)" : undefined,
                  }}
                >
                  <td style={{ fontWeight: 600, color: "var(--text-on-dark-muted)" }}>{row.label}</td>
                  {selectedBikes.map((bike, idx) => (
                    <td key={`${row.id}-${bike.slug}-${idx}`} className="tabular">
                      {row.getValue(bike)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
