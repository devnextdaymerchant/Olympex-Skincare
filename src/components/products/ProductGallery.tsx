"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: ProductImage[];
  name: string;
  className?: string;
}

const SWIPE_THRESHOLD = 45;
const arrow =
  "hover:bg-onyx grid size-11 place-items-center rounded-full bg-white transition-colors hover:text-white";

/**
 * Product gallery: crossfading main image, thumbnails, arrows, swipe on
 * touch, keyboard arrows, and a hover zoom for mouse users.
 */
export function ProductGallery({ images, name, className }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const total = images.length;

  const go = (direction: 1 | -1) => setActive((i) => (i + direction + total) % total);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") swipeStart.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) go(delta < 0 ? 1 : -1);
  }

  function onMouseMove(event: MouseEvent<HTMLDivElement>) {
    const stack = stackRef.current;
    if (!stack) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    stack.style.transformOrigin = `${x}% ${y}%`;
  }

  return (
    <div
      className={cn("flex min-w-0 flex-col gap-3", className)}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${name} images`}
      onKeyDown={onKeyDown}
    >
      <div
        className="group/zoom bg-steel rounded-panel relative touch-pan-y overflow-hidden pointer-fine:cursor-zoom-in"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onMouseMove={onMouseMove}
      >
        <div
          ref={stackRef}
          className="relative aspect-[4/5] transition-transform duration-500 ease-out pointer-fine:group-hover/zoom:scale-[1.7]"
        >
          {images.map((image, i) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              quality={90}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 50vw, 100vw"
              draggable={false}
              className={cn(
                "object-cover transition-opacity duration-500 ease-out",
                i === active ? "opacity-100" : "opacity-0",
              )}
              aria-hidden={i !== active}
            />
          ))}
        </div>

        {total > 1 && (
          <div className="absolute right-3 bottom-3 flex gap-1.5">
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={arrow}>
              <ChevronLeft aria-hidden className="size-[18px]" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={arrow}>
              <ChevronRight aria-hidden className="size-[18px]" />
            </button>
          </div>
        )}
      </div>

      {total > 1 && (
        <ul className="flex gap-3">
          {images.map((image, i) => (
            <li key={image.src} className="w-20">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1} of ${total}`}
                aria-current={i === active}
                className={cn(
                  "bg-steel relative block aspect-[4/5] w-full overflow-hidden rounded-2xl outline-2 -outline-offset-2 transition-all",
                  i === active ? "outline-graphite outline-solid" : "opacity-70 hover:opacity-100",
                )}
              >
                <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
