"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { ShopMenu } from "@/components/layout/ShopMenu";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

const iconButton = "relative grid size-11 place-items-center rounded-full transition-colors hover:bg-mist-deep";

/** Logo on the left, navigation in the middle, search and bag on the right. */
export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();

  /* Overlays remember the path they were opened on, so they close by themselves
     as soon as the route changes. No effect required. */
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const searchOpen = searchPath === pathname;

  // "/" or Cmd/Ctrl+K opens search from anywhere on the site.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (
        ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey)
      ) {
        event.preventDefault();
        setSearchPath(window.location.pathname);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <HeaderBar>
        <div className="wrap relative flex h-(--header-h) items-center justify-between gap-3">
          <Link href="/" aria-label={`${siteConfig.name}, home`} className="shrink-0">
            <Logo eager />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8 text-[0.92rem] font-medium">
              <ShopMenu />
              {siteConfig.nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="text-ink/70 hover:text-ink aria-[current=page]:text-ink py-2 transition-colors aria-[current=page]:font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchPath(pathname)}
              aria-label="Search"
              aria-keyshortcuts="/"
              className={iconButton}
            >
              <Search aria-hidden className="size-5" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
              className="bg-onyx hover:bg-graphite-bright flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition-colors"
            >
              <ShoppingBag aria-hidden className="size-[18px]" strokeWidth={1.9} />
              <span aria-hidden className="min-w-3 text-center tabular-nums">
                {count}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMenuPath(pathname)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={`${iconButton} xl:hidden`}
            >
              <Menu aria-hidden className="size-5" strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </HeaderBar>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuPath(null)}
        onSearch={() => {
          setMenuPath(null);
          setSearchPath(pathname);
        }}
      />
      <SearchOverlay open={searchOpen} onClose={() => setSearchPath(null)} />
    </>
  );
}
