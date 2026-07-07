"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { QuizAnswers, RecommendationResult as Result, ScoredProduct } from "@/types/quiz";
import { findAlternative } from "@/lib/recommendation/engine";
import { computeBundle } from "@/lib/discounts/bundle";
import { getProduct } from "@/lib/data/products";
import { getCategory } from "@/lib/data/categories";
import { formatPrice } from "@/lib/config";
import { useCart } from "@/lib/cart/store";
import { Button, buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { RecommendedProductCard } from "./RecommendedProductCard";

interface ResultItem {
  scored: ScoredProduct;
  group: "top" | "starter" | "addon";
}

export function RecommendationResultView({
  result,
  answers,
  onRestart,
}: {
  result: Result;
  answers: QuizAnswers;
  onRestart: () => void;
}) {
  const addBundle = useCart((state) => state.addBundle);

  const initialItems: ResultItem[] = useMemo(() => {
    const items: ResultItem[] = result.top.map((scored) => ({ scored, group: "top" as const }));
    if (result.starterKit) items.push({ scored: result.starterKit, group: "starter" });
    for (const addOn of result.addOns) items.push({ scored: addOn, group: "addon" });
    return items;
  }, [result]);

  const [items, setItems] = useState<ResultItem[]>(initialItems);
  const [selectedSlugs, setSelectedSlugs] = useState<Set<string>>(
    // Preselect the top 3 + add-ons: a sensible, not pushy default bundle.
    () =>
      new Set([
        ...initialItems.filter((item) => item.group === "top").slice(0, 3).map((item) => item.scored.productSlug),
        ...initialItems.filter((item) => item.group === "addon").map((item) => item.scored.productSlug),
      ]),
  );
  const [addedToCart, setAddedToCart] = useState(false);

  const toggle = (slug: string) =>
    setSelectedSlugs((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  const swap = (slug: string) => {
    const alternative = findAlternative(
      answers,
      slug,
      items.map((item) => item.scored.productSlug),
    );
    if (!alternative) return;
    setItems((current) =>
      current.map((item) =>
        item.scored.productSlug === slug ? { ...item, scored: alternative } : item,
      ),
    );
    setSelectedSlugs((current) => {
      if (!current.has(slug)) return current;
      const next = new Set(current);
      next.delete(slug);
      next.add(alternative.productSlug);
      return next;
    });
  };

  const selectedProducts = items
    .filter((item) => selectedSlugs.has(item.scored.productSlug))
    .map((item) => getProduct(item.scored.productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  const isFullBundle = selectedSlugs.size === items.length && items.length >= 2;
  const totals = computeBundle(
    selectedProducts.map((product) => product.price),
    { isFullQuizBundle: isFullBundle },
  );

  const category = getCategory(result.recommendedCategory);
  const topItems = items.filter((item) => item.group === "top");
  const starterItem = items.find((item) => item.group === "starter");
  const addOnItems = items.filter((item) => item.group === "addon");

  const addAllToCart = () => {
    if (selectedProducts.length === 0) return;
    addBundle(selectedProducts, { fullQuizBundle: isFullBundle });
    setAddedToCart(true);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* Profile summary */}
      <div className="grain relative overflow-hidden rounded-3xl bg-noir-950 p-8 text-center sm:p-12">
        <p className="eyebrow text-champagne-300">A te profilod</p>
        <h2 className="mt-4 font-display text-2xl text-champagne-50 sm:text-3xl">
          Összeállítottuk a személyes ajánlásodat
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-champagne-100/75">
          {result.profileSummary}
        </p>
        {category && (
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-champagne-100/80">
            <span className="text-champagne-100/50">Ajánlott kategória:</span>
            <Link
              href={`/kategoriak/${category.slug}`}
              className="inline-flex items-center gap-1.5 font-medium text-gold-300 underline-offset-2 hover:underline"
            >
              <Icon name={category.icon as IconName} size={16} />
              {category.name}
            </Link>
          </p>
        )}
      </div>

      {/* Top recommendations */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-noir-900">
          A legjobb egyezéseid
        </h2>
        <p className="mt-1 text-sm text-noir-500">
          Kattints a „Másikat mutass” gombra, ha valamelyik nem tetszik – a helyére
          új javaslatot teszünk.
        </p>
        <div className="mt-5 space-y-4">
          <AnimatePresence mode="popLayout">
            {topItems.map((item) => {
              const product = getProduct(item.scored.productSlug);
              if (!product) return null;
              return (
                <RecommendedProductCard
                  key={item.scored.productSlug}
                  product={product}
                  scored={item.scored}
                  selected={selectedSlugs.has(product.slug)}
                  onToggle={() => toggle(product.slug)}
                  onSwap={() => swap(product.slug)}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* Starter kit */}
      {starterItem && (
        <section className="mt-10">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl text-noir-900">
              Ajánlott kezdőszett
            </h2>
            <Badge variant="success">Minden egyben</Badge>
          </div>
          <div className="mt-5">
            {(() => {
              const product = getProduct(starterItem.scored.productSlug);
              if (!product) return null;
              return (
                <RecommendedProductCard
                  product={product}
                  scored={starterItem.scored}
                  selected={selectedSlugs.has(product.slug)}
                  onToggle={() => toggle(product.slug)}
                  onSwap={() => swap(product.slug)}
                />
              );
            })()}
          </div>
        </section>
      )}

      {/* Add-ons */}
      {addOnItems.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl text-noir-900">
            Hasznos kiegészítők
          </h2>
          <p className="mt-1 text-sm text-noir-500">
            A teljes élményhez – síkosító, ápolás, tárolás.
          </p>
          <div className="mt-5 space-y-4">
            {addOnItems.map((item) => {
              const product = getProduct(item.scored.productSlug);
              if (!product) return null;
              return (
                <RecommendedProductCard
                  key={item.scored.productSlug}
                  product={product}
                  scored={item.scored}
                  selected={selectedSlugs.has(product.slug)}
                  onToggle={() => toggle(product.slug)}
                  onSwap={() => swap(product.slug)}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* Sticky summary */}
      <div className="panel sticky bottom-4 z-50 mt-10 rounded-2xl p-5 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex flex-wrap items-center gap-2 text-sm text-noir-600">
              <span className="font-medium text-noir-900">{selectedProducts.length}</span>
              kiválasztott termék
              {totals.discountPercent > 0 && (
                <Badge variant="gold">
                  −{totals.discountPercent}%{isFullBundle && " · teljes csomag"}
                </Badge>
              )}
            </p>
            <p className="mt-1">
              {totals.discountAmount > 0 && (
                <span className="mr-2 text-sm text-noir-400 line-through">
                  {formatPrice(totals.subtotal)}
                </span>
              )}
              <span className="font-display text-2xl text-noir-900">
                {formatPrice(totals.total)}
              </span>
            </p>
            {totals.nextTier && selectedProducts.length > 0 && !isFullBundle && (
              <p className="mt-0.5 text-xs text-noir-500">
                +{totals.nextTier.itemsNeeded} termék és −{totals.nextTier.percent}% jár
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" onClick={onRestart}>
              <Icon name="refresh" size={16} />
              Újrakezdem
            </Button>
            {addedToCart ? (
              <Link href="/penztar" className={buttonClasses("gold", "lg")}>
                <Icon name="check" size={16} />
                Tovább a pénztárhoz
              </Link>
            ) : (
              <Button size="lg" onClick={addAllToCart} disabled={selectedProducts.length === 0}>
                Kijelöltek a kosárba
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
