"use client";

import Image from "next/image";
import { ChevronDown, Search, X } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { getAllProducts, shopFilters, type ProductFilter } from "@/data/products";
import {
  filterProducts,
  searchProducts,
  sortOptions,
  sortProducts,
  type SortKey,
} from "@/lib/search";
import { cn } from "@/lib/utils";

export type ShopCategory = "all" | ProductFilter;

interface ShopViewProps {
  category: ShopCategory;
  sort: SortKey;
  query: string;
}

/**
 * Keep the URL in sync with the controls without a server round trip.
 * Next.js integrates native history updates with useSearchParams().
 */
function updateUrl(patch: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(patch)) {
    if (value === null || value === "") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  window.history.replaceState(null, "", `${url.pathname}${url.search}`);
}

export function ShopView({ category, sort, query }: ShopViewProps) {
  const all = getAllProducts();
  const searched = query ? searchProducts(query) : all;
  const filtered = filterProducts(searched, category);
  const visible = sortProducts(filtered, sort);

  // Six products and a double-width tile make two full rows of four.
  const showTile = category === "all" && !query && visible.length % 4 === 2;

  return (
    <>
      {/* Toolbar: category pills, search and sort */}
      <div className="catalog-bar border-line border-b bg-white">
        <div className="wrap flex flex-col gap-2.5 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div
            role="group"
            aria-label="Filter by category"
            className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 lg:mx-0 lg:px-0"
          >
            {shopFilters.map((filter) => {
              const count = filterProducts(searched, filter.id).length;
              const active = filter.id === category;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateUrl({ category: filter.id === "all" ? null : filter.id })}
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
                    active ? "bg-onyx text-white" : "bg-mist-deep hover:bg-steel",
                  )}
                >
                  {filter.label}
                  <span
                    className={cn(
                      "text-xs font-medium tabular-nums",
                      active ? "text-white/60" : "text-muted",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1 lg:w-64 lg:flex-none">
              <label htmlFor="shop-search" className="sr-only">
                Search the shop
              </label>
              <Search
                aria-hidden
                className="text-muted pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
              />
              <input
                id="shop-search"
                type="text"
                value={query}
                maxLength={80}
                onChange={(e) => updateUrl({ q: e.target.value })}
                placeholder="Search"
                autoComplete="off"
                className="field !min-h-11 !pr-9 !pl-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateUrl({ q: null })}
                  aria-label="Clear search"
                  className="hover:bg-mist absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-full"
                >
                  <X aria-hidden className="size-3.5" />
                </button>
              )}
            </div>
            <div className="relative">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => updateUrl({ sort: e.target.value === "featured" ? null : e.target.value })}
                className="border-ink/18 hover:border-ink/40 h-11 appearance-none rounded-full border bg-white pr-10 pl-4 text-sm font-semibold transition-colors"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="wrap pt-6 pb-16 sm:pb-24">
        <p className="text-muted mb-4 text-sm font-semibold" aria-live="polite">
          {visible.length} {visible.length === 1 ? "product" : "products"}
          {query && <> for &ldquo;{query}&rdquo;</>}
        </p>

        {visible.length === 0 ? (
          <div className="rounded-panel bg-mist p-8 sm:p-14">
            <p className="title">Nothing matches that yet</p>
            <p className="lede mt-4">Try a different category or search term, or see the whole range.</p>
            <Button className="mt-7" onClick={() => updateUrl({ q: null, category: null, sort: null })}>
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">
            {visible.map((product, i) => (
              <ProductCard key={product.id} product={product} eager={i < 4} />
            ))}
            {showTile && <RoutineTile />}
          </div>
        )}
      </div>
    </>
  );
}

/** Fills the end of the last row and points the undecided at the routines. */
function RoutineTile() {
  return (
    <div className="bg-onyx on-dark rounded-card col-span-2 flex flex-col overflow-hidden text-white">
      <div className="relative min-h-52 flex-1">
        <Image
          src="/images/brand/range-ledge.webp"
          alt="The Olympex Skincare range on a stone ledge in soft window light."
          fill
          sizes="(min-width: 1024px) 60vw, 130vw"
          className="object-cover object-[88%_60%]"
        />
      </div>
      <div className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="font-display max-w-[22ch] text-lg leading-tight font-semibold sm:text-2xl">
          Not sure where to begin? Start with a routine.
        </p>
        <ButtonLink href="/#routine" variant="light" className="shrink-0">
          See the routines
        </ButtonLink>
      </div>
    </div>
  );
}
