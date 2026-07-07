import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPairsWellWith,
  getProduct,
  getSimilarProducts,
  getVisibleProducts,
} from "@/lib/data/products";
import { getCategory } from "@/lib/data/categories";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductGrid } from "@/components/shop/ProductGrid";

/**
 * Fully static catalog: only visible products are prerendered, and unknown or
 * admin-disabled slugs return a hard 404 (dynamicParams = false).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || !product.isEnabled || product.isSensitiveCategory) {
    return { title: "A termék nem található" };
  }
  return {
    title: `${product.name} – ${product.brand}`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || !product.isEnabled || product.isSensitiveCategory) notFound();

  const category = getCategory(product.category);
  const pairsWellWith = getPairsWellWith(product);
  const similar = getSimilarProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav aria-label="Morzsamenü" className="mb-6 text-sm text-noir-500">
        <Link href="/" className="hover:text-plum-700">Főoldal</Link>
        <span aria-hidden> / </span>
        <Link href="/termekek" className="hover:text-plum-700">Termékek</Link>
        {category && (
          <>
            <span aria-hidden> / </span>
            <Link href={`/kategoriak/${category.slug}`} className="hover:text-plum-700">
              {category.name}
            </Link>
          </>
        )}
        <span aria-hidden> / </span>
        <span className="text-noir-800">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      {pairsWellWith.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 font-display text-2xl font-semibold text-plum-950">
            Tökéletes párosítás
          </h2>
          <p className="-mt-3 mb-5 text-sm text-noir-500">
            Ezekkel a kiegészítőkkel lesz teljes az élmény.
          </p>
          <ProductGrid products={pairsWellWith} />
        </section>
      )}

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 font-display text-2xl font-semibold text-plum-950">
            Hasonló termékek
          </h2>
          <ProductGrid products={similar} />
        </section>
      )}
    </div>
  );
}
