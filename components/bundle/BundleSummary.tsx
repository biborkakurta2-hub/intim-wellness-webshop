"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/types/product";
import { computeBundle } from "@/lib/discounts/bundle";
import { formatPrice, shopConfig } from "@/lib/config";
import { useCart } from "@/lib/cart/store";
import { Button, buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function BundleSummary({
  products,
  slotCount,
  templateName,
}: {
  products: Product[];
  slotCount: number;
  templateName: string;
}) {
  const addBundle = useCart((state) => state.addBundle);
  const [added, setAdded] = useState(false);

  const totals = computeBundle(products.map((product) => product.price));
  const complete = products.length >= slotCount;

  const addToCart = () => {
    if (products.length === 0) return;
    addBundle(products);
    setAdded(true);
  };

  return (
    <aside className="mt-8 lg:mt-0">
      <div className="glass sticky top-20 rounded-3xl p-6 shadow-soft">
        <h2 className="font-display text-lg font-semibold text-plum-950">
          {templateName} összegzés
        </h2>

        {/* Completion celebration */}
        <AnimatePresence>
          {complete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
            >
              🎉 Teljes a csomagod! Minden elem összeillik.
            </motion.div>
          )}
        </AnimatePresence>

        {products.length === 0 ? (
          <p className="mt-3 text-sm text-noir-500">
            Válassz termékeket a bal oldali lépésekből – a kedvezmény automatikusan
            érvényesül.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            <AnimatePresence>
              {products.map((product) => (
                <motion.li
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-white/70 px-3.5 py-2.5 text-sm"
                >
                  <span className="line-clamp-1 text-noir-800">{product.name}</span>
                  <span className="whitespace-nowrap font-semibold text-plum-900">
                    {formatPrice(product.price)}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        {/* Discount ladder */}
        <div className="mt-4 space-y-1.5 text-xs text-noir-500">
          {shopConfig.bundleDiscounts.map((tier) => (
            <p
              key={tier.minItems}
              className={
                products.length >= tier.minItems
                  ? "font-semibold text-emerald-700"
                  : undefined
              }
            >
              {products.length >= tier.minItems ? "✓" : "○"} {tier.minItems}
              {tier.minItems >= 4 ? "+" : ""} termék → −{tier.percent}%
            </p>
          ))}
        </div>

        {products.length > 0 && (
          <div className="mt-4 space-y-1.5 border-t border-plum-100 pt-4 text-sm">
            <div className="flex justify-between text-noir-600">
              <span>Részösszeg</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.discountAmount > 0 && (
              <div className="flex justify-between font-medium text-emerald-700">
                <span>{totals.label}</span>
                <span>−{formatPrice(totals.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between pt-1 text-base font-semibold text-plum-950">
              <span>Összesen</span>
              <span>{formatPrice(totals.total)}</span>
            </div>
            {totals.nextTier && (
              <Badge variant="gold" className="mt-1">
                +{totals.nextTier.itemsNeeded} termék → −{totals.nextTier.percent}%
              </Badge>
            )}
          </div>
        )}

        <div className="mt-5">
          {added ? (
            <Link href="/penztar" className={buttonClasses("gold", "lg", "w-full")}>
              ✓ Kosárban – tovább a pénztárhoz
            </Link>
          ) : (
            <Button
              size="lg"
              className="w-full"
              disabled={products.length === 0}
              onClick={addToCart}
            >
              Csomag a kosárba
            </Button>
          )}
        </div>
        <p className="mt-3 text-center text-[11px] text-noir-400">
          📦 A csomagot is diszkrét, semleges dobozban küldjük.
        </p>
      </div>
    </aside>
  );
}
