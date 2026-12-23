import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProducts } from "@/data/products";

const pages = [
  "/",
  "/shop",
  "/pages/about",
  "/pages/ingredients",
  "/pages/faq",
  "/pages/contact",
  "/pages/shipping-returns",
  "/pages/privacy-policy",
  "/pages/terms",
];

/** Empty until the site is indexable (see `indexable` in src/config/site.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.indexable) return [];

  return [...pages, ...getAllProducts().map((p) => `/products/${p.slug}`)].map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));
}
