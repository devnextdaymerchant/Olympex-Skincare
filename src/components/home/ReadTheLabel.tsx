import { TextLink } from "@/components/ui/Button";
import { getIngredientBySlugs } from "@/data/ingredients";
import { getProductBySlug } from "@/data/products";

const steps = [
  { title: "Find the job", text: "Start with what the product is for: cleanse, hydrate, treat or protect." },
  { title: "Meet the leads", text: "Read the key ingredients and what each one is there to do." },
  { title: "Check the full list", text: "Scan everything else, especially if you know your sensitivities." },
  { title: "Confirm on your pack", text: "The label in your hand is the final word. Read it before first use." },
];

/** A four-step walkthrough beside an example ingredient card. */
export function ReadTheLabel() {
  const product = getProductBySlug("barrier-repair-moisturizer");
  if (!product) return null;

  const rows = [
    ["Category", product.category],
    ["Size", product.size],
    ["When", product.usage],
    ["Skin types", product.skinTypes.join(", ")],
    [
      "Key ingredients",
      getIngredientBySlugs(product.keyIngredients)
        .map((i) => i.name)
        .join(", "),
    ],
  ];

  return (
    <section aria-labelledby="label-heading" className="panel bg-white">
      <div className="wrap panel-pad grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="label-heading" className="display">
            Before you buy
          </h2>
          <p className="text-muted mt-4 max-w-md sm:text-lg">Four quick checks before anything new goes on your face.</p>
          <ol className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {steps.map((step) => (
              <li key={step.title} className="bg-mist rounded-card p-5">
                <span className="block font-semibold">{step.title}</span>
                <span className="mt-1.5 block text-sm text-muted leading-relaxed">{step.text}</span>
              </li>
            ))}
          </ol>
          <TextLink href="/pages/ingredients" className="mt-6">
            Open the ingredient guide
          </TextLink>
        </div>

        <div className="border-line rounded-panel self-center border bg-white p-6 shadow-[0_2.5rem_5rem_-3rem_rgb(11_12_15/0.35)] sm:p-9">
          <h3 className="text-2xl">{product.name}</h3>
          <dl className="border-ink mt-5 border-t">
            {rows.map(([term, value]) => (
              <div key={term} className="border-line flex items-baseline justify-between gap-5 border-b py-3">
                <dt className="text-muted shrink-0 text-sm">{term}</dt>
                <dd className="text-right text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-muted mt-5 text-sm leading-loose">
            <span className="text-ink font-semibold">Full list: </span>
            {product.fullIngredients.join(", ")}.
          </p>
          <p className="text-muted mt-3 text-xs leading-relaxed">{product.ingredientsNote}</p>
          <TextLink href={`/products/${product.slug}`} className="mt-4">
            Open the product page
          </TextLink>
        </div>
      </div>
    </section>
  );
}
