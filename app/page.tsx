import Link from "next/link";
import type { Metadata } from "next";
import { getBestsellers, getStarterKits, getProductsByCategory, getVisibleProducts } from "@/lib/data/products";
import { blogPosts } from "@/lib/data/blog";
import { buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrustBadgeRow } from "@/components/shop/TrustBadge";
import { CategoryCard } from "@/components/shop/CategoryCard";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { HeroSection } from "@/components/shop/HeroSection";

export const metadata: Metadata = {
  title: "Velvet Intim Wellness – Diszkrét, modern és magabiztos intim vásárlás",
};

const homeCategoryLinks = [
  { slug: "noknek", name: "Nőknek", tagline: "Válogatás nőknek", gradient: "from-rose-400 via-plum-400 to-champagne-200", icon: "🌸" },
  { slug: "ferfi-jatekszerek", name: "Férfiaknak", tagline: "Diszkrét férfi wellness", gradient: "from-noir-900 via-plum-800 to-champagne-300", icon: "▲" },
  { slug: "paros-jatekok", name: "Pároknak", tagline: "Közös élmények", gradient: "from-rose-500 via-plum-500 to-champagne-200", icon: "❤" },
  { slug: "vibratorok", name: "Vibrátorok", tagline: "Halk és elegáns", gradient: "from-plum-700 via-rose-400 to-champagne-200", icon: "✨" },
  { slug: "mupeniszek", name: "Műpéniszek", tagline: "Modern formák", gradient: "from-burgundy-800 via-plum-600 to-rose-300", icon: "◆" },
  { slug: "sikositok", name: "Síkosítók", tagline: "A kényelem alapja", gradient: "from-champagne-200 via-rose-200 to-plum-300", icon: "💧" },
  { slug: "fehernemuk", name: "Fehérneműk", tagline: "Editorial elegancia", gradient: "from-rose-300 via-champagne-200 to-plum-400", icon: "🎀" },
  { slug: "harisnyak", name: "Harisnyák", tagline: "Klasszikus nőiesség", gradient: "from-noir-900 via-burgundy-700 to-rose-300", icon: "✦" },
  { slug: "bdsm", name: "BDSM", tagline: "Kezdőbarát belépő", gradient: "from-noir-950 via-burgundy-800 to-gold-300", icon: "🖤" },
  { slug: "ajandekcsomagok", name: "Ajándékcsomagok", tagline: "Kész válogatások", gradient: "from-gold-300 via-champagne-200 to-rose-300", icon: "🎁" },
];

export default function HomePage() {
  const bestsellers = getBestsellers(8);
  const starterKits = getStarterKits().slice(0, 4);
  const couples = getProductsByCategory("paros-jatekok").slice(0, 4);
  const wellness = getVisibleProducts()
    .filter((product) => product.premium || product.category === "intim-wellness")
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 4);

  return (
    <>
      <HeroSection />

      {/* Trust badges */}
      <section aria-label="Miért vásárolj nálunk" className="mx-auto -mt-10 max-w-7xl px-4 sm:px-6">
        <TrustBadgeRow />
      </section>

      {/* Categories */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-plum-950 sm:text-3xl">
              Böngéssz kategóriák szerint
            </h2>
            <p className="mt-1 text-sm text-noir-500">
              Minden kategóriában kezdőbarát, prémium és ár-érték bajnok termékek.
            </p>
          </div>
          <Link href="/termekek" className="hidden text-sm font-medium text-plum-700 hover:text-plum-900 sm:block">
            Minden termék →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {homeCategoryLinks.map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              href={`/kategoriak/${category.slug}`}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="hero-gradient relative overflow-hidden rounded-4xl p-8 text-center shadow-glow sm:p-14">
          <div className="absolute inset-0 bg-noir-950/25" />
          <div className="relative mx-auto max-w-2xl">
            <Badge variant="gold" className="mb-4">✨ A mi különlegességünk</Badge>
            <h2 className="font-display text-3xl font-semibold text-champagne-50 sm:text-4xl">
              Nem tudod, mit válassz?
            </h2>
            <p className="mt-3 text-champagne-100/90">
              Segítünk megtalálni, ami hozzád illik. Hat rövid, tapintatos kérdés –
              és személyre szabott ajánlást kapsz egyezési pontszámmal, kezdőbarát
              magyarázatokkal.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/kviz" className={buttonClasses("gold", "lg")}>
                Kitöltöm az ajánlót
              </Link>
              <Link
                href="/csomagepito"
                className={buttonClasses("outline", "lg", "border-champagne-200/60 text-champagne-50 hover:bg-white/10 hover:border-champagne-100")}
              >
                Csomagot építek
              </Link>
            </div>
            <p className="mt-4 text-xs text-champagne-100/70">
              2 perc · nem kér személyes adatot · azonnali eredmény
            </p>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-plum-950 sm:text-3xl">
              Bestsellerek
            </h2>
            <p className="mt-1 text-sm text-noir-500">Vásárlóink kedvencei – jó okkal.</p>
          </div>
          <Link
            href="/termekek?rendezes=bestseller"
            className="hidden text-sm font-medium text-plum-700 hover:text-plum-900 sm:block"
          >
            Összes bestseller →
          </Link>
        </div>
        <ProductGrid products={bestsellers} />
      </section>

      {/* Starter kits */}
      <section className="mt-16 bg-gradient-to-b from-transparent via-plum-50/60 to-transparent py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 text-center">
            <Badge variant="success" className="mb-3">🌱 Kezdőbarát választás</Badge>
            <h2 className="font-display text-2xl font-semibold text-plum-950 sm:text-3xl">
              Kezdőszettek, amikkel nem lehet mellényúlni
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-noir-500">
              Gondosan összeállított csomagok minden szükséges kiegészítővel –
              síkosítóval, tisztítóval, útmutatóval.
            </p>
          </div>
          <ProductGrid products={starterKits} />
        </div>
      </section>

      {/* Couples */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-plum-950 sm:text-3xl">
              Pároknak
            </h2>
            <p className="mt-1 text-sm text-noir-500">
              Közös élmények, új szikra – kezdőbarát páros termékek.
            </p>
          </div>
          <Link
            href="/kategoriak/paros-jatekok"
            className="hidden text-sm font-medium text-plum-700 hover:text-plum-900 sm:block"
          >
            Teljes páros kollekció →
          </Link>
        </div>
        <ProductGrid products={couples} />
      </section>

      {/* Premium wellness */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="rounded-4xl bg-noir-950 p-8 sm:p-12">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge variant="gold" className="mb-3">💎 Prémium ajánlat</Badge>
              <h2 className="font-display text-2xl font-semibold text-champagne-50 sm:text-3xl">
                Prémium intim wellness
              </h2>
              <p className="mt-1 max-w-xl text-sm text-champagne-200/70">
                Luxus anyagok, halk technológia, időtálló dizájn – önmagadról való
                gondoskodás felsőfokon.
              </p>
            </div>
            <Link
              href="/kategoriak/intim-wellness"
              className={buttonClasses("gold", "md")}
            >
              Felfedezem
            </Link>
          </div>
          <ProductGrid products={wellness} />
        </div>
      </section>

      {/* Educational content */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-plum-950 sm:text-3xl">
              Tudástár – magabiztos döntésekhez
            </h2>
            <p className="mt-1 text-sm text-noir-500">
              Ízléses, gyakorlatias útmutatók kezdőknek és tapasztaltaknak.
            </p>
          </div>
          <Link href="/utmutato" className="hidden text-sm font-medium text-plum-700 hover:text-plum-900 sm:block">
            Összes útmutató →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/utmutato/${post.slug}`}
              className="group rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <Badge variant="plum">{post.category}</Badge>
              <h3 className="mt-3 font-display text-lg font-semibold text-noir-900 group-hover:text-plum-800">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-noir-500">{post.excerpt}</p>
              <p className="mt-3 text-xs text-noir-400">{post.readMinutes} perc olvasás</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="rounded-4xl bg-gradient-to-br from-plum-900 via-plum-800 to-burgundy-900 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-semibold text-champagne-50 sm:text-3xl">
            Diszkrét hírlevél, valódi kedvezmények
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-champagne-200/80">
            10% kedvezmény az első rendelésedből. Semleges feladó, ízléses tartalom,
            bármikor leiratkozhatsz – az e-mail címedet bizalmasan kezeljük.
          </p>
          <div className="mt-6 flex justify-center">
            <NewsletterForm source="homepage" />
          </div>
        </div>
      </section>
    </>
  );
}
