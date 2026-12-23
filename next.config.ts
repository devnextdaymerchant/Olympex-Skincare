import type { NextConfig } from "next";
import { siteConfig } from "./src/config/site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // /pay has its own root layout (no header/footer), so there's no single layout left to
  // compose the whole-app 404 from. See src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    // Sharp product photography: WebP at 90. At the defaults, label text on the packs
    // turned soft (AVIF is saved well below the quality asked for).
    formats: ["image/webp"],
    qualities: [90],
  },
  // Kept out of search until launch: flip `indexable` in src/config/site.ts.
  async headers() {
    if (siteConfig.indexable) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, noimageindex" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
