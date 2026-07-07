import { cn } from "@/lib/utils";
import { categoryMap } from "@/lib/data/categories";
import type { Product } from "@/types/product";

/**
 * Development placeholder art. Real deployments put URLs into
 * `product.imageUrls`; until then we render a deterministic, elegant
 * gradient tile derived from the product's category and slug.
 */

const gradientPool = [
  "from-plum-200 via-rose-100 to-champagne-100",
  "from-rose-200 via-champagne-100 to-plum-100",
  "from-champagne-200 via-rose-100 to-plum-200",
  "from-plum-300 via-plum-100 to-rose-100",
  "from-burgundy-200 via-rose-100 to-champagne-100",
  "from-gold-200 via-champagne-100 to-rose-100",
];

function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

export function ProductImage({
  product,
  className,
  iconClassName,
}: {
  product: Product;
  className?: string;
  iconClassName?: string;
}) {
  const category = categoryMap.get(product.category);
  const gradient = gradientPool[hash(product.slug) % gradientPool.length];

  return (
    <div
      role="img"
      aria-label={`${product.name} termékfotó helyőrző`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        className,
      )}
    >
      {/* soft decorative blobs */}
      <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
      <div className="absolute -bottom-10 -left-6 h-36 w-36 rounded-full bg-plum-300/20 blur-2xl" />
      <span className={cn("select-none text-5xl opacity-60 drop-shadow-sm", iconClassName)}>
        {category?.icon ?? "✨"}
      </span>
      <span className="absolute bottom-2 right-3 text-[10px] font-medium uppercase tracking-widest text-plum-800/50">
        {product.brand}
      </span>
    </div>
  );
}
