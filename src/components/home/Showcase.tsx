"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { getAllProducts, getFeaturedProducts, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

const tabs: { id: string; label: string; list: () => Product[] }[] = [
  { id: "featured", label: "Featured", list: () => getFeaturedProducts(4) },
  {
    id: "treat",
    label: "Serums & treatments",
    list: () => getAllProducts().filter((p) => p.filters.some((f) => f === "serums" || f === "treatments")),
  },
  { id: "all", label: "Everything", list: getAllProducts },
];

const arrow = "hover:bg-steel grid size-11 place-items-center rounded-full border border-ink/15 transition-colors";

/** A tabbed rail of products, closing on a tile that leads to the shop. */
export function Showcase() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const trackRef = useRef<HTMLUListElement>(null);
  const list = (tabs.find((t) => t.id === activeId) ?? tabs[0]).list();

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section aria-labelledby="range-heading" className="panel bg-white">
      <div className="wrap panel-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="range-heading" className="display">
              The full range
            </h2>
          </div>
          <div className="flex min-w-0 items-center gap-3">
            <div
              role="group"
              aria-label="Show products"
              className="no-scrollbar bg-mist-deep flex min-w-0 flex-1 gap-1 overflow-x-auto rounded-full p-1 lg:flex-none"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={tab.id === activeId}
                  onClick={() => {
                    setActiveId(tab.id);
                    trackRef.current?.scrollTo({ left: 0 });
                  }}
                  className={cn(
                    "min-h-11 flex-1 shrink-0 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors",
                    tab.id === activeId ? "bg-onyx text-white" : "text-ink/75 hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className={arrow}>
                <ChevronLeft aria-hidden className="size-4" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Next products" className={arrow}>
                <ChevronRight aria-hidden className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <ul
          key={activeId}
          ref={trackRef}
          className="rise no-scrollbar -mx-(--edge) mt-8 flex snap-x snap-mandatory scroll-px-(--edge) gap-3 overflow-x-auto px-(--edge) sm:gap-4"
        >
          {list.map((product) => (
            <li key={product.id} className="w-[74%] shrink-0 snap-start sm:w-[42%] lg:w-[29%] xl:w-[23%]">
              <ProductCard
                product={product}
                sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 29vw, (min-width: 640px) 42vw, 74vw"
              />
            </li>
          ))}
          <li className="w-[60%] shrink-0 snap-start sm:w-[34%] lg:w-[24%] xl:w-[20%]">
            <Link
              href="/shop"
              className="bg-onyx hover:bg-graphite rounded-card group/all relative overflow-hidden flex h-full flex-col justify-end p-6 text-white transition-colors"
            >
              <span className="font-display text-2xl leading-tight font-semibold tracking-tight [font-stretch:115%] sm:text-[1.7rem]">
                See the whole range
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
