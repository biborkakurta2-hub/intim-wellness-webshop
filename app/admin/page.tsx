import Link from "next/link";
import { getVisibleProducts, products } from "@/lib/data/products";
import { formatPrice } from "@/lib/config";

/**
 * Admin overview. The KPI numbers are demo placeholders – production reads
 * them from Order/QuizResult aggregations (see prisma schema).
 */
export default function AdminOverviewPage() {
  const visible = getVisibleProducts();
  const bestsellers = visible
    .filter((product) => product.isBestseller)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 5);
  const mostRecommended = visible
    .filter((product) => product.isRecommended)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 5);
  const lowStock = visible.filter((product) => product.stock <= 5);

  const kpis = [
    { label: "Termékek", value: String(products.length), hint: `${visible.length} látható` },
    { label: "Rendelések (30 nap)", value: "128", hint: "demó adat" },
    { label: "Kvíz kitöltések (30 nap)", value: "342", hint: "demó adat" },
    { label: "Kvíz → kosár konverzió", value: "38%", hint: "demó adat" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-3xl bg-white/80 p-5 shadow-soft ring-1 ring-plum-100/60">
            <p className="text-xs font-medium uppercase tracking-wider text-noir-500">
              {kpi.label}
            </p>
            <p className="mt-1 font-display text-3xl font-semibold text-plum-950">{kpi.value}</p>
            <p className="mt-0.5 text-xs text-noir-400">{kpi.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
          <h2 className="font-display text-lg font-semibold text-plum-950">Bestsellerek</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {bestsellers.map((product, index) => (
              <li key={product.slug} className="flex items-center justify-between gap-3">
                <span className="text-noir-700">
                  <span className="mr-2 font-semibold text-plum-500">{index + 1}.</span>
                  {product.name}
                </span>
                <span className="whitespace-nowrap text-noir-500">
                  {formatPrice(product.price)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
          <h2 className="font-display text-lg font-semibold text-plum-950">
            Legtöbbet ajánlott termékek
          </h2>
          <p className="mt-1 text-xs text-noir-400">
            A kvíz-ajánlásokban leggyakrabban szereplő termékek.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {mostRecommended.map((product, index) => (
              <li key={product.slug} className="flex items-center justify-between gap-3">
                <span className="text-noir-700">
                  <span className="mr-2 font-semibold text-plum-500">{index + 1}.</span>
                  {product.name}
                </span>
                <span className="whitespace-nowrap text-noir-500">
                  pop. {product.popularityScore}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {lowStock.length > 0 && (
        <section className="rounded-3xl bg-rose-50 p-6 ring-1 ring-rose-200/70">
          <h2 className="font-display text-lg font-semibold text-rose-900">
            ⚠ Alacsony készlet ({lowStock.length})
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-noir-700">
            {lowStock.map((product) => (
              <li key={product.slug} className="flex justify-between">
                <span>{product.name}</span>
                <span className="font-semibold text-rose-800">{product.stock} db</span>
              </li>
            ))}
          </ul>
          <Link
            href="/admin/termekek"
            className="mt-4 inline-block text-sm font-medium text-rose-900 underline-offset-2 hover:underline"
          >
            Készletkezelés →
          </Link>
        </section>
      )}
    </div>
  );
}
