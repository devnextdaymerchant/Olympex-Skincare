"use client";

import { Minus, Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  /** Accessible name of the product being adjusted. */
  label: string;
  size?: "sm" | "md";
  className?: string;
}

/** Stepper with hard limits, so an invalid quantity can never be entered. */
export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = siteConfig.maxQuantityPerLine,
  label,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const small = size === "sm";
  const buttonClass = cn(
    "grid place-items-center rounded-full transition-colors hover:bg-steel disabled:pointer-events-none disabled:opacity-30",
    small ? "size-9" : "size-11",
  );

  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className={cn("border-ink/15 inline-flex shrink-0 items-center rounded-full border bg-white p-[3px]", className)}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        <Minus aria-hidden className="size-3.5" />
      </button>
      <span
        aria-live="polite"
        aria-atomic="true"
        className={cn("text-center text-sm font-semibold tabular-nums", small ? "w-7" : "w-8")}
      >
        {value}
      </span>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        <Plus aria-hidden className="size-3.5" />
      </button>
    </div>
  );
}
