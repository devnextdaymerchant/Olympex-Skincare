"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn, formatPrice } from "@/lib/utils";

export interface HeroPick {
  slug: string;
  name: string;
  price: number;
  size: string;
  image: string;
}

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const control = "text-white/70 hover:bg-white/12 hover:text-white grid size-9 place-items-center rounded-full transition-colors";

/**
 * A small card that pages through the range. The progress bar is the timer: when
 * it has filled, the next product shows. It holds still for visitors who prefer
 * reduced motion, and while the pointer or keyboard focus is on the card.
 */
export function HeroPicker({ picks }: { picks: HeroPick[] }) {
  const { add } = useCart();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const pick = picks[index];
  const go = (step: number) => setIndex((i) => (i + step + picks.length) % picks.length);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Shop the range one product at a time"
      className="group/picker relative z-10 w-full max-w-md rounded-3xl border border-white/12 bg-white/[0.07] p-2.5 backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <Link
          href={`/products/${pick.slug}`}
          tabIndex={-1}
          aria-hidden
          className="bg-steel relative block aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-2xl"
        >
          <Image key={pick.slug} src={pick.image} alt="" fill sizes="64px" loading="eager" className="rise object-cover" />
        </Link>
        <div className="min-w-0 flex-1" aria-live={paused || still ? "polite" : "off"}>
          <Link href={`/products/${pick.slug}`} className="block truncate text-sm font-semibold underline-offset-4 hover:underline">
            {pick.name}
          </Link>
          <p className="mt-0.5 text-[0.8rem] text-white/65">
            {formatPrice(pick.price)} · {pick.size}
          </p>
        </div>
        <button
          type="button"
          onClick={() => add(pick.slug, 1)}
          aria-label={`Add ${pick.name} to bag, ${formatPrice(pick.price)}`}
          className="btn btn-light btn-sm !size-11 shrink-0 !px-0"
        >
          <Plus aria-hidden className="size-5" />
        </button>
      </div>

      <div className="mt-2 flex items-center gap-1">
        <div className="mx-1.5 flex flex-1 gap-1">
          {picks.map((item, i) => (
            <span key={item.slug} className="h-1 bg-white/15 flex-1 overflow-hidden rounded-full">
              {i < index && <span className="block h-full bg-white" />}
              {i === index && (
                <span
                  onAnimationEnd={still ? undefined : () => go(1)}
                  className={cn(
                    "block h-full bg-white origin-left",
                    !still &&
                      "animate-[draw_5s_linear_both] group-focus-within/picker:[animation-play-state:paused] group-hover/picker:[animation-play-state:paused]",
                    paused && "[animation-play-state:paused]",
                  )}
                />
              )}
            </span>
          ))}
        </div>
        <button type="button" onClick={() => go(-1)} aria-label="Previous product" className={control}>
          <ChevronLeft aria-hidden className="size-4" />
        </button>
        {!still && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className={control}
          >
            {paused ? <Play aria-hidden className="size-3.5" /> : <Pause aria-hidden className="size-3.5" />}
          </button>
        )}
        <button type="button" onClick={() => go(1)} aria-label="Next product" className={control}>
          <ChevronRight aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
