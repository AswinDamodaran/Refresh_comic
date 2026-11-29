"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import type { Comic } from "@/types/comic";
import Autoplay from 'embla-carousel-autoplay'
import Fade from "embla-carousel-fade";
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link";

interface HeroCarouselProps {
    comics: Comic[];
}

export default function HeroCarousel({ comics }: HeroCarouselProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
    },
        [
            Autoplay({
                delay: 9000,
                stopOnInteraction: false,
            }),
            Fade(),
        ]
    );

    const scrollPrev = () => emblaApi?.scrollPrev();
    const scrollNext = () => emblaApi?.scrollNext();

    if (comics.length === 0) return (
        <section className="mx-auto flex min-h-72 max-w-screen-2xl items-center bg-gradient-to-br from-orange-950 via-stone-900 to-stone-950 px-6 py-16 text-white md:min-h-[28rem] md:px-16">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">Panel · Comics for every kind of reader</p><h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">Find a story that stays with you.</h1><p className="mt-4 max-w-lg text-white/70">Explore a growing library of worlds, heroes, and unforgettable turns.</p><Link href="/all" className="mt-7 inline-flex rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primary/90">Explore comics</Link></div>
        </section>
    );

    return (
        <section className="w-full overflow-hidden">
            <div ref={emblaRef} className="overflow-hidden">
                <div className="flex">
                    {comics.map((comic) => (
                        <div
                            key={comic.id}
                            className="min-w-0 flex-[0_0_100%]"
                        >

                            <div className="relative aspect-16/6 w-full">
                                <Image
                                    src={comic.banner_image_url}
                                    alt={comic.title}
                                    fill
                                    priority
                                    className="object-cover"
                                    sizes="100vw"
                                />

                                <div className="absolute inset-0 bg-black/40" />

                                <div className="absolute inset-0 flex items-end p-6 md:p-10">
                                    <div className="text-white">
                                        <div className="flex items-baseline gap-6">
                                            <h1 className="text-2xl font-bold md:text-4xl">
                                                {comic.title}
                                            </h1>
                                            <Link
                                                href={`/comics/${comic.id}`}
                                                className=" opacity-90 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:opacity-100 hover:scale-110"
                                            >
                                                Read now
                                            </Link>
                                        </div>

                                        <p className="mt-2 max-w-xl text-sm text-white/80 md:text-base">
                                            {comic.description}
                                        </p>
                                    </div>

                                </div>
                                <button
                                    onClick={scrollPrev}
                                    className="rounded  absolute top-1/2 -translate-y-1/2 left-10"
                                >
                                    <ChevronLeft size={30} className=" opacity-50 hover:scale-125 hover:opacity-100 transition-all duration-400" />
                                </button>
                                <button
                                    onClick={scrollNext}
                                    className="rounded   top-1/2 -translate-y-1/2 right-10 absolute"
                                >
                                    <ChevronRight size={30} className=" opacity-50 hover:scale-125 hover:opacity-100 transition-all duration-400" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>





        </section>
    );
}
