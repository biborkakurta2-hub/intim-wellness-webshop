"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/config";
import { useCart } from "@/lib/cart/store";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Rating";
import { ProductBadges } from "./DiscountBadge";
import { Icon } from "@/components/ui/Icon";

export function ProductCard({ product }: { product: Product }) {
  const addProduct = useCart((state) => state.addProduct);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-noir-900/8 bg-champagne-50 transition-colors duration-300 hover:border-noir-900/16"
    >
      <Link href={`/termekek/${product.slug}`} className="relative block">
        <ProductImage product={product} className="aspect-[4/5] w-full" iconSize={46} />
        <div className="absolute left-3 top-3">
          <ProductBadges product={product} max={1} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="eyebrow text-noir-400">{product.brand}</p>
        <Link href={`/termekek/${product.slug}`}>
          <h3 className="font-display text-[15px] leading-snug text-noir-900 transition-colors group-hover:text-plum-700">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-noir-500">
          {product.shortDescription}
        </p>
        <Rating value={product.rating} count={product.reviewCount} className="mt-0.5" />

        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="font-display text-lg text-noir-900">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-[13px] text-noir-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => addProduct(product)}
            aria-label={`${product.name} kosárba`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-noir-900 px-4 py-2 text-[13px] font-medium text-champagne-50 transition-colors hover:bg-noir-800"
          >
            <Icon name="bag" size={15} />
            Kosárba
          </button>
          <Link
            href={`/termekek/${product.slug}`}
            aria-label={`${product.name} részletei`}
            className="inline-flex items-center justify-center rounded-full border border-noir-200 p-2 text-noir-700 transition-colors hover:border-noir-400 hover:text-noir-900"
          >
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
