import Hero from "@/components/hero/Hero";
import MainSection from "@/app/(home)/ComicSection";
import getComics from "@/api/getComics";
import type { Comic } from "@/types/comic";

const PAGE_SIZE = 18;

interface HomeProps {
    searchParams: Promise<{ page?: string | string[] }>;
}

export default async function Home({ searchParams }: HomeProps) {
    const { page: pageParam } = await searchParams;
    const parsedPage = Number(Array.isArray(pageParam) ? pageParam[0] : pageParam ?? 1);
    const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
    
    let items: Comic[] = [];
    let total = 0;
    try {
        const result = await getComics({ page, limit: PAGE_SIZE });
        items = result.items;
        total = result.total;
    } catch (error) {
        console.error("Unable to load comics", error);
    }

    return (
        <div className="flex flex-col flex-1  font-sans text-foreground">
            <Hero />
            <MainSection
                heading="Latest Releases"
                comics={items}
                currentPage={page}
                hasNextPage={page * PAGE_SIZE < total}
            />
        </div>
    );
}
