"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/types/product";
import { getVisibleProducts } from "@/lib/data/products";
import { FilterSidebar, defaultFilters, type Filters } from "./FilterSidebar";
import { ProductGrid } from "./ProductGrid";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";

export type SortKey =
  | "bestseller"
  | "price-asc"
  | "price-desc"
  | "new"
  | "value"
  | "discreet"
  | "beginner"
  | "premium";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "bestseller", label: "Bestseller" },
  { value: "price-asc", label: "Ár szerint növekvő" },
  { value: "price-desc", label: "Ár szerint csökkenő" },
  { value: "new", label: "Újdonságok" },
  { value: "value", label: "Legjobb ár-érték" },
  { value: "discreet", label: "Legdiszkrétebb" },
  { value: "beginner", label: "Kezdőbarát" },
  { value: "premium", label: "Prémium válogatás" },
];

function applyFilters(products: Product[], filters: Filters): Product[] {
  return products.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.audience && product.audience !== filters.audience && product.audience !== "unisex")
      return false;
    if (filters.brand && product.brand !== filters.brand) return false;
    if (product.price > filters.priceMax) return false;
    if (filters.budget && product.price >= 10000) return false;
    if (filters.beginnerFriendly && !product.beginnerFriendly) return false;
    if (filters.premium && !(product.premium || product.luxury)) return false;
    if (filters.waterproof && !product.waterproof) return false;
    if (filters.rechargeable && !product.rechargeable) return false;
    if (filters.appControlled && !product.appControlled) return false;
    if (filters.quiet && !product.quiet) return false;
    if (filters.bodySafe && !product.bodySafe) return false;
    if (filters.vegan && !product.vegan) return false;
    if (filters.fragranceFree && !product.fragranceFree) return false;
    if (filters.bestseller && !product.isBestseller) return false;
    if (filters.newArrival && !product.isNew) return false;
    if (filters.lubricantType && product.lubricantType !== filters.lubricantType) return false;
    return true;
  });
}

function applySort(products: Product[], sort: SortKey): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "bestseller":
      return sorted.sort(
        (a, b) =>
          Number(b.isBestseller) - Number(a.isBestseller) ||
          b.popularityScore - a.popularityScore,
      );
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "new":
      return sorted.sort(
        (a, b) => Number(b.isNew) - Number(a.isNew) || b.popularityScore - a.popularityScore,
      );
    case "value":
      return sorted.sort((a, b) => b.valueScore - a.valueScore);
    case "discreet":
      return sorted.sort(
        (a, b) =>
          Number(b.discreet) - Number(a.discreet) ||
          Number(b.quiet) - Number(a.quiet) ||
          b.popularityScore - a.popularityScore,
      );
    case "beginner":
      return sorted.sort(
        (a, b) =>
          Number(b.beginnerFriendly) - Number(a.beginnerFriendly) ||
          b.popularityScore - a.popularityScore,
      );
    case "premium":
      return sorted.sort(
        (a, b) =>
          Number(b.luxury) - Number(a.luxury) ||
          Number(b.premium) - Number(a.premium) ||
          b.popularityScore - a.popularityScore,
      );
  }
}

export function ProductBrowser({
  initialCategory,
  initialSort,
}: {
  initialCategory?: string;
  initialSort?: SortKey;
}) {
  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    category: initialCategory ?? null,
  });
  const [sort, setSort] = useState<SortKey>(initialSort ?? "bestseller");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const products = useMemo(
    () => applySort(applyFilters(getVisibleProducts(), filters), sort),
    [filters, sort],
  );

  return (
    <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-noir-900/8 bg-champagne-50 p-5 scrollbar-thin">
          <FilterSidebar filters={filters} onChange={setFilters} />
        </div>
      </aside>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-noir-500">
            <span className="font-medium text-noir-900">{products.length}</span> termék
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              Szűrők
            </Button>
            <label className="sr-only" htmlFor="sort-select">
              Rendezés
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-full border border-noir-200 bg-champagne-50 px-4 py-2 text-sm text-noir-800 focus:border-noir-400 focus:outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ProductGrid products={products} />
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-80 bg-noir-950/50 backdrop-blur-sm lg:hidden"
              aria-hidden
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed inset-y-0 left-0 z-80 w-full max-w-sm overflow-y-auto bg-champagne-50 p-5 shadow-glow lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Szűrők"
            >
              <div className="mb-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Szűrők bezárása"
                  className="rounded-full p-2 text-noir-600 hover:bg-champagne-200/70"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <FilterSidebar filters={filters} onChange={setFilters} />
              <Button className="mt-6 w-full" onClick={() => setMobileFiltersOpen(false)}>
                Mutasd a {products.length} terméket
              </Button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
