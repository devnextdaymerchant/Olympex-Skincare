"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Scrolling down slides the header away, and any small scroll up brings it back. */
export function HeaderBar({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      // Ignore tiny jitters; slow scrolling still adds up past the threshold.
      if (Math.abs(y - last) < 6 && y > 96) return;
      setHidden(y > last && y > 96);
      last = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-hidden={hidden ? "" : undefined}
      // Keyboard users tabbing into a hidden header get it back.
      className="group border-line text-ink sticky top-0 z-40 border-b bg-white transition-[translate] duration-300 data-hidden:not-has-focus-visible:-translate-y-full"
    >
      {children}
    </header>
  );
}
