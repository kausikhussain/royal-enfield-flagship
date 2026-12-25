import type { Metadata } from "next";
import Link from "next/link";
import { KineticHeading } from "@/components/ui/KineticHeading";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Experiences — Moto Himalaya, Slide School, Rentals & Garage Café Goa",
  description:
    "Verified Royal Enfield India riding programmes, marquee Himalayan tours, Slide School flat-track training, official rentals, and Garage Café Goa.",
};

const EXPERIENCES = [
  {
    code: "EXPEDITIONS // 01",
    title: "Moto Himalaya & Marquee Tours",
    summary:
      "Royal Enfield's annual high-altitude expeditions out of Leh crossing Ladakh passes, Pangong Tso, Hanle, and Zanskar, alongside curated regional tours across India.",
    image: "/media/heritage/khardung-la-expedition.jpg",
    imageAlt: "High-altitude motorcycle expedition on mountain pass road",
    credit: "D.muniappan (Wikimedia Commons · CC BY 4.0)",
    href: "https://www.royalenfield.com/in/en/rides-calendar/",
    cta: "Check Official Rides Calendar ↗",
  },
  {
    code: "TRACK // 02",
    title: "Royal Enfield Slide School",
    summary:
      "Flat-track dirt oval training using adapted Himalayan flat trackers with 18-inch wheels—teaching throttle steering and controlled rear-wheel slides.",
    image: "/media/bikes/himalayan-450/gallery-2.jpeg",
    imageAlt: "Royal Enfield Himalayan 450 in rugged off-road environment",
    credit: "Royal Enfield India Official Gallery",
    href: "https://www.royalenfield.com/in/en/rides-calendar/",
    cta: "Official Track & Events Portal ↗",
  },
  {
    code: "RENTALS // 03",
    title: "Royal Enfield Rentals & Tours",
    summary:
      "Authorised motorcycle rental partners across Indian touring hubs including Bengaluru and Goa with verified pre-ride inspection standards.",
    image: "/media/bikes/super-meteor-650/gallery-1.png",
    imageAlt: "Royal Enfield Super Meteor 650 touring on open highway",
    credit: "Royal Enfield India Official Gallery",
    href: "https://www.royalenfield.com/in/en/rentals/",
    cta: "Official Rentals Portal ↗",
  },
  {
    code: "DESTINATION // 04",
    title: "Garage Café, Goa",
    summary: `${SITE_CONFIG.garageCafeGoa.address}. Home to vintage Royal Enfield displays, custom moto art, rentals, and service bay (${SITE_CONFIG.garageCafeGoa.hours}).`,
    image: "/media/bikes/goan-classic-350/gallery-1.jpg",
    imageAlt: "Royal Enfield Goan Classic 350 coastal riding scene",
    credit: "Royal Enfield India Official Gallery",
    href: "https://www.royalenfield.com/in/en/locate-us/garagecafe/",
    cta: "Visit Official Garage Café Page ↗",
  },
];

export default function ExperiencesPage() {
  const lead = EXPERIENCES[0]!;
  const secondary = EXPERIENCES.slice(1);

  return (
    <main id="main-content" className="page-shell">
      <div className="container">
        <span className="eyebrow-label">Verified Rider Programmes · Zero Fabricated Schedules</span>
        <KineticHeading as="h1" text="Riding Experiences & Tours" />
        <p style={{ color: "var(--text-on-dark-muted)", maxWidth: "66ch", margin: "0.65rem 0 2rem" }}>
          Authentic Royal Enfield community rides, training academies, and destinations. Live seat
          availability and seasonal departure dates are authoritative exclusively on{" "}
          <a href="https://www.royalenfield.com/in/en/rides-calendar/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-brass-bright)", textDecoration: "underline" }}>
            royalenfield.com/in/en/rides-calendar/
          </a>.
        </p>

        {/* Featured Lead Expedition Spread (12-Column Grid) */}
        <article className="dispatch-lead-spread grid-12" style={{ marginBottom: "1.75rem" }}>
          <div className="col-span-7 dispatch-lead-media">
            <img src={lead.image} alt={lead.imageAlt} />
          </div>
          <div className="col-span-5 dispatch-lead-body">
            <div>
              <span className="eyebrow-label">{lead.code} · MARQUEE EXPEDITION</span>
              <h2 className="display-heading" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginTop: "0.55rem", color: "var(--gallery-white)" }}>
                {lead.title}
              </h2>
              <p style={{ margin: "0.75rem 0 0", color: "var(--aged-bone)" }}>{lead.summary}</p>
            </div>
            <div style={{ display: "grid", gap: "0.85rem", paddingTop: "1rem", borderTop: "1px solid var(--border-dark-hairline)" }}>
              <span style={{ fontSize: "0.76rem", color: "var(--text-on-dark-subtle)" }}>
                Photo: {lead.credit}
              </span>
              <a href={lead.href} target="_blank" rel="noopener noreferrer" className="re-btn re-btn--brass">
                {lead.cta}
              </a>
            </div>
          </div>
        </article>

        {/* 3-Up Curated Programme Cards */}
        <div className="experiences-secondary-grid">
          {secondary.map((exp) => (
            <article key={exp.code} className="cat-card">
              <div className="cat-media" style={{ paddingBottom: "58%" }}>
                <img src={exp.image} alt={exp.imageAlt} style={{ objectFit: "cover", padding: 0 }} />
              </div>
              <div className="cat-card__body">
                <span className="eyebrow-label">{exp.code}</span>
                <h2 className="display-heading" style={{ fontSize: "1.45rem" }}>{exp.title}</h2>
                <p style={{ margin: 0, color: "var(--text-on-dark-muted)", flex: 1 }}>{exp.summary}</p>
                <div style={{ fontSize: "0.75rem", color: "var(--text-on-dark-subtle)" }}>
                  Photo: {exp.credit}
                </div>
                <a href={exp.href} target="_blank" rel="noopener noreferrer" className="re-btn re-btn--brass">
                  {exp.cta}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2rem", display: "flex", gap: "0.75rem" }}>
          <Link href="/archives" className="re-btn re-btn--ghost">
            Read Historical Dispatches →
          </Link>
        </div>
      </div>
    </main>
  );
}
