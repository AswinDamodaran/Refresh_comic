import ComicSection from '../ComicSection';
import getComics from '@/api/getComics';
import getGenres from '@/api/getGenres';
import DiscoverFilters from './DiscoverFilters';

const PAGE_SIZE = 18;
type SearchParams = {
  page?: string | string[];
  q?: string | string[];
  genre?: string | string[];
  sort?: string | string[];
};

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

export default async function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const rawPage = first(params.page);
  const query = first(params.q).trim().slice(0, 100);
  const genre = first(params.genre).trim().slice(0, 60);
  const requestedSort = first(params.sort);
  const sort = requestedSort === 'popular' || requestedSort === 'title' ? requestedSort : 'latest';
  const parsedPage = Number(rawPage || 1);
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  let result = { items: [], total: 0, page, limit: PAGE_SIZE } as Awaited<ReturnType<typeof getComics>>;
  let genres: string[] = [];
  try {
    result = await getComics({ page, limit: PAGE_SIZE, search: query, genre, sort });
  } catch (error) {
    console.error('Unable to load comics', error);
  }
  try {
    genres = await getGenres();
  } catch (error) {
    console.error('Unable to load genres', error);
  }

  const paginationParams = new URLSearchParams();
  if (query) paginationParams.set('q', query);
  if (genre) paginationParams.set('genre', genre);
  if (sort !== 'latest') paginationParams.set('sort', sort);
  const paginationPath = paginationParams.size ? `/all?${paginationParams.toString()}` : '/all';

  return <>
    <DiscoverFilters query={query} genre={genre} sort={sort} genres={genres} />
    <ComicSection
      heading={query ? `Results for “${query}”` : 'Latest Releases'}
      comics={result.items}
      currentPage={page}
      hasNextPage={page * PAGE_SIZE < result.total}
      paginationPath={paginationPath}
      emptyMessage="No comics match those filters. Try another search or genre."
    />
  </>;
}
