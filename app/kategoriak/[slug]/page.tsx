import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Product } from "@/types/product";
import { categories, getCategory } from "@/lib/data/categories";
import { getProductsByCategory, getVisibleProducts } from "@/lib/data/products";
import { isCategoryDisabled } from "@/lib/config";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/Icon";

/**
 * Category landing pages. Besides real categories this route also serves
 * audience-based collections ("noknek" → every product for women).
 */

const audiencePages: Record<
  string,
  { name: string; intro: string; filter: (product: Product) => boolean; gradient: string; icon: IconName; education: { title: string; body: string } }
> = {
  noknek: {
    name: "Nőknek",
    intro:
      "Gondosan válogatott kollekció nőknek: halk vibrátorok, letisztult fehérneműk, ápoló síkosítók – minden, ami az önismerethez és a törődéshez kell.",
    filter: (product) => product.audience === "women" || product.audience === "unisex",
    gradient: "from-plum-900 via-noir-900 to-noir-800",
    icon: "female",
    education: {
      title: "Első vásárlás? Semmi gond.",
      body: "A kezdőbarát címkével jelölt termékeink kifejezetten az első felfedezéshez készültek. Ha bizonytalan vagy, a 2 perces ajánló kvízünk személyre szabott választ ad.",
    },
  },
};

// Sensitive/disabled categories are excluded from prerendering and 404 hard.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...categories
      .filter((category) => !category.isSensitive && !isCategoryDisabled(category.slug))
      .map((category) => ({ slug: category.slug })),
    ...Object.keys(audiencePages).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const audiencePage = audiencePages[slug];
  if (audiencePage) return { title: audiencePage.name, description: audiencePage.intro };
  const category = getCategory(slug);
  if (!category || category.isSensitive || isCategoryDisabled(category.slug)) {
    return { title: "Kategória nem található" };
  }
  return { title: category.name, description: category.intro };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const audiencePage = audiencePages[slug];
  const category = getCategory(slug);

  if (!audiencePage && (!category || category.isSensitive || isCategoryDisabled(category.slug))) {
    notFound();
  }

  const meta = audiencePage ?? {
    name: category!.name,
    intro: category!.intro,
    gradient: category!.gradient,
    icon: category!.icon,
    education: category!.education,
    filter: undefined,
  };

  const products = audiencePage
    ? getVisibleProducts().filter(audiencePage.filter)
    : getProductsByCategory(category!.slug);

  const bestsellers = products
    .filter((product) => product.isBestseller)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 4);
  const beginnerFriendly = products
    .filter((product) => product.beginnerFriendly && !product.isBestseller)
    .slice(0, 4);
  const premiumPicks = products
    .filter((product) => product.premium || product.luxury)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 4);

  return (
    <div>
      {/* Category hero */}
      <header className={`relative overflow-hidden bg-gradient-to-br ${meta.gradient} px-4 py-16 sm:px-6`}>
        <div className="absolute inset-0 bg-noir-950/35" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Morzsamenü" className="mb-4 text-sm text-champagne-100/70">
            <Link href="/" className="hover:text-champagne-50">Főoldal</Link>
            <span aria-hidden> / </span>
            <span className="text-champagne-50">{meta.name}</span>
          </nav>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne-50/20 text-gold-300">
            <Icon name={meta.icon} size={24} />
          </span>
          <h1 className="mt-4 font-display text-3xl text-champagne-50 sm:text-4xl">
            {meta.name}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-champagne-100/85">{meta.intro}</p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {bestsellers.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <h2 className="font-display text-2xl text-noir-900">Bestsellerek</h2>
              <Badge variant="gold">Vásárlói kedvencek</Badge>
            </div>
            <ProductGrid products={bestsellers} />
          </section>
        )}

        {beginnerFriendly.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <h2 className="font-display text-2xl text-noir-900">
                Kezdőbarát választások
              </h2>
              <Badge variant="outline">Biztonságos első lépés</Badge>
            </div>
            <ProductGrid products={beginnerFriendly} />
          </section>
        )}

        {premiumPicks.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <h2 className="font-display text-2xl text-noir-900">
                Prémium válogatás
              </h2>
              <Badge variant="gold">Prémium</Badge>
            </div>
            <ProductGrid products={premiumPicks} />
          </section>
        )}

        {/* Educational block */}
        <section className="mt-12 rounded-2xl border border-noir-900/8 bg-champagne-100/50 p-8 sm:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mt-2 font-display text-2xl text-noir-900">
              {meta.education.title}
            </h2>
            <p className="mt-3 leading-relaxed text-noir-600">{meta.education.body}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/utmutato" className={buttonClasses("outline")}>
                Útmutatók böngészése
              </Link>
              <Link href="/kviz" className={buttonClasses("primary")}>
                Kitöltöm az ajánlót
              </Link>
            </div>
          </div>
        </section>

        {/* Full listing */}
        <section className="mt-12 pb-4">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="font-display text-2xl text-noir-900">
              Minden termék ebben a kategóriában
            </h2>
            {category && (
              <Link
                href={`/termekek?kategoria=${category.slug}`}
                className="text-sm font-medium text-plum-700 hover:text-plum-900"
              >
                Szűrés és rendezés →
              </Link>
            )}
          </div>
          <ProductGrid products={products} />
        </section>
      </div>
    </div>
  );
}
