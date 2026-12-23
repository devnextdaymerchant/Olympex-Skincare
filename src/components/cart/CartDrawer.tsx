"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { useCart } from "@/components/cart/CartProvider";
import { ShippingProgress } from "@/components/cart/ShippingProgress";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { useBodyScrollLock, useDialogFocus, useEscapeKey } from "@/lib/hooks";
import { cn, formatMoney } from "@/lib/utils";

/** Slide-in bag that opens whenever something is added. */
export function CartDrawer() {
  const { isOpen, closeCart, lines, count, subtotal, remainingForFreeShipping, qualifiesForFreeShipping } =
    useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, closeCart);
  useDialogFocus(isOpen, panelRef, closeRef);

  const empty = lines.length === 0;

  return (
    <div
      className={cn("fixed inset-0 z-[70]", isOpen ? "visible" : "invisible transition-[visibility] duration-500")}
      inert={!isOpen}
    >
      <div
        className={cn(
          "bg-onyx/60 absolute inset-0 transition-opacity duration-500 ease-out",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={closeCart}
        aria-hidden
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={cn(
          "bg-mist absolute top-0 right-0 flex h-full w-full max-w-[28rem] flex-col sm:rounded-l-[2rem]",
          "transition-transform duration-500 ease-[var(--ease-out-quint)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between px-5 py-4">
          <h2 className="text-xl">
            Your bag <span className="text-muted text-base">({count})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="grid size-11 place-items-center rounded-full bg-white"
          >
            <X aria-hidden className="size-5" />
          </button>
        </header>

        {empty ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6 pb-16">
            <p className="title">Your bag is empty</p>
            <p className="lede max-w-[22rem]">A cleanser, a moisturizer and sunscreen make a good start.</p>
            <ButtonLink href="/shop" onClick={closeCart}>
              Shop skincare
            </ButtonLink>
          </div>
        ) : (
          <>
            <ShippingProgress
              className="bg-steel mx-3 rounded-3xl px-5 py-4"
              subtotal={subtotal}
              remaining={remainingForFreeShipping}
              qualifies={qualifiesForFreeShipping}
            />

            <ul className="flex-1 space-y-2 overflow-y-auto p-3">
              {lines.map((line) => (
                <CartItem key={line.product.slug} line={line} variant="drawer" onNavigate={closeCart} />
              ))}
            </ul>

            <footer className="rounded-t-panel bg-white px-6 pt-5 pb-6">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">Subtotal</span>
                <span className="font-display text-xl font-semibold tabular-nums">{formatMoney(subtotal)}</span>
              </div>
              <p className="text-muted mt-1 text-[0.8rem]">
                Free U.S. shipping over ${siteConfig.shipping.freeThreshold}.
              </p>
              <div className="mt-4 grid gap-2">
                <ButtonLink href="/cart" onClick={closeCart} fullWidth>
                  View bag
                </ButtonLink>
                <button type="button" onClick={closeCart} className="text-muted hover:text-ink py-2 text-sm font-semibold">
                  Continue shopping
                </button>
              </div>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
