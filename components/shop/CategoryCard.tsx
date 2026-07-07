"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/types/product";
import { Icon, type IconName } from "@/components/ui/Icon";

/**
 * Refined category tile: a calm warm card with a fine bronze line icon and
 * editorial label. No colour-blocked gradients or floating shapes.
 */
export function CategoryCard({
  category,
  href,
  index = 0,
}: {
  category: Pick<Category, "name" | "tagline" | "icon">;
  href: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: (index % 5) * 0.05, ease: "easeOut" }}
    >
      <Link
        href={href}
        className="group flex h-full min-h-40 flex-col justify-between rounded-2xl border border-noir-900/8 bg-champagne-50 p-5 transition-colors duration-300 hover:border-noir-900/20 hover:bg-champagne-100"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-noir-900/10 bg-champagne-100 text-plum-600 transition-colors group-hover:border-gold-400/40 group-hover:text-gold-600">
          <Icon name={category.icon as IconName} size={22} />
        </span>
        <div className="mt-4">
          <h3 className="font-display text-base text-noir-900">{category.name}</h3>
          <p className="mt-0.5 text-xs leading-relaxed text-noir-500">{category.tagline}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.16em] text-plum-600 opacity-0 transition-opacity group-hover:opacity-100">
            Megnézem
            <Icon name="arrow-right" size={13} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
