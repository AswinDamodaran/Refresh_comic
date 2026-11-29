import HeroCarousel from "./HeroCarousel";
import getPopularComics from "@/api/getPopularComics";

export default async function Hero() {
  let comics: import("@/types/comic").Comic[] = [];
  try { comics = await getPopularComics(10); }
  catch (error) { console.error("Unable to load featured comics", error); }

  return (
    <div className="max-w-screen-2xl w-full mx-auto relative">
      <HeroCarousel comics={comics} />
    </div>
  );
}
