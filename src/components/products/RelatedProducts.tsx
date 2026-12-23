import { ProductGrid } from "@/components/products/ProductGrid";
import { TextLink } from "@/components/ui/Button";
import { getRelatedProducts } from "@/data/products";

export function RelatedProducts({ slug }: { slug: string }) {
  const related = getRelatedProducts(slug, 4);

  return (
    <section aria-labelledby="related-heading" className="border-line border-t">
      <div className="wrap panel-pad">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <h2 id="related-heading" className="title">
            Pairs well with
          </h2>
          <TextLink href="/shop">Shop all skincare</TextLink>
        </div>
        <ProductGrid products={related} />
      </div>
    </section>
  );
}
