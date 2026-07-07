import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

const field =
  "w-full rounded-xl border border-noir-200 bg-champagne-50 px-4 py-2.5 text-sm text-noir-900 transition-colors placeholder:text-noir-400 focus:border-noir-400 focus:outline-none focus:ring-2 focus:ring-noir-900/10";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(field, className)} {...props} />;
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(field, "appearance-none", className)} {...props} />;
}

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-noir-800", className)}
      {...props}
    />
  );
}
