const placeholders = Array.from({ length: 18 });

function ComicCardSkeleton() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card p-5 shadow-xl shadow-black/10 dark:shadow-2xl dark:shadow-black/50 dark:ring-1 dark:ring-white/5">
      <div className="aspect-3/4 animate-pulse rounded-xl bg-muted" />
      <div className="mt-3 space-y-2">
        <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading comics" className="flex flex-1 flex-col font-sans text-foreground">
      <div className="mx-auto aspect-16/6 w-full max-w-screen-2xl animate-pulse bg-muted" />

      <section className="px-2 md:px-5 md:py-2">
        <div className="mx-auto rounded-2xl pt-3">
          <div className="mb-3 h-7 w-48 animate-pulse rounded bg-muted" />
          <div className="mx-auto grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-6">
            {placeholders.map((_, index) => (
              <ComicCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
