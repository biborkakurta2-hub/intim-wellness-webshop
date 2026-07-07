export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-busy="true" aria-label="Betöltés">
      <div className="h-8 w-56 animate-pulse rounded-full bg-plum-100" />
      <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded-full bg-plum-50" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-3xl bg-white/70 shadow-soft">
            <div className="aspect-square animate-pulse bg-plum-100/70" />
            <div className="space-y-2 p-4">
              <div className="h-3 w-16 animate-pulse rounded-full bg-plum-50" />
              <div className="h-4 w-full animate-pulse rounded-full bg-plum-100/80" />
              <div className="h-4 w-24 animate-pulse rounded-full bg-plum-50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
