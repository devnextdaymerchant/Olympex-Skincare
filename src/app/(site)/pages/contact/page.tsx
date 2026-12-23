import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Olympex Skincare about a product, a routine, an order or a return.",
  alternates: { canonical: "/pages/contact" },
};

const topics = [
  {
    title: "Products and routines",
    text: "Tell us your skin type and what you already use, and we will point you to a place to start.",
    subject: "Product question",
  },
  {
    title: "Orders and delivery",
    text: "Include your order number so we can find it quickly.",
    subject: "Order question",
  },
  {
    title: "Returns",
    text: `Unopened items can come back within ${siteConfig.shipping.returnDays} days. Send your order number and we will reply with instructions.`,
    subject: "Return request",
  },
];

export default function ContactPage() {
  const [user, domain] = siteConfig.supportEmail.split("@");

  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Contact us"
        intro="Questions about a formula, an order or building a routine all go to one inbox."
      />

      <div className="wrap grid gap-4 pt-12 sm:pt-16 lg:grid-cols-12">
        <div className="rounded-panel bg-mist flex flex-col justify-center p-7 sm:p-12 lg:col-span-7">
          <h2 className="text-lg font-semibold">Email us</h2>
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="font-display decoration-ink/25 hover:decoration-ink mt-5 text-2xl font-semibold underline underline-offset-8 [overflow-wrap:anywhere] sm:text-4xl"
          >
            {user}@
            <wbr />
            {domain}
          </a>
          <p className="mt-8 max-w-md text-muted">
            Nothing we send is medical advice. If you have a skin condition or a reaction, speak with a doctor or
            dermatologist.
          </p>
        </div>
        <div className="rounded-panel bg-steel relative min-h-[18rem] overflow-hidden lg:col-span-5 lg:min-h-[26rem]">
          <Image
            src="/images/brand/newsletter-banner.webp"
            alt="Soft leaf shadows across a pale grey wall."
            fill
            loading="eager"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <ul className="wrap grid gap-4 pt-4 md:grid-cols-3">
        {topics.map(({ title, text, subject }) => (
          <li key={title} className="border-line rounded-card flex flex-col border p-6 sm:p-8">
            <h2 className="text-xl">{title}</h2>
            <p className="text-muted mt-2 mb-5 leading-relaxed">{text}</p>
            <a
              href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(subject)}`}
              className="link mt-auto self-start"
            >
              Write about this
            </a>
          </li>
        ))}
      </ul>

      <div className="wrap flex flex-wrap gap-2.5 pt-8 pb-16 sm:pb-24">
        <ButtonLink href="/pages/faq" variant="secondary">
          Read the FAQ
        </ButtonLink>
        <ButtonLink href="/pages/shipping-returns" variant="secondary">
          Shipping &amp; returns
        </ButtonLink>
      </div>
    </>
  );
}
