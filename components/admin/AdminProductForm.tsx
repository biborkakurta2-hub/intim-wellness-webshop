"use client";

import { useState } from "react";
import { categories } from "@/lib/data/categories";
import { brands } from "@/lib/data/brands";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";

/**
 * Product create/edit form (demo). Production submits to an authenticated
 * API route that writes the Product table; the field set mirrors the schema.
 */
export function AdminProductForm({ onClose }: { onClose: () => void }) {
  const [saved, setSaved] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(onClose, 1200);
  };

  if (saved) {
    return (
      <p className="rounded-xl border border-noir-900/8 bg-champagne-100 px-4 py-3 text-sm font-medium text-noir-800">
        Mentve – a termék az adatbázisba kerülne (demó).
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <Label htmlFor="p-name">Terméknév *</Label>
        <Input id="p-name" required />
      </div>
      <div>
        <Label htmlFor="p-brand">Márka *</Label>
        <Select id="p-brand" required>
          {brands.map((brand) => (
            <option key={brand.slug} value={brand.slug}>
              {brand.name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="p-category">Kategória *</Label>
        <Select id="p-category" required>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
              {category.isSensitive ? " (érzékeny)" : ""}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="p-price">Ár (Ft) *</Label>
        <Input id="p-price" type="number" min={0} required />
      </div>
      <div>
        <Label htmlFor="p-stock">Készlet (db) *</Label>
        <Input id="p-stock" type="number" min={0} required />
      </div>
      <div>
        <Label htmlFor="p-image">Termékfotók</Label>
        <Input id="p-image" type="file" multiple accept="image/*" className="pt-2" />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="p-desc">Rövid leírás *</Label>
        <Input id="p-desc" required />
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-noir-700 sm:col-span-2">
        {["Kezdőbarát", "Prémium", "Vízálló", "Halk", "Testbarát anyag", "Bestseller"].map(
          (label) => (
            <label key={label} className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded accent-plum-700" />
              {label}
            </label>
          ),
        )}
      </div>
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit">Mentés</Button>
        <Button variant="ghost" onClick={onClose}>
          Mégse
        </Button>
      </div>
    </form>
  );
}
