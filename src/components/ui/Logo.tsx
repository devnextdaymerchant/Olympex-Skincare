import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** `light` is the white version, for dark backgrounds. */
  variant?: "dark" | "light";
  /** Load eagerly. Use for logos that are above the fold. */
  eager?: boolean;
  className?: string;
}

/** The Olympex Skincare lockup. Size it with a height class; the width follows. */
export function Logo({ variant = "dark", eager, className }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- an SVG gains nothing from the image optimizer
    <img
      src={variant === "light" ? "/images/brand/olympex-logo-white.svg" : "/images/brand/olympex-logo.svg"}
      alt={siteConfig.name}
      width={1810}
      height={369}
      loading={eager ? "eager" : "lazy"}
      className={cn("h-8 w-auto shrink-0 sm:h-9", className)}
    />
  );
}
