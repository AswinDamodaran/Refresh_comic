import getComics from "@/api/getComics";
import HeroCarousel from "./HeroCarousel";
import getPopularComics from "@/api/getPopularComics";

export default async function Hero() {
  const comics = await getPopularComics(10);

  return (
    <div className="max-w-screen-2xl w-full mx-auto relative">
      <HeroCarousel comics={comics} />
    </div>
  );
}