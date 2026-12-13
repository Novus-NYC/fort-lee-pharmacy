import type { MetadataRoute } from "next"
import { siteData } from "@/lib/site-data"

export default function sitemap(): MetadataRoute.Sitemap {
  return siteData.navigation.map((item) => ({
    url: new URL(item.href, siteData.siteUrl).toString(),
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }))
}
