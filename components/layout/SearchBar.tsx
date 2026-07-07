"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { getVisibleProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/config";
import { Icon } from "@/components/ui/Icon";

/** Lightweight client-side search across name, brand and category. */
export function SearchBar({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (term.length < 2) return [];
    return getVisibleProducts()
      .filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.brand.toLowerCase().includes(term) ||
          product.shortDescription.toLowerCase().includes(term),
      )
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setFocused(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-xs">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onFocus={() => setFocused(true)}
        placeholder="Keresés a termékek között…"
        aria-label="Termékkeresés"
        className="w-full rounded-full border border-noir-200 bg-champagne-50 py-2 pl-9 pr-4 text-sm text-noir-900 placeholder:text-noir-400 focus:border-noir-400 focus:outline-none focus:ring-2 focus:ring-noir-900/10"
      />
      <Icon
        name="search"
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-noir-400"
      />

      <AnimatePresence>
        {focused && results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-champagne-50 shadow-glow ring-1 ring-noir-900/10"
          >
            {results.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/termekek/${product.slug}`}
                  onClick={() => {
                    setFocused(false);
                    setQuery("");
                    onNavigate?.();
                  }}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-plum-50"
                >
                  <span>
                    <span className="block font-medium text-noir-900">{product.name}</span>
                    <span className="text-xs text-noir-500">{product.brand}</span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-semibold text-plum-800">
                    {formatPrice(product.price)}
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
