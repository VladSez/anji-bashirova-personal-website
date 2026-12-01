import type { MetadataRoute } from "next";
import { PORTFOLIO_ITEMS } from "./consts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/info`, changeFrequency: "yearly", priority: 0.6 },
    ...PORTFOLIO_ITEMS.map((item) => ({
      url: `${SITE_URL}/work/${item.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
