"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { computeCartTotals, useCart } from "@/lib/cart/store";
import { formatPrice, shopConfig } from "@/lib/config";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";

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
            className="fixed inset-0 z-80 bg-noir-950/55 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-80 flex w-full max-w-md flex-col bg-champagne-50 shadow-glow"
            role="dialog"
            aria-modal="true"
            aria-label="Kosár"
          >
            <div className="flex items-center justify-between border-b border-noir-900/8 px-5 py-4">
              <h2 className="font-display text-lg text-noir-900">
                Kosár {totals.itemCount > 0 && <span className="text-noir-400">({totals.itemCount})</span>}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Kosár bezárása"
                className="rounded-full p-1.5 text-noir-500 transition-colors hover:bg-champagne-200/70 hover:text-noir-900"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-noir-900/10 text-noir-400">
                  <Icon name="bag" size={26} />
                </span>
                <p className="font-medium text-noir-800">A kosarad üres</p>
                <p className="max-w-xs text-sm text-noir-500">
                  Nézz körül a termékek között, vagy indítsd el a termékkeresőt, és
                  segítünk megtalálni, ami hozzád illik.
                </p>
                <Link href="/termekek" onClick={close} className={buttonClasses("primary", "md", "mt-2")}>
                  Termékek felfedezése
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
                      className="flex items-center gap-3 rounded-xl border border-noir-900/8 bg-champagne-100/60 p-3"
                    >
                      <div className="flex-1">
                        <p className="eyebrow text-noir-400">{line.brand}</p>
                        <Link
                          href={`/termekek/${line.slug}`}
                          onClick={close}
                          className="text-sm font-medium text-noir-900 hover:text-plum-700"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-0.5 font-display text-sm text-noir-900">
                          {formatPrice(line.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full border border-noir-200 px-1">
                        <button
                          type="button"
                          onClick={() => setQuantity(line.slug, line.quantity - 1)}
                          className="flex items-center justify-center p-1.5 text-noir-600 hover:text-noir-900"
                          aria-label={`${line.name} mennyiség csökkentése`}
                        >
                          <Icon name="minus" size={14} />
                        </button>
                        <span className="min-w-5 text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.slug, line.quantity + 1)}
                          className="flex items-center justify-center p-1.5 text-noir-600 hover:text-noir-900"
                          aria-label={`${line.name} mennyiség növelése`}
                        >
                          <Icon name="plus" size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.slug)}
                        aria-label={`${line.name} eltávolítása`}
                        className="rounded-full p-1.5 text-noir-400 transition-colors hover:bg-burgundy-50 hover:text-burgundy-700"
                      >
                        <Icon name="trash" size={17} />
                      </button>
                    </motion.li>
                  ))}
                </ul>

                <div className="space-y-2 border-t border-noir-900/8 bg-champagne-100/50 p-5 text-sm">
                  {totals.freeShippingRemaining > 0 ? (
                    <p className="rounded-lg bg-champagne-200/60 px-3 py-2 text-xs text-noir-700">
                      Még {formatPrice(totals.freeShippingRemaining)} és a szállítás ingyenes.
                    </p>
                  ) : (
                    <p className="flex items-center gap-1.5 rounded-lg bg-champagne-200/60 px-3 py-2 text-xs text-noir-700">
                      <Icon name="check" size={14} className="text-plum-600" />
                      Ingyenes szállítás jár a rendelésedhez.
                    </p>
                  )}

                  <div className="flex justify-between text-noir-600">
                    <span>Részösszeg</span>
                    <span>{formatPrice(totals.subtotal)}</span>
                  </div>
                  {totals.bundleDiscount > 0 && (
                    <div className="flex justify-between font-medium text-plum-700">
                      <span>
                        {hasFullQuizBundle
                          ? `Ajánlott csomag kedvezmény (−${totals.bundlePercent}%)`
                          : `Csomagkedvezmény (−${totals.bundlePercent}%)`}
                      </span>
                      <span>−{formatPrice(totals.bundleDiscount)}</span>
                    </div>
                  )}
                  {totals.couponDiscount > 0 && (
                    <div className="flex justify-between font-medium text-plum-700">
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
                  <div className="flex justify-between border-t border-noir-900/8 pt-2 font-display text-base text-noir-900">
                    <span>Összesen</span>
                    <span>{formatPrice(totals.total)}</span>
                  </div>

                  <p className="flex items-start gap-1.5 pt-1 text-[11px] leading-relaxed text-noir-500">
                    <Icon name="package" size={14} className="mt-px shrink-0" />
                    Minden rendelést diszkrét, jelöletlen csomagolásban küldünk – a
                    feladó: „{shopConfig.shipping.senderName}”.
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
