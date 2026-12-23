"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { ShippingProgress } from "@/components/cart/ShippingProgress";
import { Button, ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/utils";

/** Order summary. Online checkout is not connected yet, and the page says so. */
export function CartSummary() {
  const {
    lines,
    count,
    subtotal,
    shipping,
    total,
    remainingForFreeShipping,
    qualifiesForFreeShipping,
  } = useCart();
  const [showNote, setShowNote] = useState(false);

  const mailBody = [
    "I'd like to order:",
    "",
    ...lines.map((line) => `${line.quantity} x ${line.product.name} (${line.product.size})`),
    "",
    `Estimated total: ${formatMoney(total)}`,
  ].join("\n");
  const mailto = `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
    "Order enquiry",
  )}&body=${encodeURIComponent(mailBody)}`;

  return (
    <aside aria-labelledby="summary-heading" className="rounded-panel bg-mist p-6 sm:p-7">
      <h2 id="summary-heading" className="text-xl">
        Order summary
      </h2>

      <ShippingProgress
        className="mt-5 border-b border-line pb-5"
        subtotal={subtotal}
        remaining={remainingForFreeShipping}
        qualifies={qualifiesForFreeShipping}
      />

      <dl className="mt-5 space-y-3 text-[15px]">
        <div className="flex justify-between">
          <dt className="text-muted">
            Subtotal ({count} {count === 1 ? "item" : "items"})
          </dt>
          <dd className="font-medium tabular-nums">{formatMoney(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Estimated shipping</dt>
          <dd className="font-medium tabular-nums">
            {shipping === 0 ? "Free" : formatMoney(shipping)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-3.5 text-lg font-semibold">
          <dt>Estimated total</dt>
          <dd className="tabular-nums">{formatMoney(total)}</dd>
        </div>
      </dl>

      <p className="mt-3 text-[13px] leading-relaxed text-muted">
        {siteConfig.shipping.region} shipping estimate, before any taxes.
      </p>

      <div className="mt-6 grid gap-2.5">
        <Button
          fullWidth
          onClick={() => setShowNote(true)}
          aria-expanded={showNote}
          aria-controls="checkout-note"
        >
          Checkout
        </Button>
        <ButtonLink href="/shop" variant="secondary" fullWidth>
          Continue shopping
        </ButtonLink>
      </div>

      {showNote && (
        <div
          id="checkout-note"
          role="status"
          className="mt-4 flex gap-3 rounded-card bg-white p-4 text-sm leading-relaxed"
        >
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-slate" strokeWidth={2} />
          <div>
            <p className="font-semibold">Online checkout isn&rsquo;t open yet</p>
            <p className="mt-1 text-muted">
              Nothing has been charged or ordered. Your bag stays saved in this browser.
            </p>
            <a href={mailto} className="link mt-2">
              Email us this bag
            </a>
          </div>
        </div>
      )}
    </aside>
  );
}
