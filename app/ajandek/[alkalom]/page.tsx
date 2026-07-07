import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getVisibleProducts } from "@/lib/data/products";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * Occasion-based gift landing pages (Valentine's day, Christmas, birthday…).
 * New occasions only need a new entry here – the layout is shared.
 */
const occasions: Record<
  string,
  { title: string; subtitle: string; badge: string; gradient: string }
> = {
  "valentin-nap": {
    title: "Valentin-napi ajándékkalauz",
    subtitle:
      "Romantikus, ízléses meglepetések pároknak – a masszázsolajtól a közös élményt adó szettekig. Diszkrét csomagolásban, hogy a meglepetés tényleg meglepetés maradjon.",
    badge: "💝 Valentin-nap",
    gradient: "from-rose-500 via-burgundy-500 to-plum-700",
  },
  karacsony: {
    title: "Karácsonyi ajándékkalauz",
    subtitle:
      "Elegáns ajándékdobozok és prémium válogatások a fa alá – természetesen teljesen semleges csomagolásban.",
    badge: "🎄 Karácsony",
    gradient: "from-burgundy-700 via-plum-700 to-gold-400",
  },
  szulinap: {
    title: "Születésnapi ajándékötletek",
    subtitle:
      "Játékos és kényeztető ajándékok születésnapra – kezdőbarát válogatással, hogy biztosan ne lőj mellé.",
    badge: "🎂 Születésnap",
    gradient: "from-plum-600 via-rose-400 to-champagne-300",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(occasions).map((alkalom) => ({ alkalom }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ alkalom: string }>;
}): Promise<Metadata> {
  const { alkalom } = await params;
  const occasion = occasions[alkalom];
  if (!occasion) return { title: "Az oldal nem található" };
  return { title: occasion.title, description: occasion.subtitle };
}

export default async function GiftOccasionPage({
  params,
}: {
  params: Promise<{ alkalom: string }>;
}) {
  const { alkalom } = await params;
  const occasion = occasions[alkalom];
  if (!occasion) notFound();

  const products = getVisibleProducts();
  const giftBoxes = products
    .filter((product) => product.category === "ajandekcsomagok")
    .slice(0, 4);
  const couples = products
    .filter((product) => product.category === "paros-jatekok" && product.beginnerFriendly)
    .slice(0, 4);
  const premium = products
    .filter((product) => product.premium || product.luxury)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 4);

  return (
    <div>
      <header className={`relative overflow-hidden bg-gradient-to-br ${occasion.gradient} px-4 py-16 text-center sm:px-6`}>
        <div className="absolute inset-0 bg-noir-950/30" />
        <div className="relative mx-auto max-w-2xl">
          <Badge variant="gold">{occasion.badge}</Badge>
          <h1 className="mt-4 font-display text-3xl font-semibold text-champagne-50 sm:text-4xl">
            {occasion.title}
          </h1>
          <p className="mt-3 leading-relaxed text-champagne-100/85">{occasion.subtitle}</p>
          <Link href="/kviz" className={buttonClasses("gold", "lg", "mt-6")}>
            Segítünk választani – 2 perces kvíz
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="mt-12">
          <h2 className="mb-5 font-display text-2xl font-semibold text-plum-950">
            Kész ajándékdobozok
          </h2>
          <ProductGrid products={giftBoxes} />
        </section>
        <section className="mt-12">
          <h2 className="mb-5 font-display text-2xl font-semibold text-plum-950">
            Közös élmények pároknak
          </h2>
          <ProductGrid products={couples} />
        </section>
        <section className="mt-12 pb-4">
          <h2 className="mb-5 font-display text-2xl font-semibold text-plum-950">
            Prémium meglepetések
          </h2>
          <ProductGrid products={premium} />
        </section>
      </div>
    </div>
  );
}
