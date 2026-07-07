import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Variant = "default" | "rose" | "gold" | "plum" | "outline" | "success";

const variants: Record<Variant, string> = {
  default: "bg-champagne-100 text-champagne-900",
  rose: "bg-rose-100 text-rose-800",
  gold: "bg-gradient-to-r from-gold-100 to-rose-100 text-gold-900",
  plum: "bg-plum-100 text-plum-800",
  outline: "border border-plum-200 text-plum-700",
  success: "bg-emerald-50 text-emerald-800",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
