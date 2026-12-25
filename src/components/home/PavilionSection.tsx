"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getBikeBySlug } from "@/data/bikes";
import { PAVILION_CHAPTERS } from "@/data/pavilion";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { atelierAudio } from "@/lib/atelierAudio";
import { getMotionPreferences, observeSectionSleep, scrollToAnchor } from "@/lib/scrollDirector";
import { PavilionEngine } from "@/three/PavilionEngine";

const ROOM_ACCENTS = ["#b99658", "#7aa2be", "#c2443f", "#d8cfbe"] as const;

export function PavilionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<PavilionEngine | null>(null);
  const swipeXRef = useRef<number | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const latestChapterRef = useRef(activeIdx);
  latestChapterRef.current = activeIdx;

  useEffect(() => {
    const container = viewportRef.current;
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
    let engine: PavilionEngine | null = null;
    let unsub: (() => void) | null = null;
    let io: IntersectionObserver | null = null;

    const mountEngine = () => {
      if (disposed || initialized) return;
      initialized = true;
      rafId = window.requestAnimationFrame(() => {
        if (disposed) return;
        const { reduced } = getMotionPreferences();
        engine = new PavilionEngine({
          container,
          chapters: PAVILION_CHAPTERS,
          reducedMotion: reduced,
          onWebGLFailure: () => setWebglFailed(true),
        });
        if (disposed) {
          engine.dispose();
          engine = null;
          return;
        }
        engineRef.current = engine;
        engine.setChapter(latestChapterRef.current);

        unsub = observeSectionSleep(section, (sleeping) => {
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
      unsub?.();
      engine?.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setChapter(activeIdx);
  }, [activeIdx]);

  const chapter = PAVILION_CHAPTERS[activeIdx] ?? PAVILION_CHAPTERS[0]!;
  const featuredBike = getBikeBySlug(chapter.featuredBikeSlug);
  const accentColor = ROOM_ACCENTS[activeIdx % ROOM_ACCENTS.length] ?? "#b99658";
  const progressPct = ((activeIdx + 1) / PAVILION_CHAPTERS.length) * 100;

  const selectChapter = (idx: number) => {
    const bounded = Math.max(0, Math.min(PAVILION_CHAPTERS.length - 1, idx));
    if (bounded !== activeIdx) {
      atelierAudio.playDetent();
      setActiveIdx(bounded);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectChapter(activeIdx + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectChapter(activeIdx - 1);
    }
  };

  return (
    <section
      id="legacy"
      ref={sectionRef}
      className="pavilion-section"
      data-section-sleep="true"
      aria-labelledby="pavilion-title"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "1rem" }}>
        <div>
          <span className="eyebrow-label" style={{ color: accentColor }}>
            Section 03 · Architectural Heritage Corridor
          </span>
          <KineticHeading as="h2" text="The Heritage Exhibition Pavilion" />
          <h2 id="pavilion-title" className="sr-only">
            The Heritage Exhibition Pavilion
          </h2>
          <p style={{ margin: "0.55rem 0 0", maxWidth: "60ch", color: "var(--text-on-dark-muted)" }}>
            Walk through four atmospheric exhibition rooms—from Redditch 1901 and Madras Motors to Ladakh
            expeditions and 648 cc parallel twins. Swipe, press arrow keys, or select a gallery room below.
          </p>
        </div>

        <button
          type="button"
          className="re-btn re-btn--ghost"
          onClick={() => scrollToAnchor("#families", -12)}
        >
          Skip Pavilion ↓
        </button>
      </div>

      <div
        className="pavilion-viewport"
        style={{ "--pavilion-accent": accentColor } as React.CSSProperties}
        onPointerDown={(e) => {
          swipeXRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeXRef.current === null) return;
          const dx = e.clientX - swipeXRef.current;
          swipeXRef.current = null;
          if (dx < -45) selectChapter(activeIdx + 1);
          if (dx > 45) selectChapter(activeIdx - 1);
        }}
      >
        {!webglFailed && <div ref={viewportRef} className="pavilion-canvas-host" />}

        <div className="pavilion-overlay">
          {webglFailed ? (
            <div style={{ pointerEvents: "auto", background: "var(--cast-slate)", border: "1px solid var(--border-brass-hairline)", padding: "1.25rem", borderRadius: "4px", maxWidth: "740px" }}>
              <img
                src={chapter.image}
                alt={chapter.imageAlt}
                style={{ width: "100%", maxHeight: "260px", objectFit: "cover", borderRadius: "3px", marginBottom: "0.9rem" }}
              />
              <h3 className="display-heading" style={{ fontSize: "1.65rem" }}>{chapter.title}</h3>
              <p style={{ color: "var(--aged-bone)" }}>{chapter.placardText}</p>
            </div>
          ) : (
            <div aria-hidden="true" />
          )}

          <div className="pavilion-hud">
            <article
              className="pavilion-plaque"
              style={{ borderColor: `${accentColor}66` }}
              data-testid="pavilion-plaque"
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <span className="eyebrow-label" style={{ color: accentColor }}>
                  {chapter.chapterNumber} · {chapter.eraLabel}
                </span>
                <span className="re-badge">{chapter.license}</span>
              </div>

              <h3 className="display-heading" style={{ fontSize: "1.68rem", marginTop: "0.45rem", color: "var(--gallery-white)" }}>
                {chapter.title}
              </h3>

              <p className="editorial-serif" style={{ margin: "0.35rem 0 0", fontSize: "0.92rem", color: accentColor }}>
                {chapter.subtitle}
              </p>

              <p style={{ margin: "0.45rem 0 0", fontSize: "0.88rem", color: "var(--aged-bone)" }}>
                {chapter.placardText}
              </p>

              {/* Verified Historical Milestone Strip */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.7rem" }}>
                {chapter.verifiedDates.slice(0, 3).map((d) => (
                  <span
                    key={d}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.66rem",
                      padding: "0.2rem 0.5rem",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border-dark-hairline)",
                      color: "var(--text-on-dark-muted)",
                    }}
                  >
                    {d}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: "0.85rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border-dark-hairline)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.65rem" }}>
                <span style={{ fontSize: "0.74rem", color: "var(--text-on-dark-muted)" }}>
                  Photo: {chapter.imageCredit}
                </span>
                <Link href={`/models/${chapter.featuredBikeSlug}`} className="re-btn re-btn--brass" style={{ minHeight: "36px", fontSize: "0.74rem" }}>
                  {featuredBike ? `Inspect ${featuredBike.name} →` : "Inspect Featured Machine →"}
                </Link>
              </div>
            </article>

            <div style={{ display: "flex", gap: "0.5rem", pointerEvents: "auto" }}>
              <button
                type="button"
                className="re-btn re-btn--ghost"
                disabled={activeIdx === 0}
                onClick={() => selectChapter(activeIdx - 1)}
                aria-label="Previous pavilion room"
                data-testid="pavilion-prev-btn"
              >
                ← Prev Room
              </button>
              <button
                type="button"
                className="re-btn re-btn--brass"
                disabled={activeIdx === PAVILION_CHAPTERS.length - 1}
                onClick={() => selectChapter(activeIdx + 1)}
                aria-label="Next pavilion room"
                data-testid="pavilion-next-btn"
              >
                Next Room →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Walk-Progress Bar & Interactive 4-Room Cards */}
      <div className="pavilion-progress-bar">
        <div
          className="pavilion-progress-fill"
          style={{ width: `${progressPct}%`, background: `linear-gradient(90deg, ${accentColor}, var(--heritage-crimson))` }}
        />
      </div>

      <div className="container pavilion-chapters" role="tablist" aria-label="Heritage Pavilion Rooms">
        {PAVILION_CHAPTERS.map((chap, idx) => (
          <button
            key={chap.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`pavilion-chap-btn ${idx === activeIdx ? "is-active" : ""}`}
            onClick={() => selectChapter(idx)}
            data-testid={`pavilion-tab-${chap.id}`}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: idx === activeIdx ? accentColor : "var(--brushed-brass)" }}>
              {chap.chapterNumber} · {chap.eraLabel}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.05rem", textTransform: "uppercase", marginTop: "0.2rem" }}>
              {chap.title}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
