import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl border border-plum-200 bg-white/80 px-4 py-2.5 text-sm text-noir-900 placeholder:text-noir-400 transition-colors focus:border-plum-400 focus:outline-none focus:ring-2 focus:ring-plum-200",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full rounded-2xl border border-plum-200 bg-white/80 px-4 py-2.5 text-sm text-noir-900 transition-colors focus:border-plum-400 focus:outline-none focus:ring-2 focus:ring-plum-200",
        className,
      )}
      {...props}
    />
  );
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
