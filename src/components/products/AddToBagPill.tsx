"use client";

import { useCart } from "@/components/cart/CartProvider";
import { cn, formatPrice } from "@/lib/utils";

interface AddToBagPillProps {
  slug: string;
  name: string;
  price: number;
  quantity?: number;
  tone?: "dark" | "light";
  className?: string;
}

/** "Add to bag | $24": the one buying button used across the site. */
export function AddToBagPill({ slug, name, price, quantity = 1, tone = "dark", className }: AddToBagPillProps) {
  const { add } = useCart();
  const total = formatPrice(price * quantity);

  return (
    <button
      type="button"
      onClick={() => add(slug, quantity)}
      aria-label={`Add ${name} to bag, ${total}`}
      className={cn("btn whitespace-nowrap", tone === "dark" ? "btn-primary" : "btn-light", className)}
    >
      <span>Add to bag</span>
      <span aria-hidden className="h-3.5 w-px bg-current opacity-35" />
      <span className="tabular-nums">{total}</span>
    </button>
  );
}
