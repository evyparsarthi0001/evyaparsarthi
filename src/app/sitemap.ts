import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { cities, cityPath } from "@/lib/content";
import { marketplaces, site } from "@/lib/site";
import { tools } from "@/lib/tools";
import { tracks } from "@/lib/learn";

// Update this date when you make big content changes.
const lastModified = new Date("2026-12-21");

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const top = ["/", "/services", "/business-registration-services", "/city", "/blog", "/offers", "/calculators", "/tools", "/learn", "/about-us", "/contact-us"];

  return [
    ...top.map((p) => ({ url: url(p), lastModified, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...marketplaces.map((m) => ({ url: url(`/marketplaces/${m.slug}`), lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...cities.map((c) => ({ url: url(cityPath(c.slug)), lastModified, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...posts.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...tools.map((t) => ({ url: url(`/tools/${t.slug}`), lastModified, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...tracks.map((t) => ({ url: url(`/learn/${t.slug}`), lastModified, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...["/privacy-policy", "/terms-and-conditions"].map((p) => ({ url: url(p), lastModified, changeFrequency: "yearly" as const, priority: 0.2 })),
  ];
}
