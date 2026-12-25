import type { MetadataRoute } from "next";
import { BIKES } from "@/data/bikes";
import { DISPATCHES } from "@/data/dispatches";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://royalenfield-flagship.vercel.app");
  const staticRoutes = [
    "",
    "/models",
    "/compare",
    "/pricing",
    "/dealers",
    "/ownership",
    "/experiences",
    "/archives",
    "/legal",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-12-18"),
  }));

  const bikeRoutes = BIKES.map((b) => ({
    url: `${base}/models/${b.slug}`,
    lastModified: new Date("2026-12-18"),
  }));

  const dispatchRoutes = DISPATCHES.map((d) => ({
    url: `${base}/archives/${d.slug}`,
    lastModified: new Date("2026-12-18"),
  }));

  return [...staticRoutes, ...bikeRoutes, ...dispatchRoutes];
}
