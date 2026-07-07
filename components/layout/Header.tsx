"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart/store";
import { shopConfig } from "@/lib/config";
import { SearchBar } from "./SearchBar";
import { Icon } from "@/components/ui/Icon";

const navigation = [
  { href: "/termekek", label: "Termékek" },
  { href: "/kategoriak/noknek", label: "Nőknek" },
  { href: "/kategoriak/ferfi-jatekszerek", label: "Férfiaknak" },
  { href: "/kategoriak/paros-jatekok", label: "Pároknak" },
  { href: "/kviz", label: "Termékkereső" },
  { href: "/csomagepito", label: "Csomagépítő" },
  { href: "/utmutato", label: "Útmutatók" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openCart = useCart((state) => state.open);
  const itemCount = useCart((state) =>
    state.lines.reduce((sum, line) => sum + line.quantity, 0),
  );

  return (
    <header className="sticky top-0 z-70 border-b border-noir-900/8 bg-champagne-50/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-full p-1.5 text-noir-800 transition-colors hover:bg-champagne-200/70 lg:hidden"
          aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"}
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>

        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl tracking-tight text-noir-900">
            {shopConfig.shortName}
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.28em] text-noir-400 sm:block">
            intim wellness
          </span>
        </Link>

        <nav aria-label="Fő navigáció" className="ml-3 hidden flex-1 lg:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-[13px] font-medium text-noir-600 transition-colors hover:bg-champagne-200/70 hover:text-noir-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden md:block">
          <SearchBar />
        </div>

        <button
          type="button"
          onClick={openCart}
          className="relative ml-auto rounded-full p-1.5 text-noir-800 transition-colors hover:bg-champagne-200/70 md:ml-0"
          aria-label={`Kosár megnyitása (${itemCount} tétel)`}
        >
          <Icon name="bag" size={22} />
          {itemCount > 0 && (
            <motion.span
              key={itemCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-burgundy-700 px-1 text-[10px] font-semibold text-champagne-50"
            >
              {itemCount}
            </motion.span>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            aria-label="Mobil navigáció"
            className="overflow-hidden border-t border-noir-900/8 lg:hidden"
          >
            <div className="space-y-0.5 px-4 py-4">
              <div className="pb-3 md:hidden">
                <SearchBar onNavigate={() => setMenuOpen(false)} />
              </div>
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-noir-800 transition-colors hover:bg-champagne-200/70"
                >
                  {item.label}
                  <Icon name="chevron-right" size={16} className="text-noir-300" />
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
