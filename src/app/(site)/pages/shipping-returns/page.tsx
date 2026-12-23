import type { Metadata } from "next";
import { InfoPage } from "@/components/ui/InfoPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Shipping rates, delivery times and the returns policy for Olympex Skincare orders.",
  alternates: { canonical: "/pages/shipping-returns" },
};

export default function ShippingReturnsPage() {
  const { freeThreshold, flatRate, handlingTime, deliveryTime, region, returnDays } = siteConfig.shipping;

  const email = (
    <a href={`mailto:${siteConfig.supportEmail}`} className="text-ink font-semibold underline underline-offset-4">
      {siteConfig.supportEmail}
    </a>
  );

  return (
    <InfoPage
      crumb="Shipping & returns"
      title="Shipping and returns"
      intro="What delivery costs, how long it takes and how to send something back."
      updated="Last updated December 2026"
      sections={[
        {
          heading: "Shipping",
          body: [
            `We ship within the ${region}. Standard shipping is free on orders over $${freeThreshold}; orders below that ship for a flat $${flatRate}.00.`,
            `${handlingTime}. You will receive tracking details by email once your order is on its way. Delivery typically takes ${deliveryTime}.`,
          ],
        },
        {
          heading: "Returns",
          body: [
            `You can return a product within ${returnDays} days of delivery. Unopened items are eligible for a full refund to your original payment method.`,
            <>To start a return, email {email} with your order number and we will send instructions.</>,
          ],
        },
        {
          heading: "Damaged or incorrect items",
          body: [
            "If something arrives damaged, or you receive the wrong item, tell us within 14 days with a photo and your order number and we will make it right.",
          ],
        },
        {
          heading: "Questions",
          body: [<>Write to {email}.</>],
        },
      ]}
    />
  );
}
