"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import type { DetailedCartLine } from "@/lib/cart";
import { cn, formatPrice } from "@/lib/utils";

interface CartItemProps {
  line: DetailedCartLine;
  /** `drawer` is compact; `page` is the roomy layout used on /cart. */
  variant?: "drawer" | "page";
  onNavigate?: () => void;
}

export function CartItem({ line, variant = "drawer", onNavigate }: CartItemProps) {
  const { setQuantity, remove } = useCart();
  const { product, quantity, lineTotal } = line;
  const roomy = variant === "page";

  return (
    <li className={cn("rounded-card border-line flex gap-4 border bg-white p-3", roomy && "sm:gap-6 sm:p-4")}>
      <Link
        href={`/products/${product.slug}`}
        onClick={onNavigate}
        className={cn(
          "bg-steel relative block shrink-0 self-start overflow-hidden rounded-2xl",
          roomy ? "w-24 sm:w-36" : "w-20",
        )}
        tabIndex={-1}
        aria-hidden
      >
        <span className="relative block aspect-[4/5]">
          <Image
            src={product.image.src}
            alt=""
            fill
            loading={roomy ? "eager" : undefined}
            sizes={roomy ? "(min-width: 640px) 144px, 96px" : "80px"}
            className="object-cover"
          />
        </span>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col py-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className={cn("text-[0.95rem] leading-snug", roomy && "sm:text-lg")}>
              <Link
                href={`/products/${product.slug}`}
                onClick={onNavigate}
                className="underline-offset-4 hover:underline"
              >
                {product.name}
              </Link>
            </h3>
            <p className="text-muted mt-1 text-sm">
              {product.size} · {formatPrice(product.price)}
            </p>
          </div>
          <p className="shrink-0 font-semibold tabular-nums">{formatPrice(lineTotal)}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantitySelector
            value={quantity}
            onChange={(next) => setQuantity(product.slug, next)}
            label={product.name}
            size="sm"
          />
          <button
            type="button"
            onClick={() => remove(product.slug)}
            className="text-muted hover:bg-mist hover:text-ink grid size-10 place-items-center rounded-full transition-colors"
            aria-label={`Remove ${product.name} from bag`}
          >
            <Trash2 aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
