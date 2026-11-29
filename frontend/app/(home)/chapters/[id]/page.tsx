import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUp } from 'lucide-react';
import { fetchBackend } from '@/api/server';
import type { ChapterDetail } from '@/types/chapter';

export default async function ReaderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  let chapter: ChapterDetail;
  try { chapter = await fetchBackend<ChapterDetail>(`chapters/${id}`); }
  catch { notFound(); }
  const pages = [...(chapter.pages ?? [])].sort((a, b) => a.page_number - b.page_number);
  return <main className="min-h-screen bg-stone-950 text-white">
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-stone-950/90 px-4 py-3 backdrop-blur sm:px-8"><Link href={`/comics/${chapter.comic_id}`} className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"><ArrowLeft size={16}/> Comic details</Link><p className="text-sm font-semibold">Chapter {chapter.chapter_number}{chapter.title ? ` · ${chapter.title}` : ''}</p><a href="#top" aria-label="Back to top" className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white"><ArrowUp size={17}/></a></header>
    <div id="top" className="mx-auto flex max-w-4xl flex-col items-center px-2 pb-16 pt-5 sm:px-6">{pages.length ? pages.map((page, index) => <Image key={page.id} src={page.image_url} alt={`Page ${page.page_number}`} width={1000} height={1500} unoptimized className="h-auto w-full" sizes="100vw" priority={index === 0}/>) : <p className="py-24 text-center text-white/60">There are no pages in this chapter yet.</p>}</div>
  </main>;
}
