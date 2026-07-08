"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/config";
import { useCart } from "@/lib/cart/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/Icon";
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
  const hasImages = product.imageUrls.length > 0;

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
            index={activeImage}
            className="aspect-square w-full rounded-2xl"
            iconSize={72}
          />
        </motion.div>
        <div className="mt-3 flex gap-3">
          {(hasImages ? product.imageUrls.map((_, i) => i) : [0, 1, 2, 3]).map((index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`${index + 1}. kép megjelenítése`}
              className={`overflow-hidden rounded-xl border transition-colors ${
                activeImage === index ? "border-noir-900" : "border-noir-900/10 hover:border-noir-300"
              }`}
            >
              <ProductImage
                product={product}
                index={index}
                className="h-16 w-16 sm:h-20 sm:w-20"
                iconSize={26}
              />
            </button>
          ))}
        </div>
        {!hasImages && (
          <p className="mt-2 text-xs text-noir-400">
            Fejlesztési helyőrző képek – az éles termékfotók a termékadatokkal együtt tölthetők fel.
          </p>
        )}
      </div>

      {/* Info */}
      <div>
        <ProductBadges product={product} max={4} />
        <p className="mt-4 eyebrow text-noir-400">{product.brand}</p>
        <h1 className="mt-1.5 font-display text-3xl text-noir-900">{product.name}</h1>
        <div className="mt-2.5">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>

        <div className="mt-5 flex items-baseline gap-3">
          <span className="font-display text-3xl text-noir-900">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-lg text-noir-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        <p
          className={`mt-2 flex items-center gap-1.5 text-sm font-medium ${
            product.stock > 5
              ? "text-plum-700"
              : product.stock > 0
                ? "text-gold-700"
                : "text-burgundy-700"
          }`}
        >
          {product.stock > 0 && <Icon name="check" size={15} />}
          {product.stock > 5
            ? "Raktáron – 1–3 munkanapon belül nálad lehet"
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
            <Icon name="bag" size={17} />
            Kosárba teszem
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setWishlisted((value) => !value)}
            aria-pressed={wishlisted}
          >
            <Icon name="heart" size={17} className={wishlisted ? "fill-burgundy-500 text-burgundy-500" : ""} />
            {wishlisted ? "Kívánságlistán" : "Kívánságlistára"}
          </Button>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-noir-900/8 bg-champagne-100/60 px-4 py-3 text-sm text-noir-700">
          <Icon name="package" size={18} className="mt-px shrink-0 text-plum-600" />
          Diszkrét, jelöletlen csomagolásban szállítjuk, semleges feladóval – a
          futár sem tudja, mi van a dobozban.
        </div>

        {/* Specs */}
        <section className="mt-8">
          <h2 className="font-display text-lg text-noir-900">Jellemzők</h2>
          <dl className="mt-3 divide-y divide-noir-900/8 rounded-2xl border border-noir-900/8 bg-champagne-50 px-5">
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
            <h2 className="font-display text-lg text-noir-900">A doboz tartalma</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-noir-600">
              {product.includedItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" size={15} className="shrink-0 text-plum-500" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Care + safety */}
        <section className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-noir-900/8 bg-champagne-100/50 p-5">
            <h3 className="flex items-center gap-2 text-sm font-medium text-noir-900">
              <Icon name="spray" size={17} className="text-plum-600" />
              Tisztítás és ápolás
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-noir-600">
              {product.cleaningInstructions}
            </p>
          </div>
          <div className="rounded-2xl border border-noir-900/8 bg-champagne-100/50 p-5">
            <h3 className="flex items-center gap-2 text-sm font-medium text-noir-900">
              <Icon name="shield" size={17} className="text-plum-600" />
              Biztonsági tudnivalók
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-noir-600">{product.safetyNotes}</p>
          </div>
        </section>

        {(product.vegan || product.fragranceFree) && (
          <div className="mt-4 flex gap-2">
            {product.vegan && <Badge variant="success">Vegán</Badge>}
            {product.fragranceFree && <Badge variant="success">Illatmentes</Badge>}
          </div>
        )}
      </div>
    </div>
  );
}
