"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/config";
import { useCart } from "@/lib/cart/store";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Rating";
import { ProductBadges } from "./DiscountBadge";
import { Button } from "@/components/ui/button";

export function ProductCard({ product }: { product: Product }) {
  const addProduct = useCart((state) => state.addProduct);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/80 shadow-soft ring-1 ring-plum-100/70 backdrop-blur-sm transition-shadow hover:shadow-glow"
    >
      <Link href={`/termekek/${product.slug}`} className="relative block">
        <ProductImage
          product={product}
          className="aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <ProductBadges product={product} max={2} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-plum-500">
          {product.brand}
        </p>
        <Link href={`/termekek/${product.slug}`}>
          <h3 className="font-medium leading-snug text-noir-900 transition-colors group-hover:text-plum-700">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm text-noir-500">{product.shortDescription}</p>
        <Rating value={product.rating} count={product.reviewCount} />

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-semibold text-plum-900">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-noir-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => addProduct(product)}
            aria-label={`${product.name} kosárba`}
          >
            Kosárba
          </Button>
          <Link
            href={`/termekek/${product.slug}`}
            className="inline-flex items-center justify-center rounded-full border border-plum-200 px-3.5 py-1.5 text-sm font-medium text-plum-800 transition-colors hover:border-plum-400 hover:bg-plum-50"
          >
            Részletek
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
