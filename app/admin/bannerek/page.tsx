"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/** Homepage banner management (demo state; production: StoreSetting rows). */
const initialBanners = [
  { id: 1, title: "Hero: Diszkrét, modern és magabiztos intim vásárlás", active: true },
  { id: 2, title: "Kvíz CTA: Nem tudod, mit válassz?", active: true },
  { id: 3, title: "Valentin-napi kampány", active: false },
  { id: 4, title: "Karácsonyi ajándékkalauz", active: false },
];

export default function AdminBannersPage() {
  const [banners, setBanners] = useState(initialBanners);

  return (
    <div>
      <h1 className="mb-1 font-display text-xl text-noir-900">
        Főoldali bannerek
      </h1>
      <p className="mb-5 text-sm text-noir-500">
        A szezonális kampányok (Valentin-nap, karácsony) innen kapcsolhatók be.
      </p>
      <ul className="space-y-2">
        {banners.map((banner) => (
          <li
            key={banner.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-noir-900/8 bg-champagne-50 px-5 py-3.5 text-sm"
          >
            <span className="font-medium text-noir-900">{banner.title}</span>
            <div className="flex items-center gap-3">
              {banner.active ? (
                <Badge variant="success">Aktív</Badge>
              ) : (
                <Badge variant="outline">Inaktív</Badge>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setBanners((current) =>
                    current.map((item) =>
                      item.id === banner.id ? { ...item, active: !item.active } : item,
                    ),
                  )
                }
              >
                {banner.active ? "Kikapcsolás" : "Bekapcsolás"}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
