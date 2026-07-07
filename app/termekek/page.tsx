import type { Metadata } from "next";
import { ProductBrowser, type SortKey } from "@/components/shop/ProductBrowser";

export const metadata: Metadata = {
  title: "Minden termék",
  description:
    "Böngéssz prémium intim wellness termékeink között: vibrátorok, síkosítók, fehérneműk, páros játékok és még sok más – diszkrét szállítással.",
};

const validSorts: SortKey[] = [
  "bestseller",
  "price-asc",
  "price-desc",
  "new",
  "value",
  "discreet",
  "beginner",
  "premium",
];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ kategoria?: string; rendezes?: string }>;
}) {
  const params = await searchParams;
  const sort = validSorts.includes(params.rendezes as SortKey)
    ? (params.rendezes as SortKey)
    : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-plum-950 sm:text-4xl">
          Termékeink
        </h1>
        <p className="mt-2 max-w-2xl text-noir-500">
          Válassz magabiztosan, egyszerűen, biztonságosan. Minden termékünk
          testbarát anyagból készül, és diszkrét csomagolásban érkezik.
        </p>
      </header>
      <ProductBrowser initialCategory={params.kategoria} initialSort={sort} />
    </div>
  );
}
