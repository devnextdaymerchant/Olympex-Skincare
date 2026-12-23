/**
 * Morning and evening routines shown on the homepage.
 * Each step points at a product slug in src/data/products.ts.
 */

export interface RoutineStep {
  step: number;
  label: string;
  note: string;
  productSlug: string;
}

export interface Routine {
  id: "morning" | "evening";
  title: string;
  headline: string;
  description: string;
  image: { src: string; alt: string };
  steps: RoutineStep[];
}

export const routines: Routine[] = [
  {
    id: "morning",
    title: "Morning",
    headline: "Four steps before you head out.",
    description:
      "Wash, drink in water, seal it, then shield it. Sunscreen is always the last thing on.",
    image: {
      src: "/images/products/routine-morning.webp",
      alt: "Pure Balance cleanser, Cloudburst serum, Barrier Repair moisturizer and Daily Veil SPF 50 in morning light.",
    },
    steps: [
      {
        step: 1,
        label: "Cleanse",
        note: "Rinse away the night.",
        productSlug: "pure-balance-gel-cleanser",
      },
      {
        step: 2,
        label: "Hydrate",
        note: "A few drops, pressed into damp skin.",
        productSlug: "cloudburst-hydrating-serum",
      },
      {
        step: 3,
        label: "Moisturize",
        note: "Lock the water in.",
        productSlug: "barrier-repair-moisturizer",
      },
      {
        step: 4,
        label: "Protect",
        note: "Broad-spectrum SPF 50, every morning.",
        productSlug: "daily-veil-spf-50",
      },
    ],
  },
  {
    id: "evening",
    title: "Evening",
    headline: "Four steps as the light goes.",
    description:
      "Rinse off the day, work on what bothers you, then give skin something soft to sleep in.",
    image: {
      src: "/images/products/routine-evening.webp",
      alt: "Pure Balance cleanser, Clarity serum, Barrier Repair moisturizer and Overnight Recovery Mask against a dark backdrop.",
    },
    steps: [
      {
        step: 1,
        label: "Cleanse",
        note: "Clear away the day's buildup.",
        productSlug: "pure-balance-gel-cleanser",
      },
      {
        step: 2,
        label: "Treat",
        note: "Work on tone and texture overnight.",
        productSlug: "clarity-renewal-serum",
      },
      {
        step: 3,
        label: "Moisturize",
        note: "Replenish the moisture barrier.",
        productSlug: "barrier-repair-moisturizer",
      },
      {
        step: 4,
        label: "Recover",
        note: "A few nights a week, in place of moisturizer.",
        productSlug: "overnight-recovery-mask",
      },
    ],
  },
];
