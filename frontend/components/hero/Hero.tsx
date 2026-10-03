import getComics from "@/api/getComics";
import HeroCarousel from "./HeroCarousel";

export default async function Hero() {
  const comics = await getComics();

  return (
    <div className="max-w-screen-2xl w-full mx-auto relative">
      <HeroCarousel comics={comics} />
    </div>
  );
}