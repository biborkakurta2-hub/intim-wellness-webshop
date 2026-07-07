import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export function Rating({
  value,
  count,
  className,
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  const rounded = Math.round(value);
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[13px]", className)}>
      <span className="flex items-center gap-0.5 text-gold-500" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <Icon
            key={i}
            name="star"
            size={13}
            strokeWidth={1.25}
            className={i < rounded ? "fill-gold-400/70" : "text-noir-200"}
          />
        ))}
      </span>
      <span className="sr-only">{value} csillag az 5-ből</span>
      <span className="text-xs text-noir-400">
        {value.toFixed(1)}
        {typeof count === "number" && ` (${count})`}
      </span>
    </span>
  );
}
