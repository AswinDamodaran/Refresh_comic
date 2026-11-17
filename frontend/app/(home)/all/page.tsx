import React from 'react';
import ComicSection from '../ComicSection';
import getComics from '@/api/getComics';

const PAGE_SIZE = 18;


export default async function Page({ searchParams }: { searchParams: { page?: string } }) {
  const { page: pageParam } = await searchParams;

  const parsedPage = Number(pageParam ?? 1);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const result = await getComics({ page, limit: PAGE_SIZE });

  return (
    <div>
      <ComicSection
        heading="Latest Releases"
        comics={result.items}
        currentPage={page}
        hasNextPage={page * PAGE_SIZE < result.total}
        paginationPath="/all"
      />
    </div>
  );
}
