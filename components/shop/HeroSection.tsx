"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonClasses } from "@/components/ui/button";

const floatingCards = [
  { icon: "✨", label: "Halk és elegáns", className: "left-[6%] top-[18%]" },
  { icon: "📦", label: "Diszkrét csomag", className: "right-[8%] top-[24%]" },
  { icon: "🌱", label: "Kezdőbarát", className: "left-[12%] bottom-[20%]" },
  { icon: "💎", label: "Prémium minőség", className: "right-[12%] bottom-[16%]" },
];

export function HeroSection() {
  return (
    <section className="hero-gradient relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div className="absolute inset-0 bg-noir-950/20" />

      {/* Floating trust chips – hidden on small screens */}
      {floatingCards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + index * 0.15, duration: 0.6 }}
          className={`absolute hidden lg:block ${card.className}`}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
            className="glass-dark flex items-center gap-2 rounded-full px-4 py-2 text-sm text-champagne-100"
          >
            <span aria-hidden>{card.icon}</span>
            {card.label}
          </motion.div>
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold uppercase tracking-[0.35em] text-champagne-200/90"
        >
          Prémium intim wellness · Magyarország
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-5 font-display text-4xl font-semibold leading-tight text-champagne-50 sm:text-5xl lg:text-6xl"
        >
          Diszkrét, modern és{" "}
          <span className="text-gradient">magabiztos</span> intim vásárlás
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-champagne-100/85 sm:text-lg"
        >
          Elegáns termékek, bizalmas rendelés, kezdőbarát ajánlók. Nem kell
          kellemetlenül érezned magad — nálunk az intim vásárlás természetes és
          diszkrét.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link href="/termekek" className={buttonClasses("gold", "lg")}>
            Felfedezem a termékeket
          </Link>
          <Link
            href="/kviz"
            className={buttonClasses(
              "outline",
              "lg",
              "border-champagne-200/60 text-champagne-50 hover:bg-white/10 hover:border-champagne-100",
            )}
          >
            Kitöltöm az ajánlót
          </Link>
        </motion.div>
      </div>

      {/* Sticky mobile CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed inset-x-4 bottom-4 z-60 sm:hidden"
      >
        <Link
          href="/kviz"
          className={buttonClasses("gold", "lg", "w-full shadow-glow")}
        >
          ✨ Segítünk választani – 2 perces kvíz
        </Link>
      </motion.div>
    </section>
  );
}
