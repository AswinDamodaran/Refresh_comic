import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Eye } from 'lucide-react';
import { fetchBackend } from '@/api/server';
import type { ComicDetail } from '@/types/comic';

export default async function ComicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  let comic: ComicDetail;
  try { comic = await fetchBackend<ComicDetail>(`comics/${id}`); }
  catch { notFound(); }

  const chapters = [...(comic.chapters ?? [])].sort((a, b) => a.chapter_number - b.chapter_number);
  return <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-7 md:py-14">
    <Link href="/all" className="mb-7 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"><ArrowLeft size={16}/> Back to discover</Link>
    <section className="grid gap-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 md:grid-cols-[minmax(200px,280px)_1fr] md:gap-10">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl bg-muted shadow-lg"><Image src={comic.cover_image_url} alt={`${comic.title} cover`} fill unoptimized className="object-cover" sizes="280px" /></div>
      <div className="flex flex-col justify-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">{comic.genre || 'Comic'}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{comic.title}</h1>
        <p className="mt-5 max-w-2xl whitespace-pre-line leading-7 text-muted-foreground">{comic.description || 'A new story is waiting to be discovered.'}</p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm text-muted-foreground"><span className="inline-flex items-center gap-2"><BookOpen size={16}/>{chapters.length} chapters</span><span className="inline-flex items-center gap-2"><Eye size={16}/>{comic.views.toLocaleString()} reads</span></div>
        {chapters[0] && <Link href={`/chapters/${chapters[0].id}`} className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:brightness-110">Start reading <BookOpen size={17}/></Link>}
      </div>
    </section>
    <section className="mt-12"><div className="mb-5"><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">The reading list</p><h2 className="mt-1 text-2xl font-bold">Chapters</h2></div>
      {chapters.length ? <ol className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">{chapters.map(chapter => <li key={chapter.id}><Link href={`/chapters/${chapter.id}`} className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-muted/60"><span className="font-medium">Chapter {chapter.chapter_number}{chapter.title ? ` · ${chapter.title}` : ''}</span><span className="text-sm text-muted-foreground">Read chapter →</span></Link></li>)}</ol> : <p className="rounded-2xl border border-dashed border-border px-6 py-12 text-center text-muted-foreground">No chapters are available yet.</p>}
    </section>
  </main>;
}
