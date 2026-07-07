"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { computeCartTotals, useCart } from "@/lib/cart/store";
import { formatPrice, shopConfig } from "@/lib/config";
import { buttonClasses } from "@/components/ui/button";

export function CartDrawer() {
  const { lines, isOpen, close, removeLine, setQuantity, couponCode, hasFullQuizBundle } =
    useCart();
  const totals = computeCartTotals(lines, couponCode, hasFullQuizBundle);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-80 bg-noir-950/50 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-80 flex w-full max-w-md flex-col bg-champagne-50 shadow-glow"
            role="dialog"
            aria-modal="true"
            aria-label="Kosár"
          >
            <div className="flex items-center justify-between border-b border-plum-100 px-5 py-4">
              <h2 className="font-display text-lg font-semibold text-plum-950">
                Kosarad {totals.itemCount > 0 && `(${totals.itemCount})`}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Kosár bezárása"
                className="rounded-full p-2 text-noir-600 transition-colors hover:bg-plum-100"
              >
                ✕
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <span aria-hidden className="text-4xl">
                  🛍
                </span>
                <p className="font-medium text-noir-800">A kosarad még üres</p>
                <p className="text-sm text-noir-500">
                  Nézz körül, vagy töltsd ki az ajánló kvízt – segítünk megtalálni,
                  ami hozzád illik.
                </p>
                <Link href="/termekek" onClick={close} className={buttonClasses("primary", "md", "mt-2")}>
                  Felfedezem a termékeket
                </Link>
              </div>
            ) : (
              <>
                <ul className="scrollbar-thin flex-1 space-y-3 overflow-y-auto p-5">
                  {lines.map((line) => (
                    <motion.li
                      layout
                      key={line.slug}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-soft"
                    >
                      <div className="flex-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-plum-500">
                          {line.brand}
                        </p>
                        <Link
                          href={`/termekek/${line.slug}`}
                          onClick={close}
                          className="text-sm font-medium text-noir-900 hover:text-plum-700"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-0.5 text-sm font-semibold text-plum-900">
                          {formatPrice(line.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full border border-plum-200 px-1">
                        <button
                          type="button"
                          onClick={() => setQuantity(line.slug, line.quantity - 1)}
                          className="px-2 py-1 text-plum-700 hover:text-plum-900"
                          aria-label={`${line.name} mennyiség csökkentése`}
                        >
                          −
                        </button>
                        <span className="min-w-5 text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.slug, line.quantity + 1)}
                          className="px-2 py-1 text-plum-700 hover:text-plum-900"
                          aria-label={`${line.name} mennyiség növelése`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.slug)}
                        aria-label={`${line.name} eltávolítása`}
                        className="rounded-full p-1.5 text-noir-400 transition-colors hover:bg-rose-100 hover:text-rose-700"
                      >
                        🗑
                      </button>
                    </motion.li>
                  ))}
                </ul>

                <div className="space-y-2 border-t border-plum-100 bg-white/70 p-5 text-sm">
                  {totals.freeShippingRemaining > 0 ? (
                    <p className="rounded-xl bg-plum-50 px-3 py-2 text-xs text-plum-800">
                      Még {formatPrice(totals.freeShippingRemaining)} és a szállítás
                      ingyenes 🎉
                    </p>
                  ) : (
                    <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                      ✓ Ingyenes szállítás jár a rendelésedhez
                    </p>
                  )}

                  <div className="flex justify-between text-noir-600">
                    <span>Részösszeg</span>
                    <span>{formatPrice(totals.subtotal)}</span>
                  </div>
                  {totals.bundleDiscount > 0 && (
                    <div className="flex justify-between font-medium text-emerald-700">
                      <span>
                        {hasFullQuizBundle
                          ? `Ajánlott csomag kedvezmény (−${totals.bundlePercent}%)`
                          : `Csomagkedvezmény (−${totals.bundlePercent}%)`}
                      </span>
                      <span>−{formatPrice(totals.bundleDiscount)}</span>
                    </div>
                  )}
                  {totals.couponDiscount > 0 && (
                    <div className="flex justify-between font-medium text-emerald-700">
                      <span>Kupon (−{totals.couponPercent}%)</span>
                      <span>−{formatPrice(totals.couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-noir-600">
                    <span>Szállítás (becsült)</span>
                    <span>
                      {totals.shippingEstimate === 0
                        ? "Ingyenes"
                        : formatPrice(totals.shippingEstimate)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-plum-100 pt-2 text-base font-semibold text-plum-950">
                    <span>Összesen</span>
                    <span>{formatPrice(totals.total)}</span>
                  </div>

                  <p className="flex items-center gap-1.5 pt-1 text-[11px] text-noir-500">
                    📦 Minden rendelést diszkrét, jelöletlen csomagolásban küldünk –
                    a feladó: „{shopConfig.shipping.senderName}”.
                  </p>

                  <Link
                    href="/penztar"
                    onClick={close}
                    className={buttonClasses("primary", "lg", "mt-2 w-full")}
                  >
                    Tovább a pénztárhoz
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
