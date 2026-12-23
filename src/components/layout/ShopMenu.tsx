"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { getAllProducts, shopFilters } from "@/data/products";
import { filterProducts } from "@/lib/search";
import { cn } from "@/lib/utils";

const categories = shopFilters
  .filter((filter) => filter.id !== "all")
  .map((filter) => {
    const found = filterProducts(getAllProducts(), filter.id);
    return { ...filter, image: found[0]?.image.src };
  })
  .filter((category) => category.image);

/** "Shop" in the header: opens a panel of categories on hover or keyboard focus. */
export function ShopMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = pathname === "/shop" || pathname.startsWith("/products/");
  const itemRef = useRef<HTMLLIElement>(null);

  // Close on scroll, so the panel is not left behind when the header slides away.
  useEffect(() => {
    if (!open) return;
    const close = () => {
      // Keyboard users keep the menu, otherwise their focus would be lost with it.
      if (!itemRef.current?.querySelector(":focus-visible")) setOpen(false);
    };
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <li
      ref={itemRef}
      onPointerLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Link
        href="/shop"
        // On the link rather than the item, so a closing panel cannot reopen itself.
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className="aria-[current=page]:text-ink text-ink/70 hover:text-ink aria-[current=page]:font-semibold flex items-center gap-1 py-6 transition-colors"
      >
        Shop
        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </Link>
      <div
        className={cn(
          "absolute inset-x-0 top-full px-(--edge) pt-2 transition-[opacity,translate,visibility] duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div
          className="rounded-panel border-line grid gap-3 border bg-white p-3 text-sm tracking-normal normal-case shadow-[0_2rem_3rem_-1.5rem_rgb(11_12_15/0.35)]"
          style={{ gridTemplateColumns: `repeat(${categories.length + 1}, minmax(0, 1fr))` }}
        >
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.id}`}
              onClick={() => setOpen(false)}
              className="group/cat bg-steel-soft hover:bg-steel overflow-hidden rounded-2xl transition-colors"
            >
              <span className="relative block aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image!}
                  alt=""
                  fill
                  sizes="16vw"
                  className="object-cover transition-transform duration-700 group-hover/cat:scale-[1.03]"
                />
              </span>
              <span className="flex items-baseline justify-between gap-2 px-4 py-3 font-semibold">
                {category.label}
              </span>
            </Link>
          ))}
          <Link
            href="/shop"
            onClick={() => setOpen(false)}
            className="bg-onyx hover:bg-graphite flex flex-col justify-end rounded-2xl p-5 text-white transition-colors"
          >
            <span className="font-display text-xl leading-tight font-semibold">All skincare</span>
          </Link>
        </div>
      </div>
    </li>
  );
}
