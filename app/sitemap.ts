import type { MetadataRoute } from "next";
import { servicePillars } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, "");

  const primaryRoutes: MetadataRoute.Sitemap = siteConfig.navLinks.map(
    (item) => ({
      url: `${baseUrl}${item.href === "/" ? "" : item.href}`,
      changeFrequency: "weekly",
      priority: item.href === "/" ? 1 : 0.8,
    }),
  );

  const serviceRoutes: MetadataRoute.Sitemap = servicePillars.map((pillar) => ({
    url: `${baseUrl}/services/${pillar.id}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...primaryRoutes, ...serviceRoutes];
}
