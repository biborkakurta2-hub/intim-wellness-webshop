import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-plum-800 text-champagne-50 hover:bg-plum-700 shadow-soft hover:shadow-glow",
  secondary: "bg-rose-200 text-plum-900 hover:bg-rose-300",
  outline:
    "border border-plum-300 text-plum-800 hover:border-plum-500 hover:bg-plum-50",
  ghost: "text-plum-800 hover:bg-plum-100/60",
  gold: "bg-gradient-to-r from-gold-400 to-rose-400 text-noir-950 hover:from-gold-300 hover:to-rose-300 shadow-soft",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-1.5 text-sm rounded-full",
  md: "px-5 py-2.5 text-sm rounded-full",
  lg: "px-7 py-3.5 text-base rounded-full",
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
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-500",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

/** Same visual language as Button but for links. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-500",
    variants[variant],
    sizes[size],
    className,
  );
}
