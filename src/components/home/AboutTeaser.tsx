import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

const points = [
  "One clear job for every formula",
  "Ingredients listed on every product page",
  "A routine you can finish in four steps",
];

/** Who this is, in a sentence or two, beside a texture photograph. */
export function AboutTeaser() {
  return (
    <section aria-labelledby="about-heading" className="wrap grid gap-4 pb-16 sm:pb-20 lg:grid-cols-12 lg:pb-28">
      <div className="on-dark bg-onyx rounded-panel flex flex-col justify-center p-7 py-12 text-white sm:p-12 lg:col-span-7 lg:p-16">
        <h2 id="about-heading" className="display max-w-[16ch]">
          Short lists, not long promises
        </h2>
        <p className="mt-5 max-w-lg leading-relaxed text-white/70 sm:text-lg">
          We would rather show you a readable list than a miracle. Six products, each made to sit comfortably beside
          the others.
        </p>
        <ul className="mt-8 max-w-lg border-t border-white/12">
          {points.map((point) => (
            <li key={point} className="border-b border-white/12 py-3.5 font-medium">
              {point}
            </li>
          ))}
        </ul>
        <ButtonLink href="/pages/about" variant="light" className="mt-9 self-start">
          More about us
        </ButtonLink>
      </div>
      <div className="rounded-panel relative aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-auto">
        <Image
          src="/images/brand/brand-texture-editorial.webp"
          alt="Close-up of a white cream spread across a dark surface."
          fill
          sizes="(min-width: 1024px) 520px, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
