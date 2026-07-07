import type { CategorySlug } from "@/types/product";

/**
 * Store-level configuration. In production these values live in the database
 * and are managed from the admin dashboard; the shape is kept flat so it can
 * be serialized 1:1 into a `StoreSettings` table.
 */
export const shopConfig = {
  name: "Velvet Intim Wellness",
  shortName: "Velvet",
  domain: "velvetintim.hu",
  supportEmail: "hello@velvetintim.hu",

  currency: "HUF",

  shipping: {
    /** Free shipping above this amount (HUF). Admin-configurable. */
    freeShippingThreshold: 19900,
    methods: [
      { id: "home", name: "Házhozszállítás (GLS/MPL)", price: 1990, eta: "1–3 munkanap" },
      { id: "locker", name: "Csomagautomata (Foxpost/GLS)", price: 1290, eta: "1–3 munkanap" },
      { id: "pickup", name: "Átvételi pont", price: 990, eta: "2–4 munkanap" },
    ],
    /** Every order ships in neutral packaging – non-negotiable default. */
    discreetByDefault: true,
    senderName: "VW Logisztika Kft.", // neutral sender, no reference to the shop
  },

  /**
   * Bundle discount tiers. Managed from the admin dashboard in production.
   * `minItems` → discount percentage.
   */
  bundleDiscounts: [
    { minItems: 2, percent: 5 },
    { minItems: 3, percent: 8 },
    { minItems: 4, percent: 12 },
  ],
  /** Extra tier when the customer buys the full quiz-recommended bundle. */
  quizBundleDiscountPercent: 15,

  /** Demo coupon codes; production reads these from the DB. */
  coupons: [
    { code: "UDVOZLET10", percent: 10, description: "10% kedvezmény az első rendelésre" },
    { code: "DISZKRET5", percent: 5, description: "5% kedvezmény" },
  ],

  /**
   * Sensitive categories are hidden storewide until an admin explicitly
   * enables them after confirming the products are legally sellable in
   * Hungary and the EU (e.g. aroma/party products).
   */
  sensitiveCategories: {
    disabled: ["party-aroma"] as CategorySlug[],
  },

  newsletterDiscountPercent: 10,
} as const;

export type ShippingMethodId = (typeof shopConfig.shipping.methods)[number]["id"];

/** True when a category is currently disabled by admin compliance settings. */
export function isCategoryDisabled(slug: CategorySlug): boolean {
  return (shopConfig.sensitiveCategories.disabled as readonly CategorySlug[]).includes(slug);
}

export function formatPrice(huf: number): string {
  return `${new Intl.NumberFormat("hu-HU").format(Math.round(huf))} Ft`;
}
