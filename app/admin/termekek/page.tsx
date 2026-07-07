"use client";

import { useMemo, useState } from "react";
import { products } from "@/lib/data/products";
import { categoryMap } from "@/lib/data/categories";
import { formatPrice } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AdminProductForm } from "@/components/admin/AdminProductForm";

export default function AdminProductsPage() {
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products;
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term),
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Keresés név vagy márka szerint…"
          aria-label="Termékkeresés az adminban"
          className="w-full max-w-xs rounded-full border border-plum-200 bg-white px-4 py-2 text-sm"
        />
        <Button onClick={() => setShowForm((value) => !value)}>+ Új termék</Button>
      </div>

      {showForm && (
        <div className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
          <h2 className="mb-4 font-display text-lg font-semibold text-plum-950">
            Új termék hozzáadása
          </h2>
          <AdminProductForm onClose={() => setShowForm(false)} />
        </div>
      )}

      <div className="overflow-x-auto rounded-3xl bg-white/80 shadow-soft ring-1 ring-plum-100/60">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-plum-100 text-left text-xs uppercase tracking-wider text-noir-500">
              <th className="px-5 py-3">Termék</th>
              <th className="px-5 py-3">Kategória</th>
              <th className="px-5 py-3">Ár</th>
              <th className="px-5 py-3">Készlet</th>
              <th className="px-5 py-3">Állapot</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.slug} className="border-b border-plum-50 last:border-0">
                <td className="px-5 py-3">
                  <p className="font-medium text-noir-900">{product.name}</p>
                  <p className="text-xs text-noir-400">{product.brand}</p>
                </td>
                <td className="px-5 py-3 text-noir-600">
                  {categoryMap.get(product.category)?.name ?? product.category}
                </td>
                <td className="px-5 py-3 text-noir-600">{formatPrice(product.price)}</td>
                <td className="px-5 py-3">
                  <span className={product.stock <= 5 ? "font-semibold text-rose-700" : "text-noir-600"}>
                    {product.stock} db
                  </span>
                </td>
                <td className="px-5 py-3">
                  {product.isEnabled ? (
                    <Badge variant="success">Aktív</Badge>
                  ) : (
                    <Badge variant="rose">Letiltva</Badge>
                  )}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    type="button"
                    className="text-xs font-medium text-plum-700 underline-offset-2 hover:underline"
                    onClick={() => setShowForm(true)}
                  >
                    Szerkesztés
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
