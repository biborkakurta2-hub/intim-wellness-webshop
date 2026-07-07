"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart/store";
import { shopConfig } from "@/lib/config";
import { SearchBar } from "./SearchBar";

const navigation = [
  { href: "/termekek", label: "Termékek" },
  { href: "/kategoriak/noknek", label: "Nőknek" },
  { href: "/kategoriak/ferfi-jatekszerek", label: "Férfiaknak" },
  { href: "/kategoriak/paros-jatekok", label: "Pároknak" },
  { href: "/kviz", label: "Ajánló kvíz" },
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
    <header className="glass sticky top-0 z-70 shadow-soft">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-full p-2 text-plum-900 transition-colors hover:bg-plum-100/60 lg:hidden"
          aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"}
          aria-expanded={menuOpen}
        >
          <span aria-hidden className="block text-xl leading-none">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>

        <Link href="/" className="flex items-baseline gap-1.5">
          <span className="font-display text-xl font-semibold tracking-tight text-plum-950">
            {shopConfig.shortName}
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.25em] text-plum-500 sm:block">
            intim wellness
          </span>
        </Link>

        <nav aria-label="Fő navigáció" className="ml-4 hidden flex-1 lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-noir-700 transition-colors hover:bg-plum-100/70 hover:text-plum-900"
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
          className="relative ml-auto rounded-full p-2 text-plum-900 transition-colors hover:bg-plum-100/60 md:ml-0"
          aria-label={`Kosár megnyitása (${itemCount} tétel)`}
        >
          <span aria-hidden className="text-xl leading-none">
            🛍
          </span>
          {itemCount > 0 && (
            <motion.span
              key={itemCount}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-burgundy-700 text-[10px] font-bold text-white"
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
            className="overflow-hidden border-t border-plum-100/60 lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <div className="pb-3 md:hidden">
                <SearchBar onNavigate={() => setMenuOpen(false)} />
              </div>
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-noir-800 transition-colors hover:bg-plum-100/70"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
