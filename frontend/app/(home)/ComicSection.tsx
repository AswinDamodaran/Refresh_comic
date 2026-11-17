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
    <div className="px-2 md:px-5 md:py-2">
      <Container className="rounded-2xl pt-3">
        <div className="font-bold opacity-90 text-xl tracking-wider mb-3">
          {heading}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 mx-auto">
          {comics.map((comic) => (
            <Card key={comic.id} comic={comic} />
          ))}
        </div>

        {currentPage !== undefined && hasNextPage !== undefined && (
          <div className="flex justify-center items-center py-2">
            <Pagination currentPage={currentPage} hasNextPage={hasNextPage} path={paginationPath} />
          </div>
        )}
      </Container>
    </div>
  );
}
