import { shopConfig } from "@/lib/config";

/**
 * Bundle discount logic. Tiers come from `shopConfig.bundleDiscounts`
 * (admin-configurable in production):
 *   2 items → 5%, 3 items → 8%, 4+ items → 12%,
 *   full quiz bundle → `quizBundleDiscountPercent` (15%).
 */

export interface DiscountBreakdown {
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  total: number;
  label: string | null;
  /** The next tier the customer could unlock, for upsell messaging. */
  nextTier?: { itemsNeeded: number; percent: number };
}

export function bundleDiscountPercent(itemCount: number, isFullQuizBundle = false): number {
  if (isFullQuizBundle) return shopConfig.quizBundleDiscountPercent;
  let percent = 0;
  for (const tier of shopConfig.bundleDiscounts) {
    if (itemCount >= tier.minItems) percent = tier.percent;
  }
  return percent;
}

export function computeBundle(
  prices: number[],
  options: { isFullQuizBundle?: boolean } = {},
): DiscountBreakdown {
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  const percent = bundleDiscountPercent(prices.length, options.isFullQuizBundle);
  const discountAmount = Math.round((subtotal * percent) / 100);

  let nextTier: DiscountBreakdown["nextTier"];
  if (!options.isFullQuizBundle) {
    const next = shopConfig.bundleDiscounts.find((tier) => tier.minItems > prices.length);
    if (next) nextTier = { itemsNeeded: next.minItems - prices.length, percent: next.percent };
  }

  return {
    subtotal,
    discountPercent: percent,
    discountAmount,
    total: subtotal - discountAmount,
    label:
      percent === 0
        ? null
        : options.isFullQuizBundle
          ? `Teljes ajánlott csomag: −${percent}%`
          : `Csomagkedvezmény: −${percent}%`,
    nextTier,
  };
}

export function findCoupon(code: string) {
  return shopConfig.coupons.find(
    (coupon) => coupon.code.toLowerCase() === code.trim().toLowerCase(),
  );
}
