import Image from "next/image";
import Link from "next/link";
import { TextLink } from "@/components/ui/Button";
import { getIngredientBySlugs, ingredientGroups } from "@/data/ingredients";
import { cn } from "@/lib/utils";

/** The ingredient families, one photograph each. */
export function IngredientCards() {
  return (
    <section aria-labelledby="ingredients-heading" className="panel bg-white">
      <div className="wrap panel-pad">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="ingredients-heading" className="display max-w-[18ch]">
              Key ingredients
            </h2>
          </div>
          <div className="max-w-md">
            <p className="lede">Every product page names what is inside and what each key ingredient is there to do.</p>
            <TextLink href="/pages/ingredients" className="mt-3">
              Open the ingredient guide
            </TextLink>
          </div>
        </div>

        <ul
          className={cn(
            "mt-10 grid gap-4 sm:grid-cols-2",
            ingredientGroups.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {ingredientGroups.map((group) => (
            <li key={group.id} className="bg-mist rounded-card flex flex-col overflow-hidden">
              <Link href="/pages/ingredients" tabIndex={-1} aria-hidden className="group relative block aspect-[4/3] overflow-hidden">
                <Image
                  src={group.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl">{group.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{group.description}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {getIngredientBySlugs(group.ingredientSlugs).map((ingredient) => (
                    <li key={ingredient.slug}>
                      <Link
                        href={`/pages/ingredients#${ingredient.slug}`}
                        className="hover:bg-steel inline-flex min-h-9 items-center rounded-full bg-white px-3 text-[0.8rem] font-medium transition-colors"
                      >
                        {ingredient.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
