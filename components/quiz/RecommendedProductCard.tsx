"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import type { ScoredProduct } from "@/types/quiz";
import { formatPrice } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/shop/ProductImage";
import { MatchScore } from "./MatchScore";

const levelLabel: Record<Product["experienceLevel"], string> = {
  beginner: "Kezdőknek",
  intermediate: "Tapasztaltaknak",
  advanced: "Haladóknak",
};

const audienceLabel: Record<Product["audience"], string> = {
  women: "Nőknek",
  men: "Férfiaknak",
  couples: "Pároknak",
  unisex: "Unisex",
};

export function RecommendedProductCard({
  product,
  scored,
  selected,
  onToggle,
  onSwap,
}: {
  product: Product;
  scored: ScoredProduct;
  selected: boolean;
  onToggle: () => void;
  onSwap?: () => void;
}) {
  const features: string[] = [];
  if (product.quiet) features.push("Halk");
  if (product.waterproof) features.push("Vízálló");
  if (product.rechargeable) features.push("Újratölthető");
  if (product.bodySafe) features.push("Testbarát");
  if (product.discreet) features.push("Diszkrét");
  if (product.appControlled) features.push("Appvezérlés");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={`flex flex-col gap-4 rounded-3xl p-5 shadow-soft ring-2 transition-colors sm:flex-row ${
        selected ? "bg-white ring-plum-400" : "bg-white/60 ring-transparent"
      }`}
    >
      <Link href={`/termekek/${product.slug}`} className="shrink-0">
        <ProductImage
          product={product}
          className="h-36 w-full rounded-2xl sm:h-36 sm:w-36"
          iconClassName="text-4xl"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-plum-500">
              {product.brand}
            </p>
            <Link href={`/termekek/${product.slug}`}>
              <h3 className="font-display text-lg font-semibold text-noir-900 hover:text-plum-800">
                {product.name}
              </h3>
            </Link>
            <p className="mt-0.5 text-lg font-semibold text-plum-900">
              {formatPrice(product.price)}
            </p>
          </div>
          <div className="text-center">
            <MatchScore score={scored.matchScore} size={64} />
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-noir-500">
              egyezés
            </p>
          </div>
        </div>

        <div className="mt-2 rounded-2xl bg-plum-50/80 px-3.5 py-2.5">
          <p className="text-xs font-semibold text-plum-800">Miért ajánljuk neked?</p>
          <p className="mt-0.5 text-xs leading-relaxed text-noir-600">
            Jó választás lehet, mert {scored.reasons.join(", ")}.
          </p>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <Badge variant="plum">{levelLabel[product.experienceLevel]}</Badge>
          <Badge variant="rose">{audienceLabel[product.audience]}</Badge>
          {features.slice(0, 4).map((feature) => (
            <Badge key={feature} variant="outline">
              {feature}
            </Badge>
          ))}
        </div>

        <div className="mt-3.5 flex flex-wrap gap-2">
          <Button size="sm" variant={selected ? "secondary" : "primary"} onClick={onToggle}>
            {selected ? "✓ Kiválasztva" : "Ezt választom"}
          </Button>
          <Link
            href={`/termekek/${product.slug}`}
            className="inline-flex items-center rounded-full border border-plum-200 px-3.5 py-1.5 text-sm font-medium text-plum-800 transition-colors hover:border-plum-400 hover:bg-plum-50"
          >
            Részletek
          </Link>
          {onSwap && (
            <Button size="sm" variant="ghost" onClick={onSwap}>
              ↻ Másikat mutass
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
