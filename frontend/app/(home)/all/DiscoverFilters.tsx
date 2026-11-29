import { Search, SlidersHorizontal } from "lucide-react";

interface DiscoverFiltersProps {
  query: string;
  genre: string;
  sort: string;
  genres: string[];
}

export default function DiscoverFilters({ query, genre, sort, genres }: DiscoverFiltersProps) {
  return (
    <section className="px-4 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-2xl rounded-2xl border border-border/70 bg-card p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-primary" aria-hidden="true" />
          <div>
            <h1 className="font-semibold tracking-tight">Discover comics</h1>
            <p className="text-sm text-muted-foreground">Search the library, then narrow it down.</p>
          </div>
        </div>
        <form action="/all" method="get" className="grid gap-3 md:grid-cols-[minmax(14rem,1fr)_minmax(10rem,0.55fr)_minmax(10rem,0.55fr)_auto]">
          <label className="flex min-w-0 items-center gap-2 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring/30">
            <Search size={17} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              maxLength={100}
              placeholder="Search titles, stories, or genres"
              aria-label="Search comics"
              className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-input bg-background px-3">
            <span className="sr-only">Filter by genre</span>
            <select name="genre" defaultValue={genre} className="h-11 w-full bg-transparent text-sm outline-none">
              <option value="">All genres</option>
              {genres.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-input bg-background px-3">
            <span className="sr-only">Sort comics</span>
            <select name="sort" defaultValue={sort} className="h-11 w-full bg-transparent text-sm outline-none">
              <option value="latest">Recently updated</option>
              <option value="popular">Most popular</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
          <button type="submit" className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:brightness-105">
            Apply filters
          </button>
        </form>
      </div>
    </section>
  );
}
