"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getAllProducts, shopFilters, type ProductFilter } from "@/data/products";
import { filterProducts } from "@/lib/search";
import { cn } from "@/lib/utils";

const lines: Record<ProductFilter, string> = {
  cleansers: "Start clean, without the tight feeling.",
  serums: "Light layers, each with one clear job.",
  moisturizers: "Comfort that keeps the water in.",
  sunscreen: "The last step, every single morning.",
  treatments: "Targeted care for the evening.",
};

const categories = shopFilters.flatMap((filter) => {
  if (filter.id === "all") return [];
  const found = filterProducts(getAllProducts(), filter.id);
  if (!found.length) return [];
  return [{ id: filter.id, label: filter.label, image: found[found.length - 1].image.src }];
});

/** Categories set large; pointing at one brings up its photograph. */
export function CategoryIndex() {
  const [active, setActive] = useState(categories[0].id);

  return (
    <section aria-labelledby="category-heading" className="panel on-dark bg-onyx text-white">
      <div className="wrap panel-pad grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 id="category-heading" className="display">
            Shop by category
          </h2>
          <ul className="mt-8 border-t border-white/12">
            {categories.map((category) => (
              <li key={category.id} className="border-b border-white/12">
                <Link
                  href={`/shop?category=${category.id}`}
                  onPointerEnter={() => setActive(category.id)}
                  onFocus={() => setActive(category.id)}
                  className="group flex items-center gap-4 py-4 sm:py-5"
                >
                  <span className="bg-steel relative block aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-xl lg:hidden">
                    <Image src={category.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "font-display block text-[clamp(1.4rem,3vw,2.6rem)] leading-tight font-semibold tracking-tight [font-stretch:118%] transition-colors",
                        active === category.id ? "lg:text-white" : "lg:text-white/45",
                      )}
                    >
                      {category.label}
                    </span>
                    <span className="mt-2 block text-sm text-white/60">{lines[category.id as ProductFilter]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-end">
          <div className="bg-graphite rounded-panel relative aspect-[4/5] w-full max-w-[30rem] overflow-hidden">
            {categories.map((category) => (
              <Image
                key={category.id}
                src={category.image}
                alt=""
                fill
                quality={90}
                sizes="40vw"
                className={cn(
                  "object-cover transition-[opacity,scale] duration-700 ease-out",
                  active === category.id ? "scale-100 opacity-100" : "scale-105 opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
