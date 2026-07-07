import { Badge } from "@/components/ui/badge";
import type { Product } from "@/types/product";

/** Restrained marketing labels for product cards and detail pages. */
export function ProductBadges({ product, max = 3 }: { product: Product; max?: number }) {
  const badges: { label: string; variant: "rose" | "gold" | "plum" | "default" | "success" }[] = [];

  if (product.compareAtPrice && product.compareAtPrice > product.price) {
    const percent = Math.round((1 - product.price / product.compareAtPrice) * 100);
    badges.push({ label: `−${percent}%`, variant: "rose" });
  }
  if (product.isBestseller) badges.push({ label: "Keresett", variant: "gold" });
  if (product.isNew) badges.push({ label: "Új", variant: "plum" });
  if (product.beginnerFriendly) badges.push({ label: "Kezdőbarát", variant: "success" });
  if (product.premium || product.luxury) badges.push({ label: "Prémium", variant: "gold" });

  return (
    <div className="flex flex-wrap gap-1.5">
      {badges.slice(0, max).map((badge) => (
        <Badge key={badge.label} variant={badge.variant}>
          {badge.label}
        </Badge>
      ))}
    </div>
  );
}
