"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { getFeaturedProducts, type Product } from "@/data/products";
import { useBodyScrollLock, useDialogFocus, useEscapeKey } from "@/lib/hooks";
import { popularSearches, searchProducts } from "@/lib/search";
import { cn, formatPrice } from "@/lib/utils";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

function ResultRow({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <li>
      <Link
        href={`/products/${product.slug}`}
        onClick={onClose}
        className="hover:bg-steel flex items-center gap-4 rounded-3xl bg-white p-2.5 transition-colors"
      >
        <span className="bg-steel relative block aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-2xl">
          <Image src={product.image.src} alt="" fill sizes="64px" className="object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{product.name}</span>
          <span className="text-muted block text-sm">
            {product.category} · {formatPrice(product.price)}
          </span>
        </span>
      </Link>
    </li>
  );
}

const label = "text-muted mb-3 text-sm font-semibold";

/** Full-width search sheet with live, client-side results. */
export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useBodyScrollLock(open);
  useEscapeKey(open, onClose);
  useDialogFocus(open, panelRef, inputRef);

  // Mount the results (and their images) only once the sheet has been opened.
  const [everOpened, setEverOpened] = useState(false);
  if (open && !everOpened) setEverOpened(true);

  const trimmed = query.trim();
  const results = useMemo(() => searchProducts(trimmed), [trimmed]);
  const suggestions = useMemo(() => getFeaturedProducts(4), []);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!trimmed) return;
    router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    onClose();
  }

  return (
    <div
      className={cn("fixed inset-0 z-[80]", open ? "visible" : "invisible transition-[visibility] duration-500")}
      inert={!open}
    >
      <div
        className={cn(
          "bg-onyx/60 absolute inset-0 transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={cn(
          "bg-mist rounded-b-panel absolute inset-x-0 top-0 max-h-[92svh] overflow-y-auto transition-transform duration-500 ease-[var(--ease-out-quint)]",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="wrap py-5">
          <form role="search" onSubmit={handleSubmit} className="flex items-center gap-3">
            <div className="field flex min-w-0 flex-1 items-center gap-3">
              <Search aria-hidden className="text-graphite size-5 shrink-0" />
              <label htmlFor="site-search" className="sr-only">
                Search skincare
              </label>
              <input
                ref={inputRef}
                id="site-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products or ingredients"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className="placeholder:text-muted min-w-0 flex-1 bg-transparent py-3 text-lg font-semibold outline-none"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="grid size-13 shrink-0 place-items-center rounded-2xl bg-white"
            >
              <X aria-hidden className="size-5" />
            </button>
          </form>

          <div className="pt-7 pb-3">
            {everOpened &&
              (trimmed === "" ? (
                <>
                  <p className={label}>Popular searches</p>
                  <ul className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(term);
                            inputRef.current?.focus();
                          }}
                          className="hover:bg-steel h-10 rounded-full bg-white px-4 text-sm font-semibold transition-colors"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className={cn(label, "mt-8")}>Start here</p>
                  <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {suggestions.map((product) => (
                      <ResultRow key={product.id} product={product} onClose={onClose} />
                    ))}
                  </ul>
                </>
              ) : results.length > 0 ? (
                <>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="text-muted text-sm font-semibold" aria-live="polite">
                      {results.length} {results.length === 1 ? "result" : "results"}
                    </p>
                    <Link href={`/shop?q=${encodeURIComponent(trimmed)}`} onClick={onClose} className="link">
                      View all in shop
                    </Link>
                  </div>
                  <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((product) => (
                      <ResultRow key={product.id} product={product} onClose={onClose} />
                    ))}
                  </ul>
                </>
              ) : (
                <div className="max-w-xl py-4" aria-live="polite">
                  <p className="font-display text-xl font-semibold">No results for &ldquo;{trimmed}&rdquo;</p>
                  <p className="text-muted mt-3">
                    Try a product type, such as serum or sunscreen, or an ingredient like niacinamide.
                  </p>
                  <Link href="/shop" onClick={onClose} className="link mt-4">
                    Browse all skincare
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
