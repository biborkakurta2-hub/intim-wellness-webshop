import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Variant = "default" | "rose" | "gold" | "plum" | "outline" | "success";

/**
 * Quiet, refined labels. Muted fills and a fine bronze outline for the
 * accent variant – no bright colour blocking.
 */
const variants: Record<Variant, string> = {
  default: "bg-champagne-200/70 text-noir-700",
  rose: "bg-rose-100 text-rose-800",
  gold: "border border-gold-400/50 bg-gold-50 text-gold-800",
  plum: "bg-plum-100 text-plum-800",
  outline: "border border-noir-200 text-noir-600",
  success: "bg-champagne-200/60 text-noir-700",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
