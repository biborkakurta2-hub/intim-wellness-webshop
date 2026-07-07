import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export function ProductGrid({
  products,
  className,
  emptyMessage = "Nincs a szűrésnek megfelelő termék. Próbálj lazítani a feltételeken.",
}: {
  products: Product[];
  className?: string;
  emptyMessage?: string;
}) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-noir-900/8 bg-champagne-50 px-6 py-16 text-center">
        <Icon name="search" size={26} className="text-noir-300" />
        <p className="max-w-sm text-sm text-noir-500">{emptyMessage}</p>
      </div>
    );
  }
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
