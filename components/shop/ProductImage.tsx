"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { categoryMap } from "@/lib/data/categories";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { Product } from "@/types/product";

/**
 * Product image.
 *
 * If the product has a real photo in `imageUrls`, it is rendered (cover-fit).
 * If there is no photo — or the referenced file fails to load — we fall back
 * to a calm placeholder tile with the category's line icon. This means a
 * product can be pre-wired to an image path before the file exists: the
 * placeholder shows until the file is uploaded, then the photo appears.
 *
 * To add a real photo: drop the file in `public/products/` and put its path
 * (e.g. "/products/lovetoy-21cm.jpg") into the product's `imageUrls` array.
 */

const tones = [
  "bg-champagne-100",
  "bg-champagne-200/70",
  "bg-noir-100",
  "bg-rose-100",
  "bg-plum-100/70",
  "bg-champagne-50",
];

function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

export function ProductImage({
  product,
  className,
  iconSize = 40,
  index = 0,
}: {
  product: Product;
  className?: string;
  iconSize?: number;
  /** Which image to show from `imageUrls` (for galleries). */
  index?: number;
}) {
  const src = product.imageUrls?.[index] ?? product.imageUrls?.[0];
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      // Plain <img> keeps this dependency-free and works with any host or
      // local /public path without extra Next image config.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className={cn("h-full w-full bg-champagne-100 object-cover", className)}
      />
    );
  }

  const category = categoryMap.get(product.category);
  const tone = tones[hash(product.slug) % tones.length];

  return (
    <div
      role="img"
      aria-label={`${product.name} – termékfotó helyőrző`}
      className={cn("relative flex items-center justify-center overflow-hidden", tone, className)}
    >
      {/* hairline framing for a retail, catalogue feel */}
      <div className="absolute inset-3 rounded-[inherit] border border-noir-900/5" />
      <Icon
        name={(category?.icon as IconName) ?? "spark"}
        size={iconSize}
        strokeWidth={1.25}
        className="text-noir-500/70"
      />
      <span className="absolute bottom-3 left-0 right-0 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-noir-500/60">
        {product.brand}
      </span>
    </div>
  );
}
