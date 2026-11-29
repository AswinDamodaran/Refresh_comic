import ComicSection from '../ComicSection';
import getComics from '@/api/getComics';

const PAGE_SIZE = 18;
type SearchParams = { page?: string | string[]; q?: string | string[] };

export default async function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const query = (Array.isArray(params.q) ? params.q[0] : params.q ?? '').trim().slice(0, 100);
  const parsedPage = Number(rawPage ?? 1);
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  let result = { items: [], total: 0, page, limit: PAGE_SIZE } as Awaited<ReturnType<typeof getComics>>;
  try {
    result = await getComics({ page, limit: PAGE_SIZE, search: query });
  } catch (error) {
    console.error('Unable to load comics', error);
  }

  return <ComicSection
    heading={query ? `Search results: ${query}` : 'Latest Releases'}
    comics={result.items}
    currentPage={page}
    hasNextPage={page * PAGE_SIZE < result.total}
    paginationPath={query ? `/all?q=${encodeURIComponent(query)}` : '/all'}
  />;
}
