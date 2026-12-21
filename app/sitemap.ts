import type { MetadataRoute } from "next"
import { posts } from "@/lib/content"

const base = "https://www.lucentir.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base },
    { url: `${base}/research` },
    ...posts.map((p) => ({ url: `${base}/research/${p.slug}` })),
    { url: `${base}/privacy` },
  ]
}
