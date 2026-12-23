import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import {
  getIngredientBySlugs,
  ingredientGroups,
  ingredients,
  type IngredientGroup,
} from "@/data/ingredients";
import { getProductsByIngredient } from "@/data/products";
import { baseOpenGraph } from "@/lib/share";

const description =
  "A plain-language guide to the key ingredients in Olympex Skincare formulas: what each one does, and which products contain it.";

export const metadata: Metadata = {
  title: "Ingredients, Explained",
  description,
  alternates: { canonical: "/pages/ingredients" },
  openGraph: {
    ...baseOpenGraph,
    title: `Ingredients, Explained | ${siteConfig.shortName}`,
    description,
    url: "/pages/ingredients",
  },
};

interface GroupSection {
  id: IngredientGroup;
  title: string;
  tagline: string;
  description: string;
  image?: { src: string; alt: string };
  slugs: string[];
}

/** Groups shown on this page: one per ingredient.group, in display order. */
const order: IngredientGroup[] = ["hydration", "barrier", "renewal", "protection"];

const sections: GroupSection[] = order.map((id) => {
  const info = ingredientGroups.find((g) => g.id === id);
  const slugs = ingredients.filter((i) => i.group === id).map((i) => i.slug);
  if (info) {
    const { title, tagline, description, image } = info;
    return { id, title, tagline, description, image, slugs };
  }
  return {
    id,
    title: "Protection",
    tagline: "Every morning, last step.",
    description:
      "A mineral filter that sits on the skin to help protect it from UV light. The final Daily Veil SPF 50 formula and testing are still being confirmed.",
    slugs,
  };
});

export default function IngredientsPage() {
  return (
    <>
      <PageHeader
        crumb="Ingredients"
        title="Ingredients"
        intro={`${ingredients.length} key ingredients, what each one does, and where you will find it.`}
      >
        <nav aria-label="Ingredient groups" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-ink hover:bg-steel inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold transition-colors"
                >
                  {section.title}
                  <span className="bg-ink/8 rounded-md px-1.5 text-xs leading-5">{section.slugs.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="border-line border-b">
          <div className="wrap grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <h2 id={`${section.id}-heading`} className="display">
                  {section.title}
                </h2>
                <p className="font-display text-graphite mt-3 text-lg font-semibold">{section.tagline}</p>
                <p className="text-muted mt-3 max-w-md leading-relaxed">{section.description}</p>
                {section.image && (
                  <div className="rounded-card bg-steel relative mt-7 aspect-[4/3] overflow-hidden">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      fill
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <ul className="grid content-start gap-4 lg:col-span-7">
              {getIngredientBySlugs(section.slugs).map((ingredient) => (
                <li key={ingredient.slug} id={ingredient.slug} className="bg-mist rounded-card scroll-mt-28 p-6 sm:p-8">
                  <p className="text-muted text-xs font-medium">{ingredient.type}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl">{ingredient.name}</h3>
                    {ingredient.provisional && (
                      <span className="border-ink/15 text-muted rounded-lg border bg-white px-2.5 py-1 text-xs font-semibold">
                        Formula being confirmed
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-lg leading-snug font-semibold">{ingredient.summary}</p>
                  <p className="text-muted mt-3 max-w-[38rem] leading-relaxed">{ingredient.detail}</p>

                  <p className="text-muted mt-6 mb-3 text-sm font-semibold">Found in</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {getProductsByIngredient(ingredient.slug).map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:bg-steel flex items-center gap-3 rounded-2xl bg-white p-2 pr-4 transition-colors"
                        >
                          <span className="bg-steel relative block aspect-[4/5] w-11 shrink-0 overflow-hidden rounded-xl">
                            <Image src={product.image.src} alt="" fill sizes="44px" className="object-cover" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold">{product.name}</span>
                            <span className="text-muted block text-xs">{product.category}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="panel on-dark bg-onyx text-white">
        <div className="wrap panel-pad flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="title">See them in a formula</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">
              Ingredient information is educational and written without medical claims. Ingredient lists are
              provisional; the label on your pack is the final word.
            </p>
          </div>
          <ButtonLink href="/shop" variant="light" className="self-start">
            Shop skincare
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
