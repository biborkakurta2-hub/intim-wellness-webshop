"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/config";
import { useCart } from "@/lib/cart/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Rating";
import { ProductBadges } from "./DiscountBadge";

const audienceLabel: Record<Product["audience"], string> = {
  women: "Nőknek",
  men: "Férfiaknak",
  couples: "Pároknak",
  unisex: "Mindenkinek (unisex)",
};

const levelLabel: Record<Product["experienceLevel"], string> = {
  beginner: "Kezdőknek",
  intermediate: "Tapasztaltaknak",
  advanced: "Haladóknak",
};

const powerLabel: Record<Product["powerType"], string> = {
  rechargeable: "Újratölthető (USB)",
  battery: "Elemes",
  manual: "Manuális",
  none: "Nem igényel energiaforrást",
};

const lubricantLabel: Record<string, string> = {
  "water-based": "vízbázisú",
  "silicone-based": "szilikon alapú",
  hybrid: "hibrid",
  "oil-based": "olaj alapú",
};

export function ProductDetail({ product }: { product: Product }) {
  const addProduct = useCart((state) => state.addProduct);
  const [activeImage, setActiveImage] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);

  const specs: { label: string; value: string }[] = [
    { label: "Méret", value: product.size },
    { label: "Anyag", value: product.material },
    {
      label: "Testbarát anyag",
      value: product.bodySafe ? "Igen – pórusmentes, ftalátmentes" : "Lásd a leírást",
    },
    { label: "Szín", value: product.color },
    { label: "Energiaforrás", value: powerLabel[product.powerType] },
    { label: "Vízálló", value: product.waterproof ? "Igen" : "Nem" },
    { label: "Zajszint", value: product.quiet ? "Suttogóhalk" : "Normál" },
    {
      label: "Intenzitás",
      value:
        product.powerType === "none"
          ? "—"
          : product.appControlled
            ? "Több fokozat + appvezérlés"
            : "Több fokozat",
    },
    { label: "Kinek ajánljuk", value: `${audienceLabel[product.audience]} · ${levelLabel[product.experienceLevel]}` },
    {
      label: "Kompatibilis síkosítók",
      value: product.lubricantCompatible.map((type) => lubricantLabel[type]).join(", "),
    },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div>
        <motion.div
          key={activeImage}
          initial={{ opacity: 0.4, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ProductImage
            product={product}
            className="aspect-square w-full rounded-4xl shadow-soft"
            iconClassName="text-7xl"
          />
        </motion.div>
        <div className="mt-3 flex gap-3">
          {[0, 1, 2, 3].map((index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`${index + 1}. kép megjelenítése`}
              className={`overflow-hidden rounded-2xl ring-2 transition-all ${
                activeImage === index ? "ring-plum-500" : "ring-transparent hover:ring-plum-200"
              }`}
            >
              <ProductImage
                product={product}
                className="h-16 w-16 sm:h-20 sm:w-20"
                iconClassName="text-2xl"
              />
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-noir-400">
          Fejlesztési helyőrző képek – az éles termékfotók a termékadatokkal együtt tölthetők fel.
        </p>
      </div>

      {/* Info */}
      <div>
        <ProductBadges product={product} max={4} />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-plum-500">
          {product.brand}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-plum-950">
          {product.name}
        </h1>
        <div className="mt-2">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-3xl font-semibold text-plum-900">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-lg text-noir-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        <p
          className={`mt-2 text-sm font-medium ${
            product.stock > 5
              ? "text-emerald-700"
              : product.stock > 0
                ? "text-amber-700"
                : "text-rose-700"
          }`}
        >
          {product.stock > 5
            ? "✓ Raktáron – 1–3 munkanapon belül nálad lehet"
            : product.stock > 0
              ? `Utolsó ${product.stock} darab`
              : "Jelenleg nem elérhető"}
        </p>

        <p className="mt-4 leading-relaxed text-noir-600">{product.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            size="lg"
            className="flex-1 sm:flex-none sm:px-10"
            disabled={product.stock === 0}
            onClick={() => addProduct(product)}
          >
            Kosárba teszem
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setWishlisted((value) => !value)}
            aria-pressed={wishlisted}
          >
            {wishlisted ? "♥ Kívánságlistán" : "♡ Kívánságlistára"}
          </Button>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl bg-plum-50 px-4 py-3 text-sm text-plum-900">
          <span aria-hidden>📦</span>
          Diszkrét, jelöletlen csomagolásban szállítjuk, semleges feladóval – a
          futár sem tudja, mi van a dobozban.
        </div>

        {/* Specs */}
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-plum-950">Jellemzők</h2>
          <dl className="mt-3 divide-y divide-plum-100 rounded-3xl bg-white/70 px-5 shadow-soft ring-1 ring-plum-100/60">
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-6 py-3 text-sm">
                <dt className="text-noir-500">{spec.label}</dt>
                <dd className="text-right font-medium text-noir-900">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Included */}
        {product.includedItems.length > 0 && (
          <section className="mt-6">
            <h2 className="font-display text-lg font-semibold text-plum-950">
              A doboz tartalma
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-noir-600">
              {product.includedItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span aria-hidden className="text-plum-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Care + safety */}
        <section className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-champagne-100/70 p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-champagne-900">
              🫧 Tisztítás és ápolás
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-noir-600">
              {product.cleaningInstructions}
            </p>
          </div>
          <div className="rounded-3xl bg-rose-50 p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-rose-900">
              🛡 Biztonsági tudnivalók
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-noir-600">{product.safetyNotes}</p>
          </div>
        </section>

        {(product.vegan || product.fragranceFree) && (
          <div className="mt-4 flex gap-2">
            {product.vegan && <Badge variant="success">🌿 Vegán</Badge>}
            {product.fragranceFree && <Badge variant="success">Illatmentes</Badge>}
          </div>
        )}
      </div>
    </div>
  );
}
