import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DISPATCHES, getDispatchBySlug } from "@/data/dispatches";

export function generateStaticParams() {
  return DISPATCHES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getDispatchBySlug(slug);
  if (!article) return { title: "Dispatch Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function DispatchArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getDispatchBySlug(slug);
  if (!article) notFound();

  const related = DISPATCHES.filter((d) => d.slug !== article.slug).slice(0, 3);

  return (
    <main id="main-content" className="page-shell">
      <article className="container" style={{ maxWidth: "960px" }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: "1.25rem", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-on-dark-muted)" }}>
          <Link href="/">Home</Link> / <Link href="/archives">Dispatches</Link> /{" "}
          <span style={{ color: "var(--accent-brass-bright)" }}>{article.title}</span>
        </nav>

        <span className="eyebrow-label">
          {article.category} · {article.dateLabel} · {article.readTime}
        </span>
        <h1 className="display-heading" style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.6rem)", marginTop: "0.45rem" }}>
          {article.title}
        </h1>
        <p className="editorial-serif" style={{ fontSize: "1.2rem", color: "var(--aged-bone)", marginTop: "0.55rem" }}>
          {article.subtitle}
        </p>

        <figure style={{ margin: "1.5rem 0", background: "var(--cast-slate)", border: "1px solid var(--border-dark-hairline)", borderRadius: "4px", overflow: "hidden" }}>
          <img
            src={article.image}
            alt={article.imageAlt}
            style={{ width: "100%", maxHeight: "520px", objectFit: "cover" }}
          />
          <figcaption style={{ padding: "0.75rem 1rem", fontSize: "0.8rem", color: "var(--text-on-dark-muted)" }}>
            Location: {article.location} · Photo Credit: {article.photoCredit} ({article.photoLicense})
          </figcaption>
        </figure>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem", marginBottom: "2rem" }}>
          {article.keyFacts.map((kf) => (
            <div key={kf.label} style={{ background: "var(--cast-slate)", border: "1px solid var(--border-brass-hairline)", padding: "0.75rem", borderRadius: "3px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--brushed-brass)", textTransform: "uppercase" }}>
                {kf.label}
              </div>
              <div style={{ fontWeight: 700, marginTop: "0.2rem" }}>{kf.value}</div>
            </div>
          ))}
        </div>

        <div className="editorial-serif" style={{ fontSize: "1.12rem", lineHeight: 1.78, color: "var(--aged-bone)", display: "grid", gap: "1.15rem" }}>
          {article.bodyParagraphs.map((para, i) => (
            <p key={i} style={{ margin: 0 }}>{para}</p>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem", padding: "1.25rem", background: "var(--cast-slate)", border: "1px solid var(--border-dark-hairline)", borderRadius: "4px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--brushed-brass)" }}>
              SOURCE ATTRIBUTION
            </div>
            <div style={{ fontSize: "0.9rem", color: "var(--text-on-dark-muted)" }}>
              {article.sourceAttribution} —{" "}
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}>
                Official Reference ↗
              </a>
            </div>
          </div>
          <Link href="/archives" className="re-btn re-btn--ghost">
            ← All Dispatches
          </Link>
        </div>

        {/* Related Dispatches */}
        <section style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--border-dark-hairline)" }} aria-labelledby="related-heading">
          <h2 id="related-heading" className="display-heading" style={{ fontSize: "1.55rem", marginBottom: "1rem" }}>
            Continue Reading
          </h2>
          <div className="cat-grid">
            {related.map((rel) => (
              <article key={rel.slug} className="cat-card">
                <Link href={`/archives/${rel.slug}`} className="cat-media">
                  <img src={rel.image} alt={rel.imageAlt} style={{ objectFit: "cover", padding: 0 }} />
                </Link>
                <div className="cat-card__body">
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--brushed-brass)" }}>
                    {rel.category} · {rel.readTime}
                  </span>
                  <h3 className="display-heading" style={{ fontSize: "1.15rem" }}>
                    <Link href={`/archives/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                  <Link href={`/archives/${rel.slug}`} style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.8rem", color: "var(--accent-brass-bright)" }}>
                    Read Story →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
