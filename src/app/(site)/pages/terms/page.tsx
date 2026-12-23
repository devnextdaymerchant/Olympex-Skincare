import type { Metadata } from "next";
import { InfoPage } from "@/components/ui/InfoPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you use the ${siteConfig.shortName} website.`,
  alternates: { canonical: "/pages/terms" },
};

export default function TermsPage() {
  return (
    <InfoPage
      crumb="Terms of service"
      title="Terms of service"
      intro={`The terms that apply when you use ${siteConfig.domain}.`}
      updated="Last updated December 2026"
      sections={[
        {
          heading: "Using the site",
          body: [
            "By using this website you agree to these terms. Please use it lawfully, and do not try to disrupt it, gain access you have not been given, or copy its content or design for commercial use without permission.",
          ],
        },
        {
          heading: "Product information",
          body: [
            "We describe our products as accurately as we can. Ingredient lists shown online are provisional, and the label on your pack is the final word.",
            "Nothing on this site is medical advice. Results vary from person to person. Patch test new products, stop using anything that irritates your skin, and speak with a doctor or dermatologist if you have a condition or a concern.",
          ],
        },
        {
          heading: "Prices and ordering",
          body: [
            "Prices are shown in U.S. dollars. Shipping is estimated in your bag. Online checkout on this storefront is not open yet, so adding something to your bag does not place an order or reserve stock.",
          ],
        },
        {
          heading: "Content and trademarks",
          body: [
            `The ${siteConfig.name} name, logo, text and images belong to ${siteConfig.name} or are used with permission.`,
          ],
        },
        {
          heading: "Changes and contact",
          body: [
            "We may update these terms. The date above shows the latest version.",
            <>
              Questions go to{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-ink font-semibold underline underline-offset-4"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </>,
          ],
        },
      ]}
    />
  );
}
