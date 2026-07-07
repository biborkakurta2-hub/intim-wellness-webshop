"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import type { ScoredProduct } from "@/types/quiz";
import { formatPrice } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";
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
      className={`flex flex-col gap-4 rounded-2xl border p-5 transition-colors sm:flex-row ${
        selected ? "border-noir-900/25 bg-champagne-50" : "border-noir-900/8 bg-champagne-50/50"
      }`}
    >
      <Link href={`/termekek/${product.slug}`} className="shrink-0">
        <ProductImage product={product} className="h-36 w-full rounded-xl sm:h-36 sm:w-36" iconSize={38} />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow text-noir-400">{product.brand}</p>
            <Link href={`/termekek/${product.slug}`}>
              <h3 className="font-display text-lg text-noir-900 hover:text-plum-700">
                {product.name}
              </h3>
            </Link>
            <p className="mt-0.5 font-display text-lg text-noir-900">
              {formatPrice(product.price)}
            </p>
          </div>
          <div className="text-center">
            <MatchScore score={scored.matchScore} size={64} />
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-noir-400">
              egyezés
            </p>
          </div>
        </div>

        <div className="mt-2 rounded-xl bg-champagne-100/70 px-3.5 py-2.5">
          <p className="text-xs font-medium text-noir-800">Miért ajánljuk?</p>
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

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <Button size="sm" variant={selected ? "secondary" : "primary"} onClick={onToggle}>
            {selected && <Icon name="check" size={15} />}
            {selected ? "Kiválasztva" : "Kiválasztom"}
          </Button>
          <Link
            href={`/termekek/${product.slug}`}
            className="inline-flex items-center rounded-full border border-noir-200 px-4 py-2 text-[13px] font-medium text-noir-700 transition-colors hover:border-noir-400 hover:text-noir-900"
          >
            Részletek
          </Link>
          {onSwap && (
            <Button size="sm" variant="ghost" onClick={onSwap}>
              <Icon name="swap" size={15} />
              Másikat
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
