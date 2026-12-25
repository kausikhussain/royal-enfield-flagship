"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { ROUTE_LINKS } from "@/data/siteConfig";
import { atelierAudio } from "@/lib/atelierAudio";
import { formatINR } from "@/lib/format";
import { scrollToAnchor } from "@/lib/scrollDirector";

gsap.registerPlugin(ScrollTrigger);

const ARRIVAL_STATEMENTS = [
  {
    code: "CHAPTER 01 · OUTSIDE THE ATELIER",
    title: "Built to Go Beyond",
    copy: "Dark stone architecture and warm illuminated glazing frame Royal Enfield India's verified exhibition hall before the doors part.",
  },
  {
    code: "CHAPTER 02 · THE THRESHOLD OPENS",
    title: "Scrolling Is Walking In",
    copy: "Cast-iron and bronze-mullioned doors slide apart onto a five-bay exhibition staged under soft studio lighting.",
  },
  {
    code: "CHAPTER 03 · MECHANICAL INTEGRITY",
    title: "Made Like a Gun",
    copy: "Long-stroke 349 cc singles, liquid DOHC Sherpa 452 powertrains, and 270-degree 648 cc twins engineered without digital clutter.",
  },
  {
    code: "CHAPTER 04 · STEP INSIDE",
    title: "The Road Has No Final Chapter",
    copy: "Enter the Flagship Showroom, walk the four-room Heritage Pavilion, and compare all 17 verified India motorcycles.",
  },
];

const HERO_CENTERPIECES = [
  {
    slug: "classic-350",
    name: "Classic 350",
    engineBadge: "349 CC J-SERIES",
    finishLabel: "MADRAS RED",
    priceINR: 188934,
    image: "/media/bikes/classic-350/variant-madras-red.png",
    alt: "Royal Enfield Classic 350 in Madras Red staged inside the illuminated entrance hall",
  },
  {
    slug: "himalayan-450",
    name: "Himalayan 450",
    engineBadge: "452 CC SHERPA DOHC",
    finishLabel: "KAMET WHITE",
    priceINR: 308029,
    image: "/media/bikes/himalayan-450/variant-kamet-white.webp",
    alt: "Royal Enfield Himalayan 450 Rally Tourer staged inside the illuminated entrance hall",
  },
  {
    slug: "interceptor-650",
    name: "Interceptor 650",
    engineBadge: "648 CC PARALLEL TWIN",
    finishLabel: "CANYON RED",
    priceINR: 337909,
    image: "/media/bikes/interceptor-650/variant-canyon-red.png",
    alt: "Royal Enfield Interceptor 650 in Canyon Red staged inside the illuminated entrance hall",
  },
] as const;

export function ArrivalSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const exteriorRef = useRef<HTMLDivElement | null>(null);
  const interiorRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          const nextIdx = p < 0.2 ? 0 : p < 0.48 ? 1 : p < 0.76 ? 2 : 3;
          setChapterIdx(nextIdx);

          if (exteriorRef.current) {
            const scale = 1 + p * 0.22;
            const extOpacity = Math.max(0, 1 - Math.max(0, (p - 0.14) / 0.46));
            exteriorRef.current.style.transform = `scale(${scale.toFixed(3)})`;
            exteriorRef.current.style.opacity = extOpacity.toFixed(3);
          }

          if (interiorRef.current) {
            const intOpacity = Math.min(1, Math.max(0.22, (p - 0.08) / 0.45));
            const intScale = 1.07 - p * 0.07;
            interiorRef.current.style.opacity = intOpacity.toFixed(3);
            interiorRef.current.style.transform = `scale(${intScale.toFixed(3)})`;
          }

          const doorOpen = Math.min(1, Math.max(0, (p - 0.04) / 0.44));
          if (leftDoorRef.current) {
            leftDoorRef.current.style.transform = `translateX(${(-doorOpen * 108).toFixed(1)}%)`;
          }
          if (rightDoorRef.current) {
            rightDoorRef.current.style.transform = `translateX(${(doorOpen * 108).toFixed(1)}%)`;
          }

          if (showcaseRef.current) {
            const lift = -p * 14;
            const scale = 1 + p * 0.04;
            showcaseRef.current.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const current = ARRIVAL_STATEMENTS[chapterIdx] ?? ARRIVAL_STATEMENTS[0]!;
  const featured = HERO_CENTERPIECES[heroIdx] ?? HERO_CENTERPIECES[0]!;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="arrival-section"
      aria-label="The Royal Enfield Atelier Architectural Arrival"
    >
      <div className="arrival-sticky">
        {/* Layered Architectural Concept Facade + Interior Atrium */}
        <div className="arrival-media-stack">
          <div ref={interiorRef} className="arrival-layer" style={{ opacity: 0.24 }}>
            <img
              src="/media/architecture/hero-interior.jpg"
              alt="Architectural Concept Render of the Royal Enfield interior exhibition pavilion with empty brushed-brass plinths and overhead museum softboxes"
              width={1920}
              height={1080}
            />
          </div>
          <div ref={exteriorRef} className="arrival-layer">
            <img
              src="/media/architecture/hero-exterior.jpg"
              alt="Architectural Concept Render of the Royal Enfield heritage-industrial brick and cast-iron pavilion facade at twilight"
              width={1920}
              height={1080}
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Architectural Glazing & Mullioned Bronze-Steel Entrance Doors */}
        <div className="arrival-door-seam" aria-hidden="true">
          <div ref={leftDoorRef} className="arrival-door-leaf arrival-door-leaf--left">
            <span className="arrival-door-mullion" />
          </div>
          <div ref={rightDoorRef} className="arrival-door-leaf arrival-door-leaf--right">
            <span className="arrival-door-mullion" />
          </div>
        </div>

        <div className="arrival-vignette" aria-hidden="true" />

        <div className="arrival-content">
          {/* Left Column: Composed Typography & Primary Calls to Action */}
          <div className="arrival-copy-col">
            <div className="arrival-concept-note">
              <span className="re-badge re-badge--concept">Architectural Concept Render</span>
              <span className="re-badge re-badge--brass">Chennai Baseline · Est. 1901</span>
            </div>

            <span className="eyebrow-label" style={{ marginTop: "0.7rem" }}>
              The Royal Enfield Atelier · Scrolling Is Walking In
            </span>

            <KineticHeading
              as="h1"
              text="The Art of Pure Motorcycling."
              className="arrival-headline"
            />

            <p className="arrival-lead">
              Approach a cast-iron and Madras-brick pavilion before stepping inside an interactive
              five-bay exhibition showcasing 17 verified Royal Enfield India motorcycles, official
              photography, and transparent specifications.
            </p>

            <div className="arrival-ctas">
              <button
                type="button"
                className="re-btn re-btn--crimson"
                onClick={() => {
                  atelierAudio.playDetent();
                  scrollToAnchor("#motorcycles", -12);
                }}
              >
                Enter the Showroom ↓
              </button>
              <Link href={ROUTE_LINKS.models} className="re-btn re-btn--ghost">
                All 17 India Motorcycles
              </Link>
            </div>

            {/* Verified Lineup Telemetry Strip */}
            <div className="arrival-kpis" style={{ marginTop: "1.25rem", maxWidth: "540px" }}>
              <div className="arrival-kpi">
                <div className="arrival-kpi__val tabular">17</div>
                <div className="arrival-kpi__lbl">India Models</div>
              </div>
              <div className="arrival-kpi">
                <div className="arrival-kpi__val tabular">349–743</div>
                <div className="arrival-kpi__lbl">CC Lineup</div>
              </div>
              <div className="arrival-kpi">
                <div className="arrival-kpi__val tabular">4,031</div>
                <div className="arrival-kpi__lbl">Authorised Points</div>
              </div>
            </div>
          </div>

          {/* Right Column: Illuminated Portal Centerpiece Motorcycle + Walk-In Chapter Placard */}
          <div className="arrival-stage-col">
            <div ref={showcaseRef} className="arrival-portal-stage" data-testid="arrival-portal-stage">
              <div className="arrival-portal-glow" aria-hidden="true" />
              <div className="arrival-portal-frame">
                <div className="arrival-portal-header">
                  <span className="arrival-portal-series">
                    <span>ATRIUM CENTERPIECE</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.engineBadge}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.finishLabel}</span>
                  </span>
                  <span className="tabular arrival-portal-price">
                    {formatINR(featured.priceINR)}*
                  </span>
                </div>

                <div className="arrival-portal-media">
                  <img
                    src={featured.image}
                    alt={featured.alt}
                    width={960}
                    height={540}
                    fetchPriority="high"
                  />
                  <div className="arrival-portal-plinth-line" aria-hidden="true" />
                </div>

                <div className="arrival-portal-controls">
                  <div className="arrival-portal-tabs" role="tablist" aria-label="Switch Atrium Centerpiece Motorcycle">
                    {HERO_CENTERPIECES.map((bike, idx) => (
                      <button
                        key={bike.slug}
                        type="button"
                        role="tab"
                        aria-selected={idx === heroIdx}
                        onClick={() => {
                          atelierAudio.playDetent();
                          setHeroIdx(idx);
                        }}
                        className={`arrival-pill-btn ${idx === heroIdx ? "is-active" : ""}`}
                        data-testid={`hero-bike-switch-${bike.slug}`}
                      >
                        {bike.name}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={`/models/${featured.slug}`}
                    className="arrival-dossier-link"
                  >
                    Dossier →
                  </Link>
                </div>
              </div>
            </div>

            <div className="arrival-chapter-card" data-testid="arrival-chapter-card">
              <span className="eyebrow-label">{current.code}</span>
              <h2
                className="display-heading"
                style={{ fontSize: "1.35rem", marginTop: "0.35rem", color: "var(--gallery-white)" }}
              >
                {current.title}
              </h2>
              <p style={{ margin: "0.4rem 0 0", fontSize: "0.88rem", color: "var(--aged-bone)" }}>
                {current.copy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
