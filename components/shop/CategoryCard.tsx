"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/types/product";
import { cn } from "@/lib/utils";

export function CategoryCard({
  category,
  href,
  index = 0,
}: {
  category: Pick<Category, "name" | "tagline" | "gradient" | "icon">;
  href: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: (index % 5) * 0.06, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02 }}
    >
      <Link
        href={href}
        className={cn(
          "relative flex h-36 flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br p-4 shadow-soft transition-shadow hover:shadow-glow sm:h-44",
          category.gradient,
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-noir-950/55 via-noir-950/10 to-transparent" />
        <span aria-hidden className="absolute right-3 top-3 text-2xl opacity-70">
          {category.icon}
        </span>
        <div className="relative">
          <h3 className="font-display text-lg font-semibold text-champagne-50">
            {category.name}
          </h3>
          <p className="mt-0.5 text-xs text-champagne-100/80">{category.tagline}</p>
        </div>
      </Link>
    </motion.div>
  );
}
