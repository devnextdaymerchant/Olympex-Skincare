import Link from "next/link";
import { ProductTabs } from "@/components/products/ProductTabs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getIngredientBySlugs } from "@/data/ingredients";
import type { Product } from "@/data/products";

/** The tabbed box under the buy column: overview, ingredients, use, delivery. */
export function ProductDetails({ product }: { product: Product }) {
  const key = getIngredientBySlugs(product.keyIngredients);
  const { region, freeThreshold, flatRate, handlingTime, deliveryTime, returnDays } = siteConfig.shipping;

  const facts = [
    ["Category", product.category],
    ["Size", product.size],
    ["Skin types", product.skinTypes.join(", ")],
    ["When to use", product.usage],
    ["Product ID", product.id.toUpperCase()],
  ];

  return (
    <section aria-label="Product details" className="border-line mt-10 border-t">
      <Container className="py-8 sm:py-12">
        <ProductTabs
          tabs={[
            {
              id: "overview",
              label: "Overview",
              content: (
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h2 className="title">About {product.name}</h2>
                    <div className="text-muted mt-5 max-w-[68ch] space-y-4 text-lg leading-relaxed">
                      {product.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                  <dl className="bg-mist rounded-card divide-line divide-y self-start px-6 lg:col-span-5">
                    {facts.map(([term, value]) => (
                      <div key={term} className="flex items-baseline justify-between gap-6 py-4">
                        <dt className="text-muted text-sm font-semibold">{term}</dt>
                        <dd className="text-right text-sm font-semibold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ),
            },
            {
              id: "ingredients",
              label: "Ingredients",
              content: (
                <div className="grid gap-4 lg:grid-cols-12">
                  <ul className="grid gap-3 lg:col-span-7">
                    {key.map((ingredient) => (
                      <li key={ingredient.slug} className="bg-mist rounded-card p-6">
                        <p className="text-muted text-xs font-medium">
                          {ingredient.type}
                        </p>
                        <h2 className="mt-1 text-xl">{ingredient.name}</h2>
                        <p className="text-muted mt-2 leading-relaxed">{ingredient.detail}</p>
                        <Link href={`/pages/ingredients#${ingredient.slug}`} className="link mt-2">
                          More about {ingredient.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-onyx rounded-card self-start p-6 text-white sm:p-8 lg:col-span-5">
                    <h2 className="text-lg font-semibold">Full ingredient list</h2>
                    <p className="mt-4 leading-loose">{product.fullIngredients.join(", ")}.</p>
                    <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/65">
                      {product.ingredientsNote}
                    </p>
                  </div>
                </div>
              ),
            },
            {
              id: "use",
              label: "How to use",
              content: (
                <div>
                  <p className="mb-5 text-lg font-semibold">{product.usage}</p>
                  <ol className="grid gap-3 md:grid-cols-3">
                    {product.directions.map((step, i) => (
                      <li key={step} className="bg-mist rounded-card p-6">
                        <span className="font-display text-muted text-2xl font-semibold">{i + 1}</span>
                        <p className="mt-8 text-lg leading-snug font-semibold">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ),
            },
            {
              id: "delivery",
              label: "Delivery",
              content: (
                <div className="text-muted max-w-[68ch] space-y-4 text-lg leading-relaxed">
                  <p>
                    We ship within the {region}. Standard shipping is free on orders over ${freeThreshold}; below
                    that it is a flat ${flatRate}. {handlingTime}, and delivery typically takes {deliveryTime}.
                  </p>
                  <p>Unopened items can be returned within {returnDays} days.</p>
                  <Link href="/pages/shipping-returns" className="link text-ink">
                    Read the full policy
                  </Link>
                </div>
              ),
            },
          ]}
        />
      </Container>
    </section>
  );
}
