"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getShowroomFlagships, type BikeModel } from "@/data/bikes";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { LightboxModal } from "@/components/modals/LightboxModal";
import { atelierAudio } from "@/lib/atelierAudio";
import { formatINR, formatSpec } from "@/lib/format";
import { getMotionPreferences, observeSectionSleep } from "@/lib/scrollDirector";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";
import { ShowroomEngine, type LightingMode, type ProjectedBadge } from "@/three/ShowroomEngine";

const FLAGSHIPS = getShowroomFlagships();

type MediaSlotId = "studio" | "engine" | `gallery-${number}`;

export function ShowroomSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<ShowroomEngine | null>(null);
  const closeInspectorRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const draggingRef = useRef(false);
  const lastClientXRef = useRef(0);

  const store = useShowroomStore();
  const [webglFailed, setWebglFailed] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string>(FLAGSHIPS[0]?.slug ?? "classic-350");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [focusMode, setFocusMode] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [lightingMode, setLightingMode] = useState<LightingMode>("softbox");
  const [audioOn, setAudioOn] = useState(false);
  const [variantIdxBySlug, setVariantIdxBySlug] = useState<Record<string, number>>({});
  const [mediaSlot, setMediaSlot] = useState<MediaSlotId>("studio");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [badges, setBadges] = useState<ProjectedBadge[]>([]);

  const selectedBike: BikeModel =
    FLAGSHIPS.find((b) => b.slug === activeSlug) ?? FLAGSHIPS[0]!;
  const activeVariantIdx = variantIdxBySlug[selectedBike.slug] ?? 0;
  const activeVariant =
    selectedBike.variants[activeVariantIdx] ?? selectedBike.variants[0]!;

  const latestSyncRef = useRef({ activeSlug, inspectorOpen, lightingMode, focusMode });
  latestSyncRef.current = { activeSlug, inspectorOpen, lightingMode, focusMode };

  useEffect(() => {
    const container = stageRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const urlDisabled =
      typeof window !== "undefined" &&
      (new URLSearchParams(window.location.search).get("webgl") === "off" ||
        Boolean((window as unknown as { __RE_DISABLE_WEBGL__?: boolean }).__RE_DISABLE_WEBGL__));

    if (urlDisabled) {
      setWebglFailed(true);
      return;
    }

    let disposed = false;
    let initialized = false;
    let rafId: number | null = null;
    let engine: ShowroomEngine | null = null;
    let unsubSleep: (() => void) | null = null;
    let io: IntersectionObserver | null = null;

    const mountEngine = () => {
      if (disposed || initialized) return;
      initialized = true;
      rafId = window.requestAnimationFrame(() => {
        if (disposed) return;
        const { reduced } = getMotionPreferences();
        engine = new ShowroomEngine({
          container,
          bikes: FLAGSHIPS,
          reducedMotion: reduced,
          onSelectBike: (slug) => {
            atelierAudio.playDetent();
            setActiveSlug(slug);
            setMediaSlot("studio");
            setFocusMode(true);
            setInspectorOpen(true);
            showroomActions.recordRecentBike(slug);
          },
          onHoverBike: setHoveredSlug,
          onProjectBadges: setBadges,
          onWebGLFailure: () => setWebglFailed(true),
        });
        if (disposed) {
          engine.dispose();
          engine = null;
          return;
        }
        engineRef.current = engine;
        const current = latestSyncRef.current;
        engine.setSelectedBike(current.inspectorOpen ? current.activeSlug : null);
        engine.setFocusBay(current.focusMode ? current.activeSlug : null);
        engine.setLightingMode(current.lightingMode);

        unsubSleep = observeSectionSleep(section, (sleeping) => {
          engine?.setSleeping(sleeping);
        });
      });
    };

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight + 650 && rect.bottom > -300) {
      mountEngine();
    } else if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            mountEngine();
          }
        },
        { rootMargin: "700px 0px" },
      );
      io.observe(section);
    } else {
      mountEngine();
    }

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      io?.disconnect();
      unsubSleep?.();
      engine?.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setSelectedBike(inspectorOpen ? activeSlug : null);
  }, [activeSlug, inspectorOpen]);

  useEffect(() => {
    engineRef.current?.setFocusBay(focusMode ? activeSlug : null);
  }, [activeSlug, focusMode]);

  useEffect(() => {
    engineRef.current?.setLightingMode(lightingMode);
  }, [lightingMode]);

  useEffect(() => {
    if (!inspectorOpen) return;
    closeInspectorRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightboxOpen) {
        setInspectorOpen(false);
        returnFocusRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectorOpen, lightboxOpen]);

  const openBayInspector = (slug: string, triggerEl?: HTMLElement | null) => {
    if (triggerEl) {
      returnFocusRef.current = triggerEl;
    }
    atelierAudio.playDetent();
    setActiveSlug(slug);
    setMediaSlot("studio");
    setFocusMode(true);
    setInspectorOpen(true);
    showroomActions.recordRecentBike(slug);
  };

  const stepBayCamera = (dir: -1 | 1) => {
    atelierAudio.playDetent();
    const currentIdx = Math.max(0, FLAGSHIPS.findIndex((b) => b.slug === activeSlug));
    const nextIdx = (currentIdx + dir + FLAGSHIPS.length) % FLAGSHIPS.length;
    const nextBike = FLAGSHIPS[nextIdx]!;
    setActiveSlug(nextBike.slug);
    setFocusMode(true);
  };

  const handleVariantPick = (bike: BikeModel, idx: number) => {
    const v = bike.variants[idx];
    if (!v) return;
    atelierAudio.playDetent();
    setVariantIdxBySlug((prev) => ({ ...prev, [bike.slug]: idx }));
    setMediaSlot("studio");
    engineRef.current?.switchBikeVariantTexture(bike.slug, v.image);
  };

  const inspectorViews = useMemo(() => {
    const views: Array<{ id: MediaSlotId; label: string; src: string; alt: string; isCutout: boolean }> = [
      {
        id: "studio",
        label: `Studio Profile (${activeVariant.name})`,
        src: activeVariant.image,
        alt: `${selectedBike.name} in ${activeVariant.name}`,
        isCutout: true,
      },
      {
        id: "engine",
        label: "Engine Hardware",
        src: selectedBike.engineImage,
        alt: `${selectedBike.name} ${selectedBike.specs.engineArchitecture}`,
        isCutout: selectedBike.engineImage.endsWith(".png") || selectedBike.engineImage.endsWith(".webp"),
      },
    ];
    selectedBike.galleryImages.forEach((src, i) => {
      views.push({
        id: `gallery-${i}`,
        label: `Detail 0${i + 1}`,
        src,
        alt: `${selectedBike.name} official gallery view ${i + 1}`,
        isCutout: false,
      });
    });
    return views;
  }, [selectedBike, activeVariant]);

  const currentMedia =
    inspectorViews.find((v) => v.id === mediaSlot) ?? inspectorViews[0]!;

  const isSavedInGarage = store.garage.some((g) => g.slug === selectedBike.slug);
  const isInCompare = store.compareSlugs.includes(selectedBike.slug);

  return (
    <section
      id="motorcycles"
      ref={sectionRef}
      className="showroom-section"
      data-section-sleep="true"
      aria-labelledby="showroom-title"
    >
      <div className="container showroom-header">
        <div>
          <span className="eyebrow-label">Section 02 · The Royal Enfield Motorcycle Atelier</span>
          <KineticHeading as="h2" text="The Flagship Showroom" />
          <h2 id="showroom-title" className="sr-only">
            The Flagship Showroom
          </h2>
          <p style={{ margin: "0.6rem 0 0", maxWidth: "60ch", color: "var(--text-on-dark-muted)" }}>
            Five flagship India motorcycles staged in a semicircular honed-basalt exhibition hall.
            Drag across the hall to walk the floor, or select any pedestal to enter the full Atelier Inspector.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
          <button
            type="button"
            className="re-audio-btn"
            aria-pressed={audioOn}
            aria-label={audioOn ? "Mute Showroom Atrium Sound" : "Enable Showroom Atrium Sound"}
            onClick={() => setAudioOn(atelierAudio.toggle())}
            data-testid="showroom-audio-btn"
          >
            <span aria-hidden="true">{audioOn ? "◉" : "◎"}</span>
            <span>{audioOn ? "Atrium Sound On" : "Atrium Audio Off"}</span>
          </button>
          <Link href="/models" className="re-btn re-btn--ghost">
            Full 17-Bike Catalogue
          </Link>
          <Link href="/compare" className="re-btn re-btn--brass">
            Compare Selected ({store.compareSlugs.length})
          </Link>
        </div>
      </div>

      {webglFailed ? (
        <div
          className="container showroom-fallback-grid"
          data-testid="showroom-fallback"
          role="region"
          aria-label="Flagship Motorcycles Photographic Fallback"
        >
          {FLAGSHIPS.map((bike) => (
            <button
              key={bike.slug}
              type="button"
              className="showroom-fallback-card"
              onClick={(e) => openBayInspector(bike.slug, e.currentTarget)}
            >
              <img src={bike.heroImage} alt={`${bike.name} official studio photograph`} />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--brushed-brass)" }}>
                  {bike.officialSeriesLabel}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.15rem", textTransform: "uppercase" }}>
                  {bike.name}
                </div>
                <div className="tabular" style={{ fontSize: "0.86rem", color: "var(--text-on-dark-muted)" }}>
                  From {formatINR(bike.exShowroomMinINR)}*
                </div>
              </div>
              <span className="re-badge re-badge--brass">Inspect Dossier →</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div ref={stageRef} className="showroom-stage-wrap" data-testid="showroom-stage">
            <div className="showroom-badge-overlay" aria-hidden={inspectorOpen}>
              {FLAGSHIPS.map((bike) => {
                const proj = badges.find((b) => b.slug === bike.slug);
                if (!proj || !proj.visible) return null;
                const isActive =
                  hoveredSlug === bike.slug ||
                  (focusMode && activeSlug === bike.slug) ||
                  (inspectorOpen && activeSlug === bike.slug);
                return (
                  <button
                    key={bike.slug}
                    type="button"
                    className={`showroom-float-tag ${isActive ? "is-selected" : ""}`}
                    style={{ left: `${proj.x}px`, top: `${proj.y}px` }}
                    onClick={(e) => openBayInspector(bike.slug, e.currentTarget)}
                  >
                    <span className="showroom-float-tag__name">{bike.name}</span>
                    <span className="showroom-float-tag__price tabular">
                      {formatINR(bike.exShowroomMinINR)}*
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portrait Mobile Bottom Dock */}
          <div className="showroom-mobile-dock" role="group" aria-label="Showroom Bay Selector">
            {FLAGSHIPS.map((bike) => (
              <button
                key={bike.slug}
                type="button"
                className={`showroom-dock-btn ${activeSlug === bike.slug ? "is-selected" : ""}`}
                onClick={(e) => openBayInspector(bike.slug, e.currentTarget)}
                data-testid={`mobile-dock-${bike.slug}`}
              >
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.75rem", textTransform: "uppercase" }}>
                  {bike.name}
                </span>
                <span className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--accent-brass-bright)" }}>
                  {formatINR(bike.exShowroomMinINR)}
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      <div className="container showroom-bar">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", alignItems: "center" }}>
          <span className="re-badge re-badge--brass">Active Bay: {selectedBike.name}</span>
          <span className="tabular" style={{ color: "var(--aged-bone)", fontSize: "0.9rem" }}>
            Ex-showroom {selectedBike.priceCity}: {formatINR(selectedBike.exShowroomMinINR)}*
          </span>
          {!webglFailed && (
            <div style={{ display: "inline-flex", gap: "0.35rem", marginLeft: "0.25rem" }}>
              <button
                type="button"
                className="re-btn re-btn--ghost"
                style={{ minHeight: "34px", padding: "0.25rem 0.6rem", fontSize: "0.7rem" }}
                onClick={() => stepBayCamera(-1)}
                aria-label="Glide camera to previous showroom bay"
                data-testid="showroom-prev-bay"
              >
                ← Prev
              </button>
              <button
                type="button"
                className={`re-btn ${focusMode ? "re-btn--ghost" : "re-btn--brass"}`}
                style={{ minHeight: "34px", padding: "0.25rem 0.6rem", fontSize: "0.7rem" }}
                onClick={() => {
                  atelierAudio.playDetent();
                  setFocusMode((f) => !f);
                }}
                data-testid="showroom-overview-btn"
              >
                {focusMode ? "Room Overview" : "Focused"}
              </button>
              <button
                type="button"
                className="re-btn re-btn--ghost"
                style={{ minHeight: "34px", padding: "0.25rem 0.6rem", fontSize: "0.7rem" }}
                onClick={() => stepBayCamera(1)}
                aria-label="Glide camera to next showroom bay"
                data-testid="showroom-next-bay"
              >
                Next →
              </button>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
          {FLAGSHIPS.map((bike) => (
            <button
              key={bike.slug}
              type="button"
              className={`re-btn ${activeSlug === bike.slug ? "re-btn--brass" : "re-btn--ghost"}`}
              style={{ minHeight: "38px", padding: "0.4rem 0.75rem", fontSize: "0.76rem" }}
              onClick={(e) => openBayInspector(bike.slug, e.currentTarget)}
              data-testid={`showroom-select-${bike.slug}`}
            >
              {bike.name}
            </button>
          ))}
        </div>
      </div>

      {inspectorOpen && (
        <div
          className="re-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
          data-testid="showroom-inspector"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setInspectorOpen(false);
              returnFocusRef.current?.focus();
            }
          }}
        >
          <div className="re-modal-panel" style={{ width: "min(1120px, 100%)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <span className="eyebrow-label">{selectedBike.officialSeriesLabel} · {selectedBike.generation}</span>
                <h3 id="inspector-title" className="display-heading" style={{ fontSize: "clamp(1.65rem, 3vw, 2.25rem)", marginTop: "0.25rem" }}>
                  {selectedBike.name} — {activeVariant.name}
                </h3>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                  type="button"
                  className="re-btn re-btn--ghost"
                  style={{ minHeight: "40px", padding: "0.35rem 0.7rem", fontSize: "0.72rem" }}
                  onClick={() => setLightboxOpen(true)}
                  data-testid="inspector-lightbox-btn"
                >
                  Fullscreen ⤢
                </button>
                <button
                  ref={closeInspectorRef}
                  type="button"
                  className="re-burger"
                  style={{ display: "inline-flex" }}
                  aria-label="Close showroom inspector"
                  onClick={() => {
                    setInspectorOpen(false);
                    returnFocusRef.current?.focus();
                  }}
                  data-testid="inspector-close-btn"
                >
                  ✕
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "1.6rem", alignItems: "start" }}>
              <div>
                <div
                  className="cat-media"
                  style={{
                    borderRadius: "4px",
                    border: "1px solid var(--border-dark-hairline)",
                    background:
                      lightingMode === "atelier"
                        ? "radial-gradient(circle at 50% 55%, rgba(185, 150, 88, 0.28), #0b0b0a 78%)"
                        : lightingMode === "dusk"
                          ? "radial-gradient(circle at 50% 30%, rgba(128, 146, 174, 0.2), #090908 78%)"
                          : "radial-gradient(circle at 50% 55%, rgba(249, 247, 242, 0.14), #0b0b0a 78%)",
                    cursor: webglFailed ? "default" : "grab",
                  }}
                  onPointerDown={(e) => {
                    draggingRef.current = true;
                    lastClientXRef.current = e.clientX;
                  }}
                  onPointerMove={(e) => {
                    if (!draggingRef.current) return;
                    const dx = e.clientX - lastClientXRef.current;
                    lastClientXRef.current = e.clientX;
                    engineRef.current?.applyInspectorTilt(dx);
                  }}
                  onPointerUp={() => {
                    draggingRef.current = false;
                  }}
                >
                  <img
                    src={currentMedia.src}
                    alt={currentMedia.alt}
                    style={{
                      objectFit: currentMedia.isCutout ? "contain" : "cover",
                      padding: currentMedia.isCutout ? "0.6rem" : "0",
                    }}
                  />
                </div>

                {/* Genuine Multi-View Gallery Strip inside Inspector */}
                <div
                  role="tablist"
                  aria-label="Inspect Motorcycle Views"
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.65rem" }}
                >
                  {inspectorViews.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      role="tab"
                      aria-selected={mediaSlot === v.id}
                      className={`re-btn ${mediaSlot === v.id ? "re-btn--brass" : "re-btn--ghost"}`}
                      style={{ minHeight: "34px", padding: "0.25rem 0.6rem", fontSize: "0.7rem" }}
                      onClick={() => {
                        atelierAudio.playDetent();
                        setMediaSlot(v.id);
                      }}
                      data-testid={`inspector-view-${v.id}`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>

                {/* Lighting Presets & Genuine OEM Colourways */}
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginTop: "0.9rem" }}>
                  <div role="group" aria-label="Studio Lighting Mode" style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    <button
                      type="button"
                      className={`re-btn ${lightingMode === "softbox" ? "re-btn--brass" : "re-btn--ghost"}`}
                      style={{ minHeight: "34px", padding: "0.3rem 0.65rem", fontSize: "0.7rem" }}
                      onClick={() => setLightingMode("softbox")}
                      data-testid="lighting-softbox-btn"
                    >
                      Museum Softbox
                    </button>
                    <button
                      type="button"
                      className={`re-btn ${lightingMode === "atelier" ? "re-btn--brass" : "re-btn--ghost"}`}
                      style={{ minHeight: "34px", padding: "0.3rem 0.65rem", fontSize: "0.7rem" }}
                      onClick={() => setLightingMode("atelier")}
                      data-testid="lighting-atelier-btn"
                    >
                      Brass Atelier
                    </button>
                    <button
                      type="button"
                      className={`re-btn ${lightingMode === "dusk" ? "re-btn--brass" : "re-btn--ghost"}`}
                      style={{ minHeight: "34px", padding: "0.3rem 0.65rem", fontSize: "0.7rem" }}
                      onClick={() => setLightingMode("dusk")}
                      data-testid="lighting-dusk-btn"
                    >
                      Dusk Rim
                    </button>
                  </div>
                  <span className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.88rem", color: "var(--accent-brass-bright)" }}>
                    {formatINR(activeVariant.exShowroomINR ?? selectedBike.exShowroomMinINR)}*
                  </span>
                </div>

                <div style={{ marginTop: "0.9rem" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase", marginBottom: "0.4rem" }}>
                    Published India Colourways ({selectedBike.variants.length})
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {selectedBike.variants.map((variant, idx) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => handleVariantPick(selectedBike, idx)}
                        className={`re-btn ${idx === activeVariantIdx ? "re-btn--brass" : "re-btn--ghost"}`}
                        style={{ minHeight: "36px", padding: "0.35rem 0.65rem", fontSize: "0.74rem" }}
                        data-testid={`inspector-variant-${variant.id}`}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: "10px",
                            height: "10px",
                            borderRadius: "50%",
                            backgroundColor: variant.swatchHex,
                            border: "1px solid rgba(255,255,255,0.45)",
                          }}
                        />
                        {variant.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p style={{ marginTop: 0, color: "var(--aged-bone)" }}>{selectedBike.shortDescription}</p>

                <dl
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "0.6rem",
                    margin: "0.95rem 0",
                  }}
                >
                  {[
                    ["Displacement", selectedBike.specs.displacement],
                    ["Max Power", selectedBike.specs.maxPower],
                    ["Max Torque", selectedBike.specs.maxTorque],
                    ["Kerb Weight", selectedBike.specs.kerbWeight],
                    ["Seat Height", formatSpec(selectedBike.specs.seatHeight)],
                    ["Chassis / Frame", selectedBike.specs.frameType],
                  ].map(([lbl, val]) => (
                    <div
                      key={lbl}
                      style={{
                        background: "var(--foundry-ink)",
                        border: "1px solid var(--border-dark-hairline)",
                        padding: "0.6rem",
                        borderRadius: "3px",
                      }}
                    >
                      <dt style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-on-dark-muted)", textTransform: "uppercase" }}>
                        {lbl}
                      </dt>
                      <dd className="tabular" style={{ margin: "0.2rem 0 0", fontSize: "0.84rem", fontWeight: 700, color: "var(--gallery-white)" }}>
                        {val}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div style={{ fontSize: "0.78rem", color: "var(--text-on-dark-muted)", marginBottom: "0.95rem" }}>
                  <strong>Electronics &amp; Instrumentation:</strong>{" "}
                  {selectedBike.specs.instrumentation ?? "Not published"}
                </div>

                <div style={{ display: "grid", gap: "0.6rem" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                    <button
                      type="button"
                      className="re-btn re-btn--brass"
                      onClick={() => showroomActions.addToGarage(selectedBike.slug, activeVariant.name)}
                      data-testid="inspector-save-garage-btn"
                    >
                      {isSavedInGarage ? "Saved in Garage ✓" : "Save to Garage"}
                    </button>

                    <button
                      type="button"
                      className="re-btn re-btn--ghost"
                      onClick={() => showroomActions.toggleCompareSlug(selectedBike.slug)}
                    >
                      {isInCompare ? "Selected to Compare ✓" : "Add to Compare"}
                    </button>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                    <button
                      type="button"
                      className="re-btn re-btn--crimson"
                      onClick={() => {
                        setInspectorOpen(false);
                        showroomActions.openEnquiryModal({
                          modelSlug: selectedBike.slug,
                          enquiryType: "test_ride",
                        });
                      }}
                    >
                      Book Test Ride Enquiry
                    </button>

                    <Link
                      href={`/models/${selectedBike.slug}`}
                      className="re-btn re-btn--ghost"
                      onClick={() => setInspectorOpen(false)}
                    >
                      Full Specs &amp; Photo Dossier →
                    </Link>
                  </div>

                  <div style={{ paddingTop: "0.45rem", fontSize: "0.78rem" }}>
                    <a
                      href={selectedBike.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}
                    >
                      Official Royal Enfield {selectedBike.name} Page ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <LightboxModal
        open={lightboxOpen}
        src={currentMedia.src}
        alt={currentMedia.alt}
        caption={`${selectedBike.name} — ${currentMedia.label}`}
        credit="Royal Enfield India Official Product Media"
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
