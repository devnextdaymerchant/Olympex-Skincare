import { siteConfig } from "@/config/site";

const { freeThreshold, flatRate, region, deliveryTime, returnDays } = siteConfig.shipping;

const items = [
  {
    title: `Free shipping over $${freeThreshold}`,
    text: `Within the ${region}, or a flat $${flatRate} below that.`,
  },
  {
    title: "Out in 1–2 business days",
    text: `Delivery typically takes ${deliveryTime}.`,
  },
  {
    title: `${returnDays}-day returns`,
    text: "Send back unopened items for a refund.",
  },
  {
    title: "Straight answers",
    text: "Write to us about a product, a routine or an order.",
  },
];

/** Four facts about ordering, directly under the hero. */
export function Assurances() {
  return (
    <section aria-label="Ordering from us" className="border-line border-b">
      <ul className="wrap lg:divide-line grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4 lg:gap-0 lg:divide-x">
        {items.map(({ title, text }) => (
          <li key={title} className="lg:px-7 lg:first:pl-0 lg:last:pr-0">
            <span className="block text-[0.95rem] font-semibold">{title}</span>
            <span className="text-muted mt-1 block text-sm leading-snug">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
