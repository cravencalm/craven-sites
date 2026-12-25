import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_CONFIG.url}/logo-full.png`,
        `${SITE_CONFIG.url}/logo-banner.jpg`,
      ],
    },
  ];
}
