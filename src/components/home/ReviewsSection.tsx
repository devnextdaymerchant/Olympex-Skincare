import Link from "next/link";
import { Star } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { reviews } from "@/data/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={i < rating ? "fill-graphite text-graphite size-4" : "text-ink/25 size-4"} />
      ))}
    </span>
  );
}

/** Real customer reviews from src/data/reviews.ts. Renders nothing while there are none. */
export function ReviewsSection() {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="reviews-heading" className="panel bg-white">
      <div className="wrap panel-pad">
        <h2 id="reviews-heading" className="display mb-8">
          From customers
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {reviews.map((review) => {
            const product = getProductBySlug(review.productSlug);
            return (
              <li key={review.id} className="bg-mist rounded-card flex flex-col justify-between p-7">
                <div>
                  <Stars rating={review.rating} />
                  <h3 className="mt-5 text-xl">{review.title}</h3>
                  <p className="text-muted mt-3 leading-relaxed">{review.body}</p>
                </div>
                <p className="text-muted mt-6 text-sm font-semibold">
                  {review.author}
                  {product && (
                    <>
                      {" · "}
                      <Link href={`/products/${product.slug}`} className="text-ink underline underline-offset-4">
                        {product.name}
                      </Link>
                    </>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
