import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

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
      <div className="glass flex flex-col items-center gap-2 rounded-3xl px-6 py-16 text-center">
        <span aria-hidden className="text-3xl">
          🌸
        </span>
        <p className="text-noir-600">{emptyMessage}</p>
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
