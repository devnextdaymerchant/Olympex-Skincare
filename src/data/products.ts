/**
 * Centralised product catalogue. Everything on the site reads from here.
 *
 * The ingredient lists are provisional and are labelled as such on each product
 * page. Replace them with the lists printed on the final packs.
 */

export type ProductCategory =
  | "Cleanser"
  | "Serum"
  | "Moisturizer"
  | "Treatment Serum"
  | "Sunscreen"
  | "Treatment";

/** Shop filter ids (a product can belong to more than one). */
export type ProductFilter =
  | "cleansers"
  | "serums"
  | "moisturizers"
  | "sunscreen"
  | "treatments";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  filters: ProductFilter[];
  /** Price in whole US dollars. */
  price: number;
  size: string;
  shortDescription: string;
  description: string[];
  /** Slugs from src/data/ingredients.ts. */
  keyIngredients: string[];
  /** Full ingredient list (INCI-style). Provisional until confirmed. */
  fullIngredients: string[];
  /** Shown beneath the full ingredient list. */
  ingredientsNote: string;
  skinTypes: string[];
  usage: string;
  directions: string[];
  benefits: string[];
  /** Main image: used on listings, cards and as the first gallery image. */
  image: ProductImage;
  /** Additional gallery images shown after the main image. */
  gallery: ProductImage[];
  featured: boolean;
  badges?: string[];
}

const IMG = "/images/products";

function productImages(
  prefix: string,
  name: string,
): { image: ProductImage; gallery: ProductImage[] } {
  return {
    image: {
      src: `${IMG}/${prefix}-main.webp`,
      alt: `Olympex Skincare ${name} on a pale grey studio backdrop`,
    },
    gallery: [
      {
        src: `${IMG}/${prefix}-texture.webp`,
        alt: `Swatch showing the texture of ${name}`,
      },
    ],
  };
}

const PROVISIONAL_NOTE =
  "Provisional ingredient list. The label on your pack is the final word, so check it before use, especially if you have sensitivities.";

export const products: Product[] = [
  {
    id: "oly-001",
    name: "Pure Balance Gel Cleanser",
    slug: "pure-balance-gel-cleanser",
    category: "Cleanser",
    filters: ["cleansers"],
    price: 24,
    size: "150 ml",
    shortDescription:
      "A clear, soft-lathering gel that washes the day away and leaves skin calm, never tight.",
    description: [
      "Think of it as the rinse after a swim in cold, clear water. Pure Balance lathers lightly, lifts off sunscreen, sweat and the grime of the day, then rinses without a film.",
      "Glycerin and panthenol keep skin comfortable while you wash, and aloe leaf juice gives the gel its fresh, water-light feel. It is the first step of both routines.",
    ],
    keyIngredients: ["glycerin", "panthenol", "aloe-vera"],
    fullIngredients: [
      "Water (Aqua)",
      "Glycerin",
      "Cocamidopropyl Betaine",
      "Decyl Glucoside",
      "Sodium Cocoyl Glycinate",
      "Panthenol",
      "Aloe Barbadensis Leaf Juice",
      "Xanthan Gum",
      "Citric Acid",
      "Sodium Benzoate",
      "Potassium Sorbate",
    ],
    ingredientsNote: PROVISIONAL_NOTE,
    skinTypes: ["Normal", "Combination", "Oily"],
    usage: "Morning and evening.",
    directions: [
      "Wet your face with lukewarm water.",
      "Massage one to two pumps over damp skin for 30 seconds, avoiding the eye area.",
      "Rinse thoroughly and pat dry. Follow with your serum and moisturizer.",
    ],
    benefits: [
      "Washes clean without the tight feeling",
      "Light lather that rinses away fully",
      "Gentle enough for twice a day",
    ],
    ...productImages("pure-balance-cleanser", "Pure Balance Gel Cleanser"),
    featured: true,
    badges: ["Daily essential"],
  },
  {
    id: "oly-002",
    name: "Cloudburst Hydrating Serum",
    slug: "cloudburst-hydrating-serum",
    category: "Serum",
    filters: ["serums"],
    price: 38,
    size: "30 ml",
    shortDescription:
      "A water-clear serum that sinks in fast and leaves skin feeling plump, smooth and awake.",
    description: [
      "Cloudburst is hydration you can barely feel going on. Hyaluronic acid draws water to the surface of the skin, and the serum disappears before you have put the cap back on.",
      "Glycerin and panthenol help that water stay put, so skin feels full instead of coated. It suits every skin type and layers quietly under cream and sunscreen.",
    ],
    keyIngredients: ["hyaluronic-acid", "glycerin", "panthenol"],
    fullIngredients: [
      "Water (Aqua)",
      "Glycerin",
      "Propanediol",
      "Sodium Hyaluronate (Hyaluronic Acid)",
      "Panthenol",
      "Betaine",
      "Xanthan Gum",
      "Citric Acid",
      "Sodium Benzoate",
      "Potassium Sorbate",
    ],
    ingredientsNote: PROVISIONAL_NOTE,
    skinTypes: ["All skin types"],
    usage: "Morning and evening.",
    directions: [
      "After cleansing, place two to three drops in your palm.",
      "Press gently into face and neck while skin is still slightly damp.",
      "Follow with moisturizer, and sunscreen in the morning.",
    ],
    benefits: [
      "Skin feels fuller and smoother",
      "Absorbs in seconds, no stickiness",
      "Sits well under every other step",
    ],
    ...productImages("cloudburst-serum", "Cloudburst Hydrating Serum"),
    featured: true,
    badges: ["New"],
  },
  {
    id: "oly-003",
    name: "Barrier Repair Moisturizer",
    slug: "barrier-repair-moisturizer",
    category: "Moisturizer",
    filters: ["moisturizers"],
    price: 34,
    size: "50 ml",
    shortDescription:
      "A cushiony daily cream that supports the skin barrier and holds moisture in through wind and dry air.",
    description: [
      "Cold mornings, indoor heating and winter wind all ask a lot of skin. This cream melts in and replaces what feels missing: ceramides like the ones skin already makes, and squalane to soften and seal.",
      "Niacinamide helps skin look more even with steady use. Rich enough for January, light enough to wear under sunscreen in July.",
    ],
    keyIngredients: ["ceramides", "squalane", "niacinamide"],
    fullIngredients: [
      "Water (Aqua)",
      "Squalane",
      "Glycerin",
      "Niacinamide",
      "Caprylic/Capric Triglyceride",
      "Cetearyl Alcohol",
      "Glyceryl Stearate",
      "Ceramide NP",
      "Ceramide AP",
      "Ceramide EOP",
      "Cholesterol",
      "Phytosphingosine",
      "Xanthan Gum",
      "Phenoxyethanol",
      "Ethylhexylglycerin",
    ],
    ingredientsNote: PROVISIONAL_NOTE,
    skinTypes: ["Dry", "Normal", "Combination"],
    usage: "Morning and evening.",
    directions: [
      "Apply a pea-sized amount to the face and neck after serum.",
      "Smooth in using upward motions until absorbed.",
      "Use in the morning before sunscreen, and again in the evening.",
    ],
    benefits: [
      "Helps support the skin barrier",
      "Keeps skin comfortable all day",
      "No pilling under sunscreen or makeup",
    ],
    ...productImages("barrier-repair-moisturizer", "Barrier Repair Moisturizer"),
    featured: true,
  },
  {
    id: "oly-004",
    name: "Clarity Renewal Serum",
    slug: "clarity-renewal-serum",
    category: "Treatment Serum",
    filters: ["serums", "treatments"],
    price: 42,
    size: "30 ml",
    shortDescription:
      "An evening serum that works on the look of uneven tone, shine and rough texture.",
    description: [
      "Clarity is for evenings when you want your routine to do a little more. Niacinamide leads, with zinc PCA alongside to help keep the look of oil and shine in check.",
      "Panthenol keeps it easy on the skin. The reward comes from repetition: used steadily, tone looks more even and texture more refined.",
    ],
    keyIngredients: ["niacinamide", "zinc-pca", "panthenol"],
    fullIngredients: [
      "Water (Aqua)",
      "Niacinamide",
      "Propanediol",
      "Glycerin",
      "Zinc PCA",
      "Panthenol",
      "Xanthan Gum",
      "Citric Acid",
      "Phenoxyethanol",
      "Ethylhexylglycerin",
    ],
    ingredientsNote: PROVISIONAL_NOTE,
    skinTypes: ["Combination", "Oily", "Normal"],
    usage: "Evening.",
    directions: [
      "After cleansing, apply two to three drops to the whole face.",
      "Smooth over skin and allow to absorb for a minute.",
      "Follow with moisturizer. Use in the evening only.",
    ],
    benefits: [
      "Helps tone look more even",
      "Smooths the look of texture",
      "Keeps the look of shine in check",
    ],
    ...productImages("clarity-renewal-serum", "Clarity Renewal Serum"),
    featured: false,
    badges: ["Targeted"],
  },
  {
    id: "oly-005",
    name: "Daily Veil SPF 50",
    slug: "daily-veil-spf-50",
    category: "Sunscreen",
    filters: ["sunscreen"],
    price: 29,
    size: "50 ml",
    shortDescription:
      "A light everyday sunscreen designed for broad-spectrum SPF 50, made to wear under makeup.",
    description: [
      "Daily Veil is the last step of the morning, whether the day is outdoors or behind a desk. It is designed for broad-spectrum SPF 50 protection with a weight you will not mind wearing daily.",
      "The formula is built around a mineral UV filter. Final ingredients, SPF testing and labelling are still being confirmed, so check the pack before you rely on it for sun protection.",
    ],
    keyIngredients: ["zinc-oxide", "glycerin", "squalane"],
    fullIngredients: [
      "Zinc Oxide",
      "Water (Aqua)",
      "Caprylic/Capric Triglyceride",
      "Squalane",
      "Glycerin",
      "Polyglyceryl-3 Polyricinoleate",
      "Cetearyl Alcohol",
      "Tocopherol",
      "Xanthan Gum",
      "Phenoxyethanol",
    ],
    ingredientsNote:
      "Provisional ingredient list. The final formula and broad-spectrum SPF 50 testing are still being confirmed; the label on your pack is the final word.",
    skinTypes: ["All skin types"],
    usage: "Morning; reapply as directed.",
    directions: [
      "Apply generously as the last step of your morning routine, 15 minutes before sun exposure.",
      "Use about two finger-lengths for the face and neck.",
      "Reapply at least every two hours, and after swimming or sweating.",
    ],
    benefits: [
      "Designed for broad-spectrum SPF 50 protection",
      "Lightweight texture for daily wear",
      "Sits comfortably under makeup",
    ],
    ...productImages("daily-veil-spf", "Daily Veil SPF 50"),
    featured: true,
    badges: ["SPF 50"],
  },
  {
    id: "oly-006",
    name: "Overnight Recovery Mask",
    slug: "overnight-recovery-mask",
    category: "Treatment",
    filters: ["treatments"],
    price: 36,
    size: "60 ml",
    shortDescription:
      "A rich leave-on mask for the nights skin feels spent, so it wakes up soft and comfortable.",
    description: [
      "Some days end with skin that feels wind-worn and flat. This thick, cushioning mask stays on overnight: squalane and ceramides soften and support the barrier while glycerin holds water in as you sleep.",
      "Swap it for your moisturizer two or three evenings a week, or whenever skin asks for more.",
    ],
    keyIngredients: ["squalane", "glycerin", "ceramides"],
    fullIngredients: [
      "Water (Aqua)",
      "Squalane",
      "Glycerin",
      "Caprylic/Capric Triglyceride",
      "Cetearyl Alcohol",
      "Glyceryl Stearate",
      "Ceramide NP",
      "Ceramide AP",
      "Ceramide EOP",
      "Cholesterol",
      "Tocopherol",
      "Xanthan Gum",
      "Phenoxyethanol",
      "Ethylhexylglycerin",
    ],
    ingredientsNote: PROVISIONAL_NOTE,
    skinTypes: ["Dry", "Normal"],
    usage: "Evening.",
    directions: [
      "After cleansing and serum, apply an even layer to face and neck.",
      "Leave on overnight and rinse off in the morning if desired.",
      "Use two to three evenings a week, or as your skin needs.",
    ],
    benefits: [
      "Leaves skin nourished by morning",
      "Rich yet non-greasy overnight comfort",
      "Supports a dry or tired-looking complexion",
    ],
    ...productImages("overnight-recovery-mask", "Overnight Recovery Mask"),
    featured: false,
    badges: ["Overnight"],
  },
];

/* -------------------------------------------------------------------------- */
/* Selectors                                                                   */
/* -------------------------------------------------------------------------- */

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

/** Every product that lists the given ingredient slug as a key ingredient. */
export function getProductsByIngredient(ingredientSlug: string): Product[] {
  return products.filter((p) => p.keyIngredients.includes(ingredientSlug));
}

/**
 * Related products: others ranked by shared skin types and ingredients,
 * so complementary formulas surface first.
 */
export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);

  return products
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const sharedSkin = p.skinTypes.filter((t) => current.skinTypes.includes(t)).length;
      const sharedIngredients = p.keyIngredients.filter((i) =>
        current.keyIngredients.includes(i),
      ).length;
      const differentCategory = p.category !== current.category ? 2 : 0;
      return { p, score: sharedSkin + sharedIngredients + differentCategory };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

export const shopFilters: { id: "all" | ProductFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cleansers", label: "Cleansers" },
  { id: "serums", label: "Serums" },
  { id: "moisturizers", label: "Moisturizers" },
  { id: "sunscreen", label: "Sunscreen" },
  { id: "treatments", label: "Treatments" },
];
