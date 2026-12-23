import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopBrowser } from "@/components/products/ShopBrowser";
import { ShopView } from "@/components/products/ShopView";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { getAllProducts } from "@/data/products";
import { jsonLdString } from "@/lib/utils";
import { baseOpenGraph } from "@/lib/share";

const description =
  "Shop Olympex Skincare: a gel cleanser, hydrating and treatment serums, a barrier moisturizer, SPF 50 and an overnight mask.";

export const metadata: Metadata = {
  title: "Shop Skincare",
  description,
  alternates: { canonical: "/shop" },
  openGraph: {
    ...baseOpenGraph,
    title: `Shop Skincare | ${siteConfig.shortName}`,
    description,
    url: "/shop",
  },
};

export default function ShopPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} products`,
    itemListElement: getAllProducts().map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteConfig.url}/products/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(itemListJsonLd) }} />

      <PageHeader
        crumb="Shop"
        title="Shop skincare"
        intro="Six formulas, each with one clear job. Filter by category or search by ingredient."
      />

      {/* The default view is rendered on the server as the fallback, so the
          full product list is in the initial HTML before the URL is read. */}
      <Suspense fallback={<ShopView category="all" sort="featured" query="" />}>
        <ShopBrowser />
      </Suspense>
    </>
  );
}
