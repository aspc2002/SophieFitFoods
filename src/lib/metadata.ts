import type { Metadata } from "next";
import { site } from "@/content/site";
import { asset } from "./paths";

const base = `${site.url}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`;

/** Full public address for a page or file. */
export const absolute = (path: string) => {
  const slash = process.env.NEXT_PUBLIC_STATIC_EXPORT && !/\.\w+$/.test(path) && !path.endsWith("/") ? "/" : "";
  return `${base}${path === "/" ? "/" : path}${slash}`;
};

export function pageMeta({ title, description, path, image = "/og.jpg", type = "website" }: {
  title: string; description: string; path: string; image?: string; type?: "website" | "article";
}): Metadata {
  const url = absolute(path);
  const images = [{ url: `${site.url}${asset(image)}`, alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type, siteName: site.name, locale: "en_GB", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
