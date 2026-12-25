"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { DISPATCHES, type DispatchArticle } from "@/data/dispatches";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { LightboxModal } from "@/components/modals/LightboxModal";
import { atelierAudio } from "@/lib/atelierAudio";

export function DispatchesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightbox, setLightbox] = useState<DispatchArticle | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(DISPATCHES.map((d) => d.category)))],
    [],
  );

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? DISPATCHES
        : DISPATCHES.filter((d) => d.category === selectedCategory),
    [selectedCategory],
  );

  const leadArticle = filtered[0] ?? DISPATCHES[0]!;
  const secondaryArticles = filtered.slice(1);

  const stepTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section
      id="dispatches"
      className="dispatches-section"
      aria-labelledby="dispatches-title"
    >
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem" }}>
          <div>
            <span className="eyebrow-label">Section 06 · Verified Motorcycling Journal</span>
            <KineticHeading as="h2" text="Dispatches & Rider Culture" />
            <h2 id="dispatches-title" className="sr-only">
              Dispatches &amp; Rider Culture
            </h2>
            <p style={{ margin: "0.55rem 0 0", maxWidth: "60ch", color: "var(--text-on-dark-muted)" }}>
              Documented Royal Enfield history, Bonneville speed runs, Ladakh expeditions, and Harris
              Performance frame engineering—with full photography credits and archival articles.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="button"
              className="re-btn re-btn--ghost"
              aria-label="Scroll dispatches left"
              onClick={() => stepTrack(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="re-btn re-btn--ghost"
              aria-label="Scroll dispatches right"
              onClick={() => stepTrack(1)}
            >
              →
            </button>
            <Link href="/archives" className="re-btn re-btn--brass">
              All Dispatches →
            </Link>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          role="tablist"
          aria-label="Filter Journal Dispatches by Topic"
          style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "1.35rem" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`re-btn ${selectedCategory === cat ? "re-btn--brass" : "re-btn--ghost"}`}
              style={{ minHeight: "36px", padding: "0.3rem 0.7rem", fontSize: "0.72rem" }}
              onClick={() => {
                atelierAudio.playDetent();
                setSelectedCategory(cat);
              }}
              data-testid={`dispatch-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Lead Feature Dispatch Spread (12-Column Grid) */}
        <article className="dispatch-lead-spread grid-12" data-testid="dispatch-lead-card">
          <div className="col-span-7 dispatch-lead-media">
            <img src={leadArticle.image} alt={leadArticle.imageAlt} />
            <button
              type="button"
              onClick={() => setLightbox(leadArticle)}
              aria-label={`Enlarge lead photograph for ${leadArticle.title}`}
              className="dispatch-zoom-btn"
            >
              Zoom Photograph ⤢
            </button>
          </div>

          <div className="col-span-5 dispatch-lead-body">
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)" }}>
                <span>LEAD FEATURE · {leadArticle.category}</span>
                <span>{leadArticle.readTime}</span>
              </div>
              <h3 className="display-heading" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)", marginTop: "0.55rem", color: "var(--gallery-white)" }}>
                <Link href={`/archives/${leadArticle.slug}`}>{leadArticle.title}</Link>
              </h3>
              <p className="editorial-serif" style={{ fontSize: "1.05rem", color: "var(--aged-bone)", marginTop: "0.5rem" }}>
                {leadArticle.subtitle}
              </p>
              <p style={{ margin: "0.65rem 0 0", fontSize: "0.9rem", color: "var(--text-on-dark-muted)" }}>
                {leadArticle.excerpt}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0.5rem", marginTop: "1rem" }}>
              {leadArticle.keyFacts.slice(0, 2).map((kf) => (
                <div key={kf.label} style={{ background: "var(--foundry-ink)", border: "1px solid var(--border-dark-hairline)", padding: "0.55rem 0.65rem", borderRadius: "2px" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "var(--brushed-brass)", textTransform: "uppercase" }}>{kf.label}</div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--gallery-white)", marginTop: "0.15rem" }}>{kf.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", paddingTop: "0.85rem", borderTop: "1px solid var(--border-dark-hairline)", marginTop: "auto" }}>
              <span style={{ fontSize: "0.74rem", color: "var(--text-on-dark-subtle)" }}>
                {leadArticle.photoCredit} · {leadArticle.photoLicense}
              </span>
              <Link href={`/archives/${leadArticle.slug}`} className="re-btn re-btn--brass" style={{ minHeight: "38px", fontSize: "0.74rem" }}>
                Read Full Feature →
              </Link>
            </div>
          </div>
        </article>

        {/* Secondary Horizontal Dispatches Track */}
        {secondaryArticles.length > 0 && (
          <div ref={trackRef} className="dispatches-track">
            {secondaryArticles.map((article) => (
              <article key={article.slug} className="dispatch-card">
                <div className="dispatch-card__media">
                  <img src={article.image} alt={article.imageAlt} />
                  <button
                    type="button"
                    onClick={() => setLightbox(article)}
                    aria-label={`Enlarge photograph for ${article.title}`}
                    className="dispatch-zoom-btn"
                  >
                    Zoom ⤢
                  </button>
                </div>

                <div className="dispatch-card__body">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--brushed-brass)" }}>
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="display-heading" style={{ fontSize: "1.25rem", color: "var(--gallery-white)" }}>
                    <Link href={`/archives/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-on-dark-muted)", flex: 1 }}>
                    {article.excerpt}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.5rem", borderTop: "1px solid var(--border-dark-hairline)" }}>
                    <span style={{ fontSize: "0.74rem", color: "var(--text-on-dark-subtle)" }}>
                      {article.location}
                    </span>
                    <Link
                      href={`/archives/${article.slug}`}
                      style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.82rem", color: "var(--accent-brass-bright)", textTransform: "uppercase" }}
                    >
                      Read Dispatch →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <LightboxModal
        open={Boolean(lightbox)}
        src={lightbox?.image ?? ""}
        alt={lightbox?.imageAlt ?? ""}
        caption={lightbox?.title}
        credit={lightbox ? `${lightbox.photoCredit} · ${lightbox.photoLicense}` : undefined}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
