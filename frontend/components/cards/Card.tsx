import React from 'react'
import type { Comic } from '@/types/comic'
import Image from 'next/image'
import ComicRating from '../rating/ComicRating'
import Link from 'next/link'

interface CardProps {
    comic: Comic
}
// comic api response
//   id: number;
//   title: string;
//   description: string;
//   genre: string | null;
//   cover_image_url: string;
//   banner_image_url: string;
//   created_at: string;
//   updated_at: string;

export default function Card({ comic }: CardProps) {
    return (
        <article className='group overflow-hidden rounded-2xl border border-border/70 bg-card p-2.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/30'>
            <Link href={`/comics/${comic.id}`} aria-label={`View ${comic.title}`} className='block aspect-3/4 relative overflow-hidden rounded-xl bg-muted'>
                <Image className='object-cover transition duration-500 group-hover:scale-[1.04]' src={comic.cover_image_url} fill alt={`${comic.title} cover`} sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 16vw" />
            </Link>
            <section className='px-1 pb-1 pt-3'>
                <h2 className='min-h-12 line-clamp-2 text-sm font-semibold leading-5 sm:text-base'>
                  <Link href={`/comics/${comic.id}`} className="transition-colors hover:text-primary">
                    {comic.title}
                  </Link>
                </h2>
                <ComicRating
                    comicId={comic.id}
                    average={comic.rating_average}
                    count={comic.rating_count}
                    isSample={comic.rating_is_sample}
                />
            </section>
        </article>
    )
}
