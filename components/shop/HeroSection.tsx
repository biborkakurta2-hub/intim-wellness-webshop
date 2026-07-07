"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonClasses } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/Icon";

const assurances: { icon: IconName; label: string }[] = [
  { icon: "package", label: "Diszkrét csomagolás" },
  { icon: "lock", label: "Bizalmas rendelés" },
  { icon: "truck", label: "Gyors, követhető szállítás" },
];

export function HeroSection() {
  return (
    <section className="hero-gradient grain relative overflow-hidden">
      <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pb-28 sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow text-champagne-300"
        >
          Prémium intim wellness · Magyarország
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-[1.08] text-champagne-50 sm:text-5xl lg:text-6xl"
        >
          Diszkrét, modern és{" "}
          <span className="text-gradient">magabiztos</span> intim vásárlás
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-champagne-100/80 sm:text-base"
        >
          Gondosan válogatott termékek a magabiztos, diszkrét vásárláshoz.
          Bizalmas rendelés, semleges csomagolás, tapintatos ajánlások.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap justify-center gap-3"
        >
          <Link href="/termekek" className={buttonClasses("gold", "lg")}>
            Termékek felfedezése
          </Link>
          <Link
            href="/kviz"
            className={buttonClasses("outline-light", "lg")}
          >
            Termékkereső indítása
          </Link>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-champagne-50/12 pt-8"
        >
          {assurances.map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-[13px] text-champagne-100/75">
              <Icon name={item.icon} size={17} className="text-gold-300" />
              {item.label}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Sticky mobile CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="fixed inset-x-4 bottom-4 z-60 sm:hidden"
      >
        <Link href="/kviz" className={buttonClasses("gold", "lg", "w-full shadow-glow")}>
          Termékkereső – 2 perc
        </Link>
      </motion.div>
    </section>
  );
}
