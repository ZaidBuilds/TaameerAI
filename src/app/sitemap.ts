export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { articles } from "@/config/articles";
import { cases } from "@/config/cases";
import { liveIndustries } from "@/config/industries";
import { products } from "@/config/products";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.url.replace(/\/$/, "");

  const core: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/leak-check`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/articles`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/whatsapp`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  const servicePages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/services/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p.id === "voice" ? 0.95 : 0.85,
  }));

  const casePages: MetadataRoute.Sitemap = cases.map((c) => ({
    url: `${base}/work/${c.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/articles/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const industryPages: MetadataRoute.Sitemap = [
    { url: `${base}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    ...liveIndustries.map((i) => ({
      url: `${base}/industries/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: i.slug === "clinics" ? 0.95 : 0.85,
    })),
  ];

  return [...core, ...servicePages, ...industryPages, ...casePages, ...articlePages];
}
