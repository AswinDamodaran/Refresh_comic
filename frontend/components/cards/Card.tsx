import React from 'react'
import type { Comic } from '@/types/comic'
import Image from 'next/image'
import { Rating } from '@smastrom/react-rating'
import RatingReadonly from '../rating/RatingReadonly'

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
        <div className='overflow-hidden rounded-xl w-full p-5 bg-card shadow-xl shadow-black/10 dark:shadow-2xl dark:shadow-black/50 dark:ring-1 dark:ring-white/5'>
            <section className='aspect-3/4 relative  '>
                <Image className='object-cover rounded-xl' src={comic.cover_image_url} fill alt='cover image' />
            </section>
            <section>
                <h2 className='font-semibold line-clamp-2 min-h-12 overflow-hidden'>
                    {comic.title}
                </h2>
                <div className="mt-1 flex items-center gap-1">
                   <RatingReadonly value={4.1}/>
                </div>
            </section>
        </div>
    )
}
