import Image from "next/image";
import { AddToBagPill } from "@/components/products/AddToBagPill";
import { ButtonLink } from "@/components/ui/Button";
import { getProductBySlug } from "@/data/products";

/** One formula, up close: the words sit in the shadow side of the photograph. */
export function Spotlight() {
  const product = getProductBySlug("cloudburst-hydrating-serum");
  if (!product) return null;

  return (
    <section aria-labelledby="spotlight-heading" className="pt-16 sm:pt-20 lg:pt-28">
      <div className="block-card on-dark bg-onyx relative isolate flex flex-col text-white lg:min-h-[42rem] lg:justify-end">
        <div className="relative aspect-square sm:aspect-[4/3] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
          <Image
            src="/images/brand/daily-ritual.webp"
            alt="Cloudburst Hydrating Serum on a glass shelf by a window, with a smooth stone."
            fill
            quality={90}
            sizes="(min-width: 1024px) 1320px, 180vw"
            className="object-cover object-[67%_30%] lg:object-[50%_30%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-onyx),transparent_22%)] lg:bg-[linear-gradient(90deg,rgb(11_12_15/0.88)_10%,rgb(11_12_15/0.62)_34%,transparent_56%)]"
          />
        </div>

        <div className="max-w-xl p-6 pt-2 pb-9 sm:p-10 lg:p-14">
          <h2 id="spotlight-heading" className="display">
            {product.name}
          </h2>
          <p className="mt-5 max-w-[27rem] leading-relaxed text-white/80 sm:text-lg">{product.description[0]}</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <AddToBagPill slug={product.slug} name={product.name} price={product.price} tone="light" />
            <ButtonLink href={`/products/${product.slug}`} variant="outline-light">
              View product
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
