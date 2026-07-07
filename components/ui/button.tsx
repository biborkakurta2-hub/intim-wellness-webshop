import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-500";

const variants: Record<Variant, string> = {
  // Solid espresso-plum — the primary call to action.
  primary: "bg-noir-900 text-champagne-50 hover:bg-noir-800",
  // Warm neutral fill for secondary actions.
  secondary: "bg-champagne-200 text-noir-900 hover:bg-champagne-300",
  outline: "border border-noir-300 text-noir-800 hover:border-noir-500 hover:bg-champagne-100",
  // Outline for use on dark/espresso backgrounds.
  "outline-light":
    "border border-champagne-50/30 text-champagne-50 hover:border-champagne-50/60 hover:bg-champagne-50/10",
  ghost: "text-noir-700 hover:bg-champagne-200/60",
  // Brushed-bronze accent, used sparingly for high-emphasis moments.
  gold: "bg-gold-400 text-noir-950 hover:bg-gold-300",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px] rounded-full",
  md: "px-6 py-2.5 text-sm rounded-full",
  lg: "px-8 py-3.5 text-[15px] rounded-full",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

/** Same visual language as Button, for links. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
