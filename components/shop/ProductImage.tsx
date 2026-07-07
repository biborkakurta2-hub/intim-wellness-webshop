import { cn } from "@/lib/utils";
import { categoryMap } from "@/lib/data/categories";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { Product } from "@/types/product";

/**
 * Development placeholder art. Real deployments put URLs into
 * `product.imageUrls`; until then we render a calm, warm tile with the
 * category's line icon – deterministic per product, no candy gradients.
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
}: {
  product: Product;
  className?: string;
  iconSize?: number;
}) {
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
