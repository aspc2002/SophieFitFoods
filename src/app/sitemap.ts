import type { MetadataRoute } from "next";
import { recipes } from "@/content/recipes";
import { absolute } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/four-colours", "/recipes", "/contact", "/privacy", "/cookies", "/legal", "/photo-credits"];
  return [...pages, ...recipes.map((r) => `/recipes/${r.slug}`)].map((p) => ({ url: absolute(p) }));
}
