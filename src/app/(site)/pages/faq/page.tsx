import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqGroups } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Olympex Skincare products and routines, ordering, shipping and returns.",
  alternates: { canonical: "/pages/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        crumb="FAQ"
        title="Common questions"
        intro="Routines, ingredients, ordering and delivery, answered plainly."
      />
      <div className="panel bg-white">
        <div className="wrap grid gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
          <nav aria-label="Question categories" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:flex-col lg:items-start">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="bg-mist hover:bg-steel inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-12 lg:col-span-9">
            {faqGroups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
                <h2 id={`${group.id}-heading`} className="mb-4 text-xl">
                  {group.title}
                </h2>
                <Accordion
                  items={group.faqs.map((faq) => ({ id: faq.id, title: faq.question, content: faq.answer }))}
                />
              </section>
            ))}

            <div className="bg-mist rounded-card flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-lg font-semibold">Still stuck? Ask us directly.</p>
              <ButtonLink href="/pages/contact">
                Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
