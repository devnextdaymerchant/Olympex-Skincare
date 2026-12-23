/** Questions and answers shown on the homepage and the FAQ page. */
import { siteConfig } from "@/config/site";

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  faqs: Faq[];
}

const { freeThreshold, flatRate, handlingTime, deliveryTime, region, returnDays } =
  siteConfig.shipping;

export const faqGroups: FaqGroup[] = [
  {
    id: "routine",
    title: "Products & routine",
    faqs: [
      {
        id: "start",
        question: "I'm new to all this. Where do I begin?",
        answer:
          "With three: Pure Balance Gel Cleanser, Barrier Repair Moisturizer and, every morning, Daily Veil SPF 50. Once that is a habit, add Cloudburst Hydrating Serum, then an evening treatment if you want one.",
      },
      {
        id: "skin-type",
        question: "How do I know what will suit my skin?",
        answer:
          "Each product page names the skin types it is designed for, its key ingredients and its full ingredient list. If you have a skin condition or a concern, please speak with a dermatologist first.",
      },
      {
        id: "layering",
        question: "What order do the products go on?",
        answer:
          "Cleanser, then serum, then moisturizer. In the morning, sunscreen goes on last. Bring in one new product at a time and patch test it before it goes on your face.",
      },
      {
        id: "mask",
        question: "Can I use the mask and the moisturizer on the same night?",
        answer:
          "You do not need to. On mask nights, use Overnight Recovery Mask in place of your moisturizer, two or three evenings a week or as your skin needs.",
      },
      {
        id: "ingredients",
        question: "Are the ingredient lists final?",
        answer:
          "The lists on this site are provisional. The label on your pack is the final word, so please read it before first use.",
      },
    ],
  },
  {
    id: "ordering",
    title: "Ordering",
    faqs: [
      {
        id: "checkout",
        question: "Can I order online today?",
        answer: `Online checkout isn't open yet. You can fill a bag, which stays saved in your browser, and send it to us at ${siteConfig.supportEmail} to ask about ordering.`,
      },
      {
        id: "account",
        question: "Do I need an account?",
        answer:
          "No. There are no accounts on this site. Your bag lives in your own browser, and nothing is sent to us until you email it.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Shipping & returns",
    faqs: [
      {
        id: "cost",
        question: "What does shipping cost?",
        answer: `Standard shipping is free on orders over $${freeThreshold}. Below that it is a flat $${flatRate}. We ship within the ${region}.`,
      },
      {
        id: "dispatch",
        question: "How soon will my order arrive?",
        answer: `${handlingTime}. Delivery typically takes ${deliveryTime}.`,
      },
      {
        id: "returns",
        question: "Can I send something back?",
        answer: `Yes. Unopened items can be returned within ${returnDays} days of delivery. Write to us with your order number to start.`,
      },
    ],
  },
];

/** The handful shown on the homepage. */
export const homeFaqs: Faq[] = faqGroups
  .flatMap((group) => group.faqs)
  .filter((faq) => ["start", "skin-type", "layering", "cost", "returns"].includes(faq.id));
