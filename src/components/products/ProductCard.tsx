"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import type { Product } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  /** `sizes` hint for next/image, matched to the grid the card lives in. */
  sizes?: string;
  /** Above-the-fold image: loads eagerly instead of lazily. */
  eager?: boolean;
  className?: string;
}

/** The photo on its tile, then the name, the price and a full-width way to add it. */
export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 23vw, 47vw",
  eager,
  className,
}: ProductCardProps) {
  const { add } = useCart();
  const badge = product.badges?.[0];

  return (
    <article className={cn("group @container relative flex h-full flex-col", className)}>
      <div className="bg-steel-soft rounded-card relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          quality={90}
          loading={eager ? "eager" : undefined}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Small tiles have no clear corner, so the tag would cover the pack. */}
        {badge && (
          <span className="bg-onyx pointer-events-none absolute top-2 right-2 rounded-full px-3 py-1 text-xs font-semibold text-white @max-[18rem]:hidden">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[0.95rem] leading-snug sm:text-lg">
            {/* The stretched link makes the whole card clickable; the add button sits above it. */}
            <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
              {product.name}
            </Link>
          </h3>
          <p className="font-semibold tabular-nums sm:text-lg @max-[14rem]:hidden">{formatPrice(product.price)}</p>
        </div>
        <p className="text-muted mt-1 text-sm">
          {product.category}, {product.size}
        </p>
        <p className="mt-2 font-semibold tabular-nums @min-[14rem]:hidden">{formatPrice(product.price)}</p>
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => add(product.slug, 1)}
            aria-label={`Add ${product.name} to bag, ${formatPrice(product.price)}`}
            className="btn btn-primary btn-sm relative z-10 w-full"
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}
