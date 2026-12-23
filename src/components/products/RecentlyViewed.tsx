"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getProductBySlug, type Product } from "@/data/products";
import { recentStore, recordRecentlyViewed } from "@/lib/cart";

/** Records the current product as viewed. Renders nothing. */
export function RecordView({ slug }: { slug: string }) {
  useEffect(() => {
    recordRecentlyViewed(slug);
  }, [slug]);
  return null;
}

/** Products looked at before this one. Client-only: it reads localStorage. */
export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const slugs = useSyncExternalStore(recentStore.subscribe, recentStore.get, recentStore.getServer);

  const products = slugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="recent-heading" className="border-line border-t">
      <div className="wrap panel-pad">
        <h2 id="recent-heading" className="title mb-8">
          Recently viewed
        </h2>
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
