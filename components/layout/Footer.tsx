import Link from "next/link";
import { shopConfig } from "@/lib/config";
import { NewsletterForm } from "./NewsletterForm";
import { Icon } from "@/components/ui/Icon";

const columns = [
  {
    title: "Vásárlás",
    links: [
      { href: "/termekek", label: "Minden termék" },
      { href: "/kategoriak/vibratorok", label: "Vibrátorok" },
      { href: "/kategoriak/sikositok", label: "Síkosítók" },
      { href: "/kategoriak/ajandekcsomagok", label: "Ajándékcsomagok" },
      { href: "/csomagepito", label: "Csomagépítő" },
      { href: "/kviz", label: "Termékajánló kvíz" },
    ],
  },
  {
    title: "Segítség",
    links: [
      { href: "/gyik", label: "Gyakori kérdések" },
      { href: "/gyik#diszkret-szallitas", label: "Diszkrét szállítás" },
      { href: "/gyik#visszakuldes", label: "Visszaküldés" },
      { href: "/utmutato", label: "Útmutatók kezdőknek" },
      { href: "/kapcsolat", label: "Ügyfélszolgálat" },
    ],
  },
  {
    title: "Jogi információk",
    links: [
      { href: "/adatvedelem", label: "Adatkezelési tájékoztató" },
      { href: "/aszf", label: "ÁSZF" },
      { href: "/adatvedelem#cookie", label: "Cookie tájékoztató" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-noir-950 text-champagne-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-display text-2xl font-semibold text-champagne-50">
              {shopConfig.shortName}
              <span className="ml-2 text-xs font-normal uppercase tracking-[0.25em] text-plum-300">
                intim wellness
              </span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-champagne-200/70">
              Diszkrét vásárlás, prémium élmény. Nem kell kellemetlenül érezned
              magad — nálunk az intim vásárlás természetes és diszkrét.
            </p>
            <div className="mt-6">
              <p className="text-sm font-semibold text-champagne-100">
                Iratkozz fel diszkrét hírlevelünkre
              </p>
              <p className="mb-3 mt-1 text-xs text-champagne-200/60">
                {shopConfig.newsletterDiscountPercent}% kedvezmény az első rendelésedből.
                Semleges feladó, bármikor leiratkozhatsz.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold uppercase tracking-wider text-plum-300">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-champagne-200/80 transition-colors hover:text-champagne-50"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-champagne-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {shopConfig.name} · Kizárólag 18 éven
            felülieknek · Minden jog fenntartva
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-champagne-50/15 px-3 py-1">18+</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-50/15 px-3 py-1">
              <Icon name="package" size={13} /> Diszkrét csomagolás
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-50/15 px-3 py-1">
              <Icon name="lock" size={13} /> Biztonságos fizetés
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
