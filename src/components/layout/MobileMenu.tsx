"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CircleHelp, FlaskConical, Mail, Search, Sprout, SunMoon, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

const icons: Record<string, typeof Mail> = {
  "/#routine": SunMoon,
  "/pages/ingredients": FlaskConical,
  "/pages/about": Sprout,
  "/pages/faq": CircleHelp,
  "/pages/contact": Mail,
};

const step = (i: number) => ({ "--i": i }) as CSSProperties;

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}

/** Slide-in navigation for phones and tablets. */
export function MobileMenu({ open, onClose, onSearch }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      dialog.getBoundingClientRect(); // so the closed position is drawn first
      dialog.dataset.open = "";
      return;
    }
    delete dialog.dataset.open;
    const timer = window.setTimeout(() => dialog.close(), 300);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="drawer on-dark"
      aria-label="Menu"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between px-5 py-4">
          <Link href="/" onClick={onClose} aria-label={`${siteConfig.name}, home`}>
            <Logo variant="light" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-12 place-items-center rounded-2xl bg-white/10 active:bg-white/20"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
          <button
            type="button"
            onClick={onSearch}
            className="stagger bg-mist text-muted flex min-h-13 w-full items-center gap-3 rounded-full px-5 text-left"
            style={step(0)}
          >
            <Search aria-hidden className="text-graphite size-5" /> Search products
          </button>

          <div className="stagger bg-steel text-onyx mt-3 rounded-3xl p-2" style={step(1)}>
            <Link href="/shop" onClick={onClose} className="flex min-h-14 items-center justify-between px-3">
              <span className="font-display text-2xl">Shop</span>
            </Link>
            <ul className="grid grid-cols-2 gap-2">
              {siteConfig.shopLinks.slice(1).map((link) => (
                <li key={link.href} className="last:odd:col-span-2">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex min-h-12 items-center rounded-2xl bg-white px-4 text-sm font-semibold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-2 grid grid-cols-2 gap-2">
            {siteConfig.nav.slice(1).map((link, i) => {
              const Icon = icons[link.href] ?? ArrowRight;
              return (
                <li key={link.href} className="stagger last:odd:col-span-2" style={step(2 + Math.floor(i / 2))}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="aria-[current=page]:bg-graphite flex h-full min-h-20 flex-col justify-between gap-2 rounded-3xl bg-white/[0.07] p-3.5 active:bg-white/15"
                  >
                    <Icon aria-hidden className="text-silver size-5.5" />
                    <span className="font-display text-sm font-semibold">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="shrink-0 border-t border-white/10 px-5 py-3.5 text-center text-xs text-white/55">
          {siteConfig.announcements[0].text}
        </p>
      </div>
    </dialog>
  );
}
