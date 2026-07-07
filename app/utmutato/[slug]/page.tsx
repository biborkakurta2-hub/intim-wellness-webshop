import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogMap, blogPosts } from "@/lib/data/blog";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogMap.get(slug);
  if (!post) return { title: "A cikk nem található" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogMap.get(slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Morzsamenü" className="mb-6 text-sm text-noir-500">
        <Link href="/" className="hover:text-plum-700">Főoldal</Link>
        <span aria-hidden> / </span>
        <Link href="/utmutato" className="hover:text-plum-700">Útmutatók</Link>
      </nav>

      <Badge variant="plum">{post.category}</Badge>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-plum-950 sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-noir-400">{post.readMinutes} perc olvasás</p>

      <div className="prose-sm mt-8 space-y-6">
        {post.sections.map((section, index) => (
          <section key={index}>
            {section.heading && (
              <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
                {section.heading}
              </h2>
            )}
            <p className="leading-relaxed text-noir-700">{section.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-4xl bg-plum-50 p-8 text-center">
        <h2 className="font-display text-xl font-semibold text-plum-950">
          Készen állsz a következő lépésre?
        </h2>
        <p className="mt-2 text-sm text-noir-600">
          A 2 perces ajánló kvízünk személyre szabott, kezdőbarát választ ad.
        </p>
        <Link href="/kviz" className={buttonClasses("primary", "md", "mt-5")}>
          Kitöltöm az ajánlót
        </Link>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-xl font-semibold text-plum-950">
            Olvasd el ezt is
          </h2>
          <ul className="space-y-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/utmutato/${item.slug}`}
                  className="block rounded-2xl bg-white/80 px-5 py-4 shadow-soft ring-1 ring-plum-100/60 transition-colors hover:bg-plum-50"
                >
                  <span className="font-medium text-noir-900">{item.title}</span>
                  <span className="mt-0.5 block text-xs text-noir-500">
                    {item.readMinutes} perc olvasás
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
