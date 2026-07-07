import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/data/blog";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Útmutatók és tudástár",
  description:
    "Ízléses, gyakorlatias útmutatók az intim wellness világához: termékválasztás, anyagok, tisztítás, kezdőbarát BDSM és még sok más.",
};

export default function BlogListPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <h1 className="font-display text-3xl font-semibold text-plum-950 sm:text-4xl">
          Útmutatók és tudástár
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-noir-500">
          A magabiztos döntés tudással kezdődik. Tapintatos, gyakorlatias cikkek –
          reklámszöveg és túlzások nélkül.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/utmutato/${post.slug}`}
            className="group flex flex-col rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60 transition-all hover:-translate-y-1 hover:shadow-glow"
          >
            <Badge variant="plum" className="self-start">{post.category}</Badge>
            <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-noir-900 group-hover:text-plum-800">
              {post.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-noir-500">{post.excerpt}</p>
            <p className="mt-4 text-xs text-noir-400">{post.readMinutes} perc olvasás →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
