"use client";

import { useCart } from "@/components/cart/CartProvider";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getFeaturedProducts } from "@/data/products";

export function CartView() {
  const { lines, count, clear } = useCart();
  const empty = lines.length === 0;

  return (
    <>
      <PageHeader
        crumb="Bag"
        title="Your bag"
        intro={empty ? undefined : `${count} ${count === 1 ? "item" : "items"}`}
      />
      <div className="wrap pt-8 pb-16 sm:pt-12 sm:pb-24">
        {empty ? (
          <section aria-labelledby="empty-heading" className="pt-4">
            <h2 id="empty-heading" className="title">
              Nothing here yet
            </h2>
            <p className="lede mt-4">Your bag is empty. Begin with the essentials below, or browse the full range.</p>
            <ButtonLink href="/shop" className="mt-7">
              Shop skincare
            </ButtonLink>
            <ProductGrid products={getFeaturedProducts(4)} priorityCount={4} className="mt-12" />
          </section>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-8">
            <section aria-label="Items in your bag">
              <ul className="space-y-3">
                {lines.map((line) => (
                  <CartItem key={line.product.slug} line={line} variant="page" />
                ))}
              </ul>
              <div className="flex justify-end pt-3">
                <button
                  type="button"
                  onClick={clear}
                  className="text-muted hover:text-ink py-2 text-sm font-semibold underline-offset-4 hover:underline"
                >
                  Clear bag
                </button>
              </div>
            </section>

            <div className="lg:sticky lg:top-24 lg:self-start">
              <CartSummary />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
