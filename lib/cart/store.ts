"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";
import { bundleDiscountPercent, findCoupon } from "@/lib/discounts/bundle";
import { shopConfig } from "@/lib/config";

export interface CartLine {
  slug: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  category: Product["category"];
  /** Lines added together from a quiz bundle share a bundleId. */
  bundleId?: string;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  couponCode: string | null;
  /** True when the full quiz-recommended bundle was added in one action. */
  hasFullQuizBundle: boolean;

  open: () => void;
  close: () => void;
  addProduct: (product: Product, quantity?: number) => void;
  addBundle: (products: Product[], options?: { fullQuizBundle?: boolean }) => void;
  removeLine: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  clearCoupon: () => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      couponCode: null,
      hasFullQuizBundle: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),

      addProduct: (product, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((line) => line.slug === product.slug);
          const lines = existing
            ? state.lines.map((line) =>
                line.slug === product.slug
                  ? { ...line, quantity: line.quantity + quantity }
                  : line,
              )
            : [
                ...state.lines,
                {
                  slug: product.slug,
                  name: product.name,
                  brand: product.brand,
                  price: product.price,
                  quantity,
                  category: product.category,
                },
              ];
          return { lines, isOpen: true };
        }),

      addBundle: (products, options) =>
        set((state) => {
          const bundleId = `bundle_${Date.now()}`;
          const lines = [...state.lines];
          for (const product of products) {
            const existing = lines.find((line) => line.slug === product.slug);
            if (existing) {
              existing.quantity += 1;
            } else {
              lines.push({
                slug: product.slug,
                name: product.name,
                brand: product.brand,
                price: product.price,
                quantity: 1,
                category: product.category,
                bundleId,
              });
            }
          }
          return {
            lines,
            isOpen: true,
            hasFullQuizBundle: state.hasFullQuizBundle || Boolean(options?.fullQuizBundle),
          };
        }),

      removeLine: (slug) =>
        set((state) => {
          const removed = state.lines.find((line) => line.slug === slug);
          return {
            lines: state.lines.filter((line) => line.slug !== slug),
            // Removing any bundle line voids the full-bundle discount.
            hasFullQuizBundle: removed?.bundleId ? false : state.hasFullQuizBundle,
          };
        }),

      setQuantity: (slug, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((line) => line.slug !== slug)
              : state.lines.map((line) =>
                  line.slug === slug ? { ...line, quantity } : line,
                ),
        })),

      applyCoupon: (code) => {
        const coupon = findCoupon(code);
        if (!coupon) return false;
        set({ couponCode: coupon.code });
        return true;
      },
      clearCoupon: () => set({ couponCode: null }),
      clear: () => set({ lines: [], couponCode: null, hasFullQuizBundle: false }),
    }),
    {
      name: "velvet-cart",
      partialize: (state) => ({
        lines: state.lines,
        couponCode: state.couponCode,
        hasFullQuizBundle: state.hasFullQuizBundle,
      }),
    },
  ),
);

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  bundlePercent: number;
  bundleDiscount: number;
  couponPercent: number;
  couponDiscount: number;
  shippingEstimate: number;
  freeShippingRemaining: number;
  total: number;
}

/** Derive all money amounts from cart state (bundle tiers + coupon + shipping). */
export function computeCartTotals(
  lines: CartLine[],
  couponCode: string | null,
  hasFullQuizBundle: boolean,
): CartTotals {
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  const bundlePercent = bundleDiscountPercent(itemCount, hasFullQuizBundle && itemCount >= 2);
  const bundleDiscount = Math.round((subtotal * bundlePercent) / 100);

  const coupon = couponCode ? findCoupon(couponCode) : undefined;
  const couponPercent = coupon?.percent ?? 0;
  const couponDiscount = Math.round(((subtotal - bundleDiscount) * couponPercent) / 100);

  const afterDiscounts = subtotal - bundleDiscount - couponDiscount;
  const cheapestShipping = Math.min(...shopConfig.shipping.methods.map((m) => m.price));
  const shippingEstimate =
    afterDiscounts >= shopConfig.shipping.freeShippingThreshold || itemCount === 0
      ? 0
      : cheapestShipping;
  const freeShippingRemaining = Math.max(
    0,
    shopConfig.shipping.freeShippingThreshold - afterDiscounts,
  );

  return {
    itemCount,
    subtotal,
    bundlePercent,
    bundleDiscount,
    couponPercent,
    couponDiscount,
    shippingEstimate,
    freeShippingRemaining,
    total: afterDiscounts + shippingEstimate,
  };
}
