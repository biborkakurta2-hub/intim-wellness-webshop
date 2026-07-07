import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  className,
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm", className)}>
      <span aria-hidden className="tracking-tight text-gold-500">
        {Array.from({ length: 5 }, (_, i) => (i < Math.round(value) ? "★" : "☆")).join("")}
      </span>
      <span className="sr-only">{value} csillag az 5-ből</span>
      <span className="text-xs text-noir-500">
        {value.toFixed(1)}
        {typeof count === "number" && ` (${count})`}
      </span>
    </span>
  );
}
