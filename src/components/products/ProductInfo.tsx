import Link from "next/link";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { siteConfig } from "@/config/site";
import { getIngredientBySlugs } from "@/data/ingredients";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";

/** Buy column of the product page: identity, benefits, key ingredients, purchase. */
export function ProductInfo({ product }: { product: Product }) {
  const ingredients = getIngredientBySlugs(product.keyIngredients);
  const { freeThreshold, returnDays } = siteConfig.shipping;

  return (
    <div>
      <h1 className="display">{product.name}</h1>

      <p className="mt-5 flex flex-wrap items-center gap-3">
        <span className="font-display text-2xl font-semibold tabular-nums">{formatPrice(product.price)}</span>
        <span className="border-line rounded-full border px-3 py-1 text-xs font-semibold">
          {product.size}
        </span>
        {product.badges?.map((badge) => (
          <span key={badge} className="bg-onyx rounded-full px-3 py-1 text-xs font-semibold text-white">
            {badge}
          </span>
        ))}
      </p>

      <p className="lede mt-5">{product.shortDescription}</p>

      <ul className="marker:text-graphite mt-6 list-disc space-y-1.5 pl-5">
        {product.benefits.map((benefit) => (
          <li key={benefit} className="font-medium">
            {benefit}
          </li>
        ))}
      </ul>

      <p className="mt-7 mb-3 text-sm font-semibold">Key ingredients</p>
      <ul className="flex flex-wrap gap-2">
        {ingredients.map((ingredient) => (
          <li key={ingredient.slug}>
            <Link
              href={`/pages/ingredients#${ingredient.slug}`}
              className="hover:bg-steel inline-flex h-10 items-center bg-mist-deep rounded-full px-4 text-sm font-semibold transition-colors"
            >
              {ingredient.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <ProductPurchase product={product} />
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Free shipping", `Orders over $${freeThreshold}`],
          ["Dispatch", "1–2 business days"],
          ["Returns", `${returnDays} days, unopened`],
        ].map(([term, value]) => (
          <div key={term} className="bg-mist rounded-2xl px-4 py-3.5">
            <dt className="text-[0.8rem] font-semibold">{term}</dt>
            <dd className="text-muted mt-0.5 text-xs leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
