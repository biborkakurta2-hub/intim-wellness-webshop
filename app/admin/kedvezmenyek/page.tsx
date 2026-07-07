"use client";

import { useState } from "react";
import { shopConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/**
 * Discount management (demo state). Production persists tiers and coupons
 * to StoreSetting / a Coupon table, which lib/discounts reads at runtime.
 */
export default function AdminDiscountsPage() {
  const [tiers, setTiers] = useState<{ minItems: number; percent: number }[]>(
    shopConfig.bundleDiscounts.map((tier) => ({ ...tier })),
  );
  const [quizPercent, setQuizPercent] = useState<number>(
    shopConfig.quizBundleDiscountPercent,
  );
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
        <h1 className="font-display text-xl font-semibold text-plum-950">
          Csomagkedvezmény sávok
        </h1>
        <p className="mt-1 text-sm text-noir-500">
          A csomagépítő és a kosár automatikusan ezeket a sávokat alkalmazza.
        </p>
        <div className="mt-4 space-y-3">
          {tiers.map((tier, index) => (
            <div key={tier.minItems} className="flex items-center gap-3">
              <span className="w-32 text-sm text-noir-700">
                {tier.minItems}
                {index === tiers.length - 1 ? "+" : ""} termék
              </span>
              <Input
                type="number"
                min={0}
                max={50}
                value={tier.percent}
                onChange={(event) =>
                  setTiers((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index
                        ? { ...item, percent: Number(event.target.value) }
                        : item,
                    ),
                  )
                }
                className="w-24"
                aria-label={`${tier.minItems} termék kedvezménye százalékban`}
              />
              <span className="text-sm text-noir-500">%</span>
            </div>
          ))}
          <div className="flex items-center gap-3 border-t border-plum-100 pt-3">
            <span className="w-32 text-sm font-medium text-noir-800">
              Teljes kvíz csomag
            </span>
            <Input
              type="number"
              min={0}
              max={50}
              value={quizPercent}
              onChange={(event) => setQuizPercent(Number(event.target.value))}
              className="w-24"
              aria-label="Teljes kvíz csomag kedvezménye százalékban"
            />
            <span className="text-sm text-noir-500">%</span>
          </div>
        </div>
        <Button className="mt-5" onClick={save}>
          {saved ? "✓ Mentve (demó)" : "Mentés"}
        </Button>
      </section>

      <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
        <h2 className="font-display text-lg font-semibold text-plum-950">Kuponkódok</h2>
        <ul className="mt-4 space-y-2">
          {shopConfig.coupons.map((coupon) => (
            <li
              key={coupon.code}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-plum-50 px-4 py-3 text-sm"
            >
              <span className="font-mono font-semibold text-plum-900">{coupon.code}</span>
              <span className="text-noir-600">{coupon.description}</span>
              <Badge variant="gold">−{coupon.percent}%</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="c-code">Új kód</Label>
            <Input id="c-code" placeholder="PL. NYAR15" />
          </div>
          <div>
            <Label htmlFor="c-percent">Kedvezmény %</Label>
            <Input id="c-percent" type="number" min={1} max={90} />
          </div>
          <div className="flex items-end">
            <Button variant="outline" onClick={save}>
              + Hozzáadás (demó)
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
