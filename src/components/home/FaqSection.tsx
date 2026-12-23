import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { homeFaqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="panel bg-mist">
      <div className="wrap panel-pad grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="faq-heading" className="display">
            Common questions
          </h2>
          <p className="lede mt-5">Quick answers about routines, ingredients and orders.</p>
          <ButtonLink href="/pages/faq" variant="secondary" className="mt-7">
            See all questions
          </ButtonLink>
        </div>
        <Accordion
          className="lg:col-span-7"
          name="home-faq"
          items={homeFaqs.map((faq) => ({ id: faq.id, title: faq.question, content: faq.answer }))}
        />
      </div>
    </section>
  );
}
