"use client";

import { categories } from "@/lib/data/categories";
import { brands } from "@/lib/data/brands";
import { cn } from "@/lib/utils";
import type { Audience, LubricantType } from "@/types/product";

export interface Filters {
  category: string | null;
  audience: Audience | null;
  brand: string | null;
  priceMax: number;
  beginnerFriendly: boolean;
  premium: boolean;
  budget: boolean;
  waterproof: boolean;
  rechargeable: boolean;
  appControlled: boolean;
  quiet: boolean;
  bodySafe: boolean;
  vegan: boolean;
  fragranceFree: boolean;
  bestseller: boolean;
  newArrival: boolean;
  lubricantType: LubricantType | null;
}

export const defaultFilters: Filters = {
  category: null,
  audience: null,
  brand: null,
  priceMax: 100000,
  beginnerFriendly: false,
  premium: false,
  budget: false,
  waterproof: false,
  rechargeable: false,
  appControlled: false,
  quiet: false,
  bodySafe: false,
  vegan: false,
  fragranceFree: false,
  bestseller: false,
  newArrival: false,
  lubricantType: null,
};

const audienceOptions: { value: Audience; label: string }[] = [
  { value: "women", label: "Nőknek" },
  { value: "men", label: "Férfiaknak" },
  { value: "couples", label: "Pároknak" },
  { value: "unisex", label: "Unisex" },
];

const toggleOptions: { key: keyof Filters; label: string }[] = [
  { key: "beginnerFriendly", label: "Kezdőbarát" },
  { key: "premium", label: "Prémium" },
  { key: "budget", label: "Pénztárcabarát (10 000 Ft alatt)" },
  { key: "waterproof", label: "Vízálló" },
  { key: "rechargeable", label: "Újratölthető" },
  { key: "appControlled", label: "Appból vezérelhető" },
  { key: "quiet", label: "Halk működés" },
  { key: "bodySafe", label: "Testbarát anyag" },
  { key: "vegan", label: "Vegán" },
  { key: "fragranceFree", label: "Illatmentes" },
  { key: "bestseller", label: "Bestseller" },
  { key: "newArrival", label: "Újdonság" },
];

const lubricantTypes: { value: LubricantType; label: string }[] = [
  { value: "water-based", label: "Vízbázisú" },
  { value: "silicone-based", label: "Szilikon alapú" },
  { value: "hybrid", label: "Hibrid" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-plum-100 pt-4 first:border-t-0 first:pt-0">
      <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-plum-600">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  className,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
  className?: string;
}) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-plum-950">Szűrők</h2>
        <button
          type="button"
          onClick={() => onChange(defaultFilters)}
          className="text-xs font-medium text-plum-600 underline-offset-2 hover:underline"
        >
          Törlés
        </button>
      </div>

      <Section title="Kategória">
        <div className="flex flex-wrap gap-1.5">
          {categories
            .filter((category) => !category.isSensitive)
            .map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() =>
                  set("category", filters.category === category.slug ? null : category.slug)
                }
                aria-pressed={filters.category === category.slug}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  filters.category === category.slug
                    ? "bg-plum-800 text-champagne-50"
                    : "bg-plum-50 text-plum-800 hover:bg-plum-100",
                )}
              >
                {category.name}
              </button>
            ))}
        </div>
      </Section>

      <Section title="Kinek keresed?">
        <div className="flex flex-wrap gap-1.5">
          {audienceOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                set("audience", filters.audience === option.value ? null : option.value)
              }
              aria-pressed={filters.audience === option.value}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                filters.audience === option.value
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-800 hover:bg-rose-100",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Maximális ár">
        <input
          type="range"
          min={3000}
          max={100000}
          step={1000}
          value={filters.priceMax}
          onChange={(event) => set("priceMax", Number(event.target.value))}
          className="w-full accent-plum-700"
          aria-label="Maximális ár"
        />
        <p className="mt-1 text-xs text-noir-500">
          Legfeljebb{" "}
          <span className="font-semibold text-plum-800">
            {new Intl.NumberFormat("hu-HU").format(filters.priceMax)} Ft
          </span>
        </p>
      </Section>

      <Section title="Tulajdonságok">
        <div className="space-y-1.5">
          {toggleOptions.map((option) => (
            <label
              key={option.key}
              className="flex cursor-pointer items-center gap-2 text-sm text-noir-700"
            >
              <input
                type="checkbox"
                checked={Boolean(filters[option.key])}
                onChange={(event) => set(option.key, event.target.checked as never)}
                className="h-4 w-4 rounded accent-plum-700"
              />
              {option.label}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Síkosító típusa">
        <div className="flex flex-wrap gap-1.5">
          {lubricantTypes.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                set("lubricantType", filters.lubricantType === option.value ? null : option.value)
              }
              aria-pressed={filters.lubricantType === option.value}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                filters.lubricantType === option.value
                  ? "bg-champagne-600 text-white"
                  : "bg-champagne-100 text-champagne-900 hover:bg-champagne-200",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Márka">
        <select
          value={filters.brand ?? ""}
          onChange={(event) => set("brand", event.target.value || null)}
          aria-label="Márka szűrő"
          className="w-full rounded-2xl border border-plum-200 bg-white px-3 py-2 text-sm"
        >
          <option value="">Minden márka</option>
          {brands.map((brand) => (
            <option key={brand.slug} value={brand.name}>
              {brand.name}
            </option>
          ))}
        </select>
      </Section>
    </div>
  );
}
