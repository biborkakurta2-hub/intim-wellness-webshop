"use client";

import { useState } from "react";
import { categories } from "@/lib/data/categories";
import { isCategoryDisabled } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/**
 * Category management with the legal-compliance gate for sensitive
 * categories. Toggles are demo-state here; production persists them to the
 * Category table (isEnabled) after an authenticated confirmation.
 */
export function AdminCategoryToggle() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      categories.map((category) => [
        category.slug,
        !category.isSensitive && !isCategoryDisabled(category.slug),
      ]),
    ),
  );
  const [confirming, setConfirming] = useState<string | null>(null);

  const toggle = (slug: string, isSensitive: boolean) => {
    if (isSensitive && !enabled[slug]) {
      // Enabling a sensitive category requires explicit legal confirmation.
      setConfirming(slug);
      return;
    }
    setEnabled((current) => ({ ...current, [slug]: !current[slug] }));
  };

  const confirmSensitive = (slug: string) => {
    setEnabled((current) => ({ ...current, [slug]: true }));
    setConfirming(null);
  };

  return (
    <div className="space-y-3">
      {categories.map((category) => (
        <div
          key={category.slug}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-noir-900/8 bg-champagne-50 px-5 py-4"
        >
          <div>
            <p className="flex items-center gap-2 font-medium text-noir-900">
              <span aria-hidden>{category.icon}</span>
              {category.name}
              {category.isSensitive && <Badge variant="rose">Érzékeny kategória</Badge>}
            </p>
            <p className="mt-0.5 text-xs text-noir-500">{category.tagline}</p>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={enabled[category.slug]}
              onChange={() => toggle(category.slug, category.isSensitive)}
              className="h-4 w-4 rounded accent-plum-700"
            />
            {enabled[category.slug] ? "Aktív" : "Inaktív"}
          </label>

          {confirming === category.slug && (
            <div className="w-full rounded-2xl bg-burgundy-50 p-4 ring-1 ring-burgundy-200">
              <p className="text-sm font-medium text-burgundy-900">
                Jogi megfelelőségi megerősítés szükséges
              </p>
              <p className="mt-1 text-xs leading-relaxed text-noir-700">
                Ez a kategória (pl. aroma/party termékek) csak akkor engedélyezhető,
                ha a termékek Magyarországon és az Európai Unióban jogszerűen
                forgalmazhatók. Az engedélyezés előtt konzultálj jogi szakértővel.
                A megerősítést naplózzuk.
              </p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => confirmSensitive(category.slug)}>
                  Megerősítem: jogszerűen forgalmazható
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirming(null)}>
                  Mégse
                </Button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
