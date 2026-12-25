import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BIKES, getBikeBySlug } from "@/data/bikes";
import { DossierClient } from "@/components/models/DossierClient";

export function generateStaticParams() {
  return BIKES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) return { title: "Motorcycle Not Found" };
  return {
    title: `${bike.name} (${bike.specs.displacement}) — Dossier & India Pricing`,
    description: bike.shortDescription,
  };
}

export default async function BikeDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) notFound();

  const productLdJson = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Royal Enfield ${bike.name}`,
    brand: { "@type": "Brand", name: "Royal Enfield" },
    category: `Motorcycle · ${bike.officialSeriesLabel}`,
    description: bike.shortDescription,
    url: bike.officialUrl,
    ...(bike.exShowroomMinINR
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: bike.exShowroomMinINR,
            highPrice: bike.exShowroomMaxINR ?? bike.exShowroomMinINR,
          },
        }
      : {}),
  };

  return (
    <main id="main-content" className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLdJson) }}
      />
      <div className="container">
        <nav aria-label="Breadcrumb" style={{ marginBottom: "1.25rem", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-on-dark-muted)" }}>
          <Link href="/">Home</Link> / <Link href="/models">Motorcycles</Link> /{" "}
          <span style={{ color: "var(--accent-brass-bright)" }}>{bike.name}</span>
        </nav>
        <DossierClient bike={bike} />
      </div>
    </main>
  );
}
