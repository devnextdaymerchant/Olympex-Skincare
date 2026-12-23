"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, FlaskConical, House, LayoutGrid, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Home", href: "/", icon: House },
  { label: "Shop", href: "/shop", icon: LayoutGrid },
  { label: "Ingredients", href: "/pages/ingredients", icon: FlaskConical },
  { label: "FAQ", href: "/pages/faq", icon: CircleHelp },
  { label: "Bag", href: "/cart", icon: ShoppingBag },
];

/** Floating tab bar on phones. Stays away on product pages, which have their own buy bar. */
export function TabBar() {
  const pathname = usePathname();
  const { count } = useCart();

  if (pathname.startsWith("/products/")) return null;

  return (
    <nav
      aria-label="Quick links"
      className="tabbar on-dark bg-onyx/95 fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-3xl border border-white/10 p-1.5 text-white shadow-[0_1rem_2rem_-0.75rem_rgb(11_12_15/0.55)] backdrop-blur lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center gap-1 rounded-[1.15rem] py-2 text-[0.68rem] font-semibold",
                  active ? "bg-graphite text-white" : "text-white/60",
                )}
              >
                <Icon aria-hidden className={cn("size-[18px]", active && "text-silver")} />
                {label}
                {href === "/cart" && count > 0 && (
                  <span className="bg-steel text-onyx absolute top-1 right-[calc(50%-1.25rem)] grid h-4 min-w-4 place-items-center rounded-full px-1 text-[11px] leading-none font-semibold">
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
