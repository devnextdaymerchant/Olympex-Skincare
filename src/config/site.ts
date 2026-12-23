/**
 * Central site configuration for Olympex Skincare.
 * Anything brand-, shipping- or link-related that may change later lives here.
 */

export const siteConfig = {
  name: "Olympex Skincare",
  shortName: "Olympex Skincare",
  domain: "olympexskincare.store",
  url: "https://olympexskincare.store",
  tagline: "Six formulas. Nothing hidden.",
  supportingLine: "A cleanser, two serums, a moisturizer, SPF 50 and an overnight mask, with every ingredient listed.",
  description:
    "Olympex Skincare makes six everyday formulas: a gel cleanser, two serums, a barrier cream, SPF 50 and an overnight mask, each with its full ingredient list on the page.",
  locale: "en_US",
  currency: "USD",
  supportEmail: "support@olympexskincare.store",

  /**
   * Search engines are kept out until launch. Set to true to allow indexing: this one
   * switch controls the robots meta tag, the X-Robots-Tag header and the sitemap.
   */
  indexable: false,

  /** Shipping rules used by the cart and shown on the policy pages. */
  shipping: {
    freeThreshold: 50,
    flatRate: 5,
    handlingTime: "Ships within 1–2 business days",
    deliveryTime: "3–5 business days after dispatch",
    region: "United States",
    returnDays: 30,
  },

  /** Hard limit for a single cart line. */
  maxQuantityPerLine: 10,

  /** Messages in the strip above the header. */
  announcements: [
    { icon: "truck", text: "Free U.S. shipping on orders over $50", href: "/pages/shipping-returns" },
    { icon: "box", text: "Ships within 1–2 business days", href: "" },
    { icon: "return", text: "30-day returns on unopened items", href: "/pages/shipping-returns" },
  ],

  /** Primary navigation (desktop + mobile). */
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Routines", href: "/#routine" },
    { label: "Ingredients", href: "/pages/ingredients" },
    { label: "About", href: "/pages/about" },
    { label: "FAQ", href: "/pages/faq" },
    { label: "Contact", href: "/pages/contact" },
  ],

  /** Shop sub-navigation, used by the mobile menu and footer. */
  shopLinks: [
    { label: "All skincare", href: "/shop" },
    { label: "Cleansers", href: "/shop?category=cleansers" },
    { label: "Serums", href: "/shop?category=serums" },
    { label: "Moisturizers", href: "/shop?category=moisturizers" },
    { label: "Sunscreen", href: "/shop?category=sunscreen" },
    { label: "Treatments", href: "/shop?category=treatments" },
  ],

  companyLinks: [
    { label: "About us", href: "/pages/about" },
    { label: "Ingredients", href: "/pages/ingredients" },
    { label: "Contact us", href: "/pages/contact" },
  ],

  supportLinks: [
    { label: "FAQ", href: "/pages/faq" },
    { label: "Shipping & returns", href: "/pages/shipping-returns" },
    { label: "Your bag", href: "/cart" },
  ],

  legalLinks: [
    { label: "Privacy policy", href: "/pages/privacy-policy" },
    { label: "Terms of service", href: "/pages/terms" },
  ],

  /** Add `{ label, href }` entries once real profiles exist. Nothing is shown while this is empty. */
  social: [] as { label: string; href: string }[],
} as const;

export type SiteConfig = typeof siteConfig;
