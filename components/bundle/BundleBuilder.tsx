"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/types/product";
import { getVisibleProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/components/shop/ProductImage";
import { Icon, type IconName } from "@/components/ui/Icon";
import { BundleSummary } from "./BundleSummary";

interface BundleTemplate {
  id: string;
  name: string;
  icon: IconName;
  description: string;
  slots: { label: string; filter: (product: Product) => boolean }[];
}

const templates: BundleTemplate[] = [
  {
    id: "beginner",
    name: "Kezdő szett",
    icon: "sprout",
    description: "Az első felfedezéshez: kezdőbarát játék, síkosító, ápolás.",
    slots: [
      { label: "Kezdőbarát játék", filter: (p) => p.beginnerFriendly && ["vibratorok", "mupeniszek", "ferfi-jatekszerek"].includes(p.category) },
      { label: "Síkosító", filter: (p) => p.category === "sikositok" },
      { label: "Tisztító / tárolás", filter: (p) => p.category === "tisztitok" },
    ],
  },
  {
    id: "couples",
    name: "Páros szett",
    icon: "couples",
    description: "Közös élményekhez: páros játék, masszázs, síkosító.",
    slots: [
      { label: "Páros játék", filter: (p) => p.category === "paros-jatekok" },
      { label: "Masszázs / hangulat", filter: (p) => p.category === "masszazsolajok" || p.category === "intim-wellness" },
      { label: "Síkosító", filter: (p) => p.category === "sikositok" },
      { label: "Extra kiegészítő", filter: (p) => p.category === "bdsm" && p.beginnerFriendly },
    ],
  },
  {
    id: "premium-solo",
    name: "Prémium szóló szett",
    icon: "gem",
    description: "Prémium élmény önmagadnak: luxus játék és kiegészítők.",
    slots: [
      { label: "Prémium játék", filter: (p) => (p.premium || p.luxury) && ["vibratorok", "mupeniszek", "ferfi-jatekszerek"].includes(p.category) },
      { label: "Prémium síkosító", filter: (p) => p.category === "sikositok" },
      { label: "Ápolás", filter: (p) => p.category === "tisztitok" },
      { label: "Wellness extra", filter: (p) => p.category === "intim-wellness" || p.category === "masszazsolajok" },
    ],
  },
  {
    id: "lingerie-toy",
    name: "Fehérnemű + játék szett",
    icon: "lingerie",
    description: "A teljes esti hangulat: fehérnemű, harisnya és játék.",
    slots: [
      { label: "Fehérnemű", filter: (p) => p.category === "fehernemuk" },
      { label: "Harisnya", filter: (p) => p.category === "harisnyak" },
      { label: "Játék", filter: (p) => ["vibratorok", "paros-jatekok"].includes(p.category) },
    ],
  },
  {
    id: "lube-care",
    name: "Síkosító + ápolás szett",
    icon: "droplet",
    description: "A két elengedhetetlen alap, kedvezménnyel.",
    slots: [
      { label: "Síkosító", filter: (p) => p.category === "sikositok" },
      { label: "Második síkosító / masszázs", filter: (p) => p.category === "sikositok" || p.category === "masszazsolajok" },
      { label: "Tisztító / tárolás", filter: (p) => p.category === "tisztitok" },
    ],
  },
  {
    id: "gift",
    name: "Ajándék szett",
    icon: "gift",
    description: "Ízléses meglepetés: kész csomag vagy saját válogatás.",
    slots: [
      { label: "Fő ajándék", filter: (p) => p.category === "ajandekcsomagok" || p.isBestseller },
      { label: "Kényeztető extra", filter: (p) => ["masszazsolajok", "intim-wellness"].includes(p.category) },
      { label: "Praktikus kiegészítő", filter: (p) => ["sikositok", "tisztitok"].includes(p.category) },
    ],
  },
];

export function BundleBuilder() {
  const [templateId, setTemplateId] = useState<string>(templates[0].id);
  const template = templates.find((item) => item.id === templateId)!;
  // slot index → selected product slug
  const [selections, setSelections] = useState<Record<number, string>>({});

  const allProducts = useMemo(() => getVisibleProducts(), []);

  const switchTemplate = (id: string) => {
    setTemplateId(id);
    setSelections({});
  };

  const selectProduct = (slotIndex: number, slug: string) => {
    setSelections((current) => {
      const next = { ...current };
      if (next[slotIndex] === slug) delete next[slotIndex];
      else next[slotIndex] = slug;
      return next;
    });
  };

  const selectedProducts = Object.values(selections)
    .map((slug) => allProducts.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));

  return (
    <div className="lg:grid lg:grid-cols-[1fr_340px] lg:gap-8">
      <div>
        {/* Template picker */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchTemplate(item.id)}
              aria-pressed={item.id === templateId}
              className={cn(
                "rounded-2xl border p-4 text-left transition-colors",
                item.id === templateId
                  ? "border-noir-900 bg-noir-900 text-champagne-50"
                  : "border-noir-900/10 bg-champagne-50 hover:border-noir-400",
              )}
            >
              <Icon
                name={item.icon}
                size={22}
                className={item.id === templateId ? "text-gold-300" : "text-plum-600"}
              />
              <p className="mt-2.5 text-sm font-medium">{item.name}</p>
              <p
                className={cn(
                  "mt-0.5 text-xs leading-relaxed",
                  item.id === templateId ? "text-champagne-200/75" : "text-noir-500",
                )}
              >
                {item.description}
              </p>
            </button>
          ))}
        </div>

        {/* Slots */}
        <div className="mt-8 space-y-8">
          {template.slots.map((slot, slotIndex) => {
            const candidates = allProducts
              .filter(slot.filter)
              .sort((a, b) => b.popularityScore - a.popularityScore)
              .slice(0, 6);
            const selectedSlug = selections[slotIndex];
            return (
              <section key={slot.label}>
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
                      selectedSlug
                        ? "bg-noir-900 text-champagne-50"
                        : "border border-noir-300 text-noir-500",
                    )}
                  >
                    {selectedSlug ? <Icon name="check" size={14} strokeWidth={2} /> : slotIndex + 1}
                  </span>
                  <h3 className="font-display text-lg text-noir-900">{slot.label}</h3>
                </div>
                <div className="flex snap-x gap-3 overflow-x-auto pb-2 scrollbar-thin">
                  {candidates.map((product) => {
                    const active = selectedSlug === product.slug;
                    return (
                      <motion.button
                        key={product.slug}
                        type="button"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => selectProduct(slotIndex, product.slug)}
                        aria-pressed={active}
                        className={cn(
                          "w-40 shrink-0 snap-start overflow-hidden rounded-2xl border bg-champagne-50 text-left transition-colors",
                          active ? "border-noir-900" : "border-noir-900/10 hover:border-noir-300",
                        )}
                      >
                        <div className="relative">
                          <ProductImage product={product} className="h-28 w-full" iconSize={30} />
                          <AnimatePresence>
                            {active && (
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-noir-900 text-champagne-50"
                              >
                                <Icon name="check" size={13} strokeWidth={2} />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                        <div className="p-3">
                          <p className="line-clamp-2 text-xs font-medium text-noir-900">
                            {product.name}
                          </p>
                          <p className="mt-1 font-display text-sm text-noir-900">
                            {formatPrice(product.price)}
                          </p>
                          {product.beginnerFriendly && (
                            <Badge variant="success" className="mt-1.5">Kezdőbarát</Badge>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <BundleSummary
        products={selectedProducts}
        slotCount={template.slots.length}
        templateName={template.name}
      />
    </div>
  );
}
