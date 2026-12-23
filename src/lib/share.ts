import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const shareImage = {
  url: "/images/brand/social-share.jpg",
  width: 1200,
  height: 630,
  alt: "The Olympex Skincare range against a black studio backdrop.",
};

/**
 * Link-preview details every page shares. A page's own `openGraph` replaces the
 * layout's instead of adding to it, so spread this in or the brand is lost.
 */
export const baseOpenGraph = {
  type: "website",
  siteName: siteConfig.name,
  locale: siteConfig.locale,
  images: [shareImage],
} satisfies Metadata["openGraph"];
