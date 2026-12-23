"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/utils";

export interface RoutineView {
  id: string;
  title: string;
  headline: string;
  description: string;
  image: { src: string; alt: string };
  total: number;
  steps: {
    step: number;
    label: string;
    note: string;
    product: {
      slug: string;
      name: string;
      price: number;
      image: { src: string; alt: string };
    };
  }[];
}

/** Morning / evening routine switcher with an add-the-whole-routine action. */
export function RoutineTabs({ routines }: { routines: RoutineView[] }) {
  const [activeId, setActiveId] = useState(routines[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { add, openCart } = useCart();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = routines.findIndex((r) => r.id === activeId);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % routines.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + routines.length) % routines.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = routines.length - 1;
    else return;
    event.preventDefault();
    const target = routines[next];
    setActiveId(target.id);
    tabRefs.current[target.id]?.focus();
  }

  function addRoutine(routine: RoutineView) {
    const slugs = Array.from(new Set(routine.steps.map((s) => s.product.slug)));
    slugs.forEach((slug) => add(slug, 1, false));
    openCart();
  }

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-6">
      <div className="rounded-panel relative aspect-square min-w-0 overflow-hidden bg-white/60 xl:sticky xl:top-24 xl:self-start">
        {routines.map((routine) => (
          <Image
            key={routine.id}
            src={routine.image.src}
            alt={routine.image.alt}
            fill
            quality={90}
            sizes="(min-width: 1280px) 58vw, 100vw"
            className={cn(
              "object-cover transition-opacity duration-700 ease-out",
              routine.id === activeId ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={routine.id !== activeId}
          />
        ))}
      </div>

      <div className="rounded-panel flex min-w-0 flex-col bg-white p-4 sm:p-8">
        <div
          role="tablist"
          aria-label="Choose a routine"
          onKeyDown={onKeyDown}
          className="bg-mist-deep flex gap-1 rounded-full p-1 sm:self-start"
        >
          {routines.map((routine) => {
            const selected = routine.id === activeId;
            const Icon = routine.id === "morning" ? Sun : Moon;
            return (
              <button
                key={routine.id}
                ref={(el) => {
                  tabRefs.current[routine.id] = el;
                }}
                role="tab"
                type="button"
                id={`routine-tab-${routine.id}`}
                aria-selected={selected}
                aria-controls={`routine-panel-${routine.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(routine.id)}
                className={cn(
                  "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors sm:flex-none",
                  selected ? "bg-onyx text-white" : "text-ink/75 hover:text-ink",
                )}
              >
                <Icon aria-hidden className="size-4" />
                {routine.title}
              </button>
            );
          })}
        </div>

        {routines.map((routine) => (
          <div
            key={routine.id}
            role="tabpanel"
            id={`routine-panel-${routine.id}`}
            aria-labelledby={`routine-tab-${routine.id}`}
            hidden={routine.id !== activeId}
            className="rise"
          >
            <h3 className="title mt-7">{routine.headline}</h3>
            <p className="text-muted mt-3 max-w-[36rem]">{routine.description}</p>

            <ol className="mt-6 grid grid-cols-1 gap-2">
              {routine.steps.map((step) => (
                <li key={step.step}>
                  <Link
                    href={`/products/${step.product.slug}`}
                    className="bg-mist hover:bg-steel flex items-center gap-3 rounded-2xl p-2 pr-4 transition-colors sm:gap-4"
                  >
                    <span className="bg-steel relative block aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-xl sm:w-14">
                      <Image src={step.product.image.src} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-muted text-xs font-medium">
                        Step {step.step}: {step.label}
                      </span>
                      <span className="block truncate text-sm font-semibold sm:text-base">{step.product.name}</span>
                      <span className="text-muted hidden text-[0.8rem] sm:block">{step.note}</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums">{formatPrice(step.product.price)}</span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button onClick={() => addRoutine(routine)}>
                Add all {routine.steps.length} · {formatPrice(routine.total)}
              </Button>
              <ButtonLink href="/shop" variant="secondary">
                Shop all
              </ButtonLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
