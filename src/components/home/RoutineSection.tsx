import { RoutineTabs, type RoutineView } from "@/components/home/RoutineTabs";
import { getProductBySlug } from "@/data/products";
import { routines } from "@/data/routines";

/** Resolves routine steps into product data on the server, then hands off to the tabs. */
export function RoutineSection() {
  const views: RoutineView[] = routines.map((routine) => {
    const steps = routine.steps.flatMap((step) => {
      const product = getProductBySlug(step.productSlug);
      if (!product) return [];
      const { slug, name, price, image } = product;
      return [{ step: step.step, label: step.label, note: step.note, product: { slug, name, price, image } }];
    });

    // Total counts each unique product once, matching "add routine to bag".
    const unique = new Map(steps.map((s) => [s.product.slug, s.product.price]));
    const total = Array.from(unique.values()).reduce((sum, price) => sum + price, 0);

    return {
      id: routine.id,
      title: routine.title,
      headline: routine.headline,
      description: routine.description,
      image: routine.image,
      total,
      steps,
    };
  });

  return (
    <section id="routine" aria-labelledby="routine-heading" className="panel bg-mist">
      <div className="wrap panel-pad">
        <h2 id="routine-heading" className="display mb-8 sm:mb-10">
          Morning and evening routines
        </h2>
        <RoutineTabs routines={views} />
      </div>
    </section>
  );
}
