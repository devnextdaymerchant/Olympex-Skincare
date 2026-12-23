import type { Metadata } from "next";
import Image from "next/image";
import { RangeFeature } from "@/components/products/RangeFeature";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { baseOpenGraph } from "@/lib/share";

const description =
  "Olympex Skincare keeps things readable: one job per formula, every ingredient list on the page and a routine of four steps at most.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/pages/about" },
  openGraph: {
    ...baseOpenGraph,
    title: `About | ${siteConfig.shortName}`,
    description,
    url: "/pages/about",
  },
};

const anatomy = [
  { title: "Product name", text: "What you will call it, and what it is: serum, cleanser, moisturizer." },
  { title: "The leads", text: "The ingredients doing the work, named for you." },
  { title: "When to use", text: "Morning, evening or both, so you never have to guess." },
  { title: "Size", text: "In millilitres and fluid ounces." },
];

const rules = [
  {
    title: "One job each",
    text: "A formula that tries to do everything is hard to judge. Ours each take one job, so you can tell whether it is earning its place.",
  },
  {
    title: "Nothing to decode",
    text: "Plain language for what an ingredient does, and the full list for anyone who wants to check.",
  },
  {
    title: "Built to repeat",
    text: "Skin responds to what you do most days. A short routine you keep beats a long one you drop.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="About us"
        intro="Olympex Skincare is a small range with one job per formula and every ingredient named."
      />

      {/* Label anatomy */}
      <section aria-labelledby="anatomy-heading" className="wrap pt-12 sm:pt-16 lg:pt-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="rounded-panel relative aspect-square overflow-hidden">
            <Image
              src="/images/brand/about-editorial.webp"
              alt="A Olympex Skincare serum bottle on a glass ledge beside a smooth stone."
              fill
              quality={90}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 id="anatomy-heading" className="display">
              What we tell you
            </h2>
            <ol className="mt-8 border-t border-line">
              {anatomy.map((item) => (
                <li key={item.title} className="border-b border-line py-4">
                  <span className="block font-semibold">{item.title}</span>
                  <span className="mt-1 block text-muted">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Three rules */}
      <section aria-labelledby="rules-heading" className="panel bg-white">
        <div className="wrap panel-pad">
          <h2 id="rules-heading" className="display mb-9">
            Three rules
          </h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {rules.map((rule) => (
              <li key={rule.title} className="bg-mist rounded-card p-7">
                <h3 className="text-xl">{rule.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{rule.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The range */}
      <section aria-labelledby="range-heading" className="wrap pb-16 sm:pb-24">
        <RangeFeature>
          <div>
            <h2 id="range-heading" className="title">
              {siteConfig.tagline}
            </h2>
            <p className="lede mt-4">
              A gel cleanser, two serums, a barrier moisturizer, SPF 50 and an overnight mask. That is the whole
              range, and it is enough for a complete day.
            </p>
          </div>
          <ButtonLink href="/shop">
            Shop the range
          </ButtonLink>
        </RangeFeature>
      </section>
    </>
  );
}
