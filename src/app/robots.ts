import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Crawling is allowed even before launch on purpose: a crawler has to be able to
 * fetch a page to read its noindex. The sitemap is announced once the site is
 * indexable.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: siteConfig.indexable ? `${siteConfig.url}/sitemap.xml` : undefined,
  };
}
