import React from 'react';
import Container from '../../components/Container';
import Card from '../../components/cards/Card';
import Pagination from '@/components/pagination/Pagination';
import type { Comic } from '@/types/comic';

interface ComicSectionProps {
  heading: string;
  comics: Comic[];
  currentPage?: number;
  hasNextPage?: boolean;
  paginationPath?: string;
}

export default function ComicSection({
  heading,
  comics,
  currentPage,
  hasNextPage,
  paginationPath = '/',
}: ComicSectionProps) {
  return (
    <section className="px-2 py-8 md:px-5 md:py-12">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="mb-1 text-xs font-bold uppercase tracking-[0.22em] text-primary">Your next favorite</p><h2 className="text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2></div>
          {comics.length > 0 && <span className="text-sm text-muted-foreground">{comics.length} titles</span>}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 mx-auto">
          {comics.map((comic) => (
            <Card key={comic.id} comic={comic} />
          ))}
        </div>
        {comics.length === 0 && <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center"><h3 className="text-lg font-semibold">Comics are taking a break</h3><p className="mt-2 text-sm text-muted-foreground">We couldn’t load the library right now. Please refresh in a moment.</p></div>}

        {currentPage !== undefined && hasNextPage !== undefined && (
          <div className="flex justify-center items-center py-2">
            <Pagination currentPage={currentPage} hasNextPage={hasNextPage} path={paginationPath} />
          </div>
        )}
      </Container>
    </section>
  );
}
