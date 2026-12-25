"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DISPATCHES } from "@/data/dispatches";

export function ArchivesClient() {
  const [category, setCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(DISPATCHES.map((d) => d.category)))],
    [],
  );

  const visible = useMemo(
    () => (category === "All" ? DISPATCHES : DISPATCHES.filter((d) => d.category === category)),
    [category],
  );

  const lead = visible[0] ?? DISPATCHES[0]!;
  const rest = visible.slice(1);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter Archives by Editorial Category"
        style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.75rem" }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`re-btn ${category === cat ? "re-btn--brass" : "re-btn--ghost"}`}
            style={{ minHeight: "38px", padding: "0.35rem 0.75rem", fontSize: "0.75rem" }}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <article className="dispatch-lead-spread grid-12" style={{ marginBottom: "2rem" }}>
        <Link href={`/archives/${lead.slug}`} className="col-span-7 dispatch-lead-media">
          <img src={lead.image} alt={lead.imageAlt} />
        </Link>

        <div className="col-span-5 dispatch-lead-body">
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)" }}>
              <span>{lead.category}</span>
              <span>{lead.readTime}</span>
            </div>
            <h2 className="display-heading" style={{ fontSize: "clamp(1.6rem, 2.7vw, 2.35rem)", marginTop: "0.55rem" }}>
              <Link href={`/archives/${lead.slug}`}>{lead.title}</Link>
            </h2>
            <p className="editorial-serif" style={{ fontSize: "1.05rem", color: "var(--aged-bone)", marginTop: "0.45rem" }}>
              {lead.subtitle}
            </p>
            <p style={{ margin: "0.65rem 0 0", fontSize: "0.9rem", color: "var(--text-on-dark-muted)" }}>
              {lead.excerpt}
            </p>
          </div>
          <div style={{ marginTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-on-dark-subtle)" }}>
              Credit: {lead.photoCredit}
            </span>
            <Link href={`/archives/${lead.slug}`} className="re-btn re-btn--brass" style={{ minHeight: "38px", fontSize: "0.74rem" }}>
              Read Full Dispatch →
            </Link>
          </div>
        </div>
      </article>

      {rest.length > 0 && (
        <div className="cat-grid">
          {rest.map((article) => (
            <article key={article.slug} className="cat-card">
              <Link href={`/archives/${article.slug}`} className="cat-media">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  style={{ objectFit: "cover", padding: 0 }}
                />
              </Link>
              <div className="cat-card__body">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)" }}>
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="display-heading" style={{ fontSize: "1.35rem" }}>
                  <Link href={`/archives/${article.slug}`}>{article.title}</Link>
                </h2>
                <p style={{ margin: 0, color: "var(--text-on-dark-muted)", fontSize: "0.88rem", flex: 1 }}>
                  {article.excerpt}
                </p>
                <div style={{ fontSize: "0.74rem", color: "var(--text-on-dark-subtle)" }}>
                  Credit: {article.photoCredit}
                </div>
                <Link href={`/archives/${article.slug}`} className="re-btn re-btn--brass">
                  Read Full Dispatch →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
