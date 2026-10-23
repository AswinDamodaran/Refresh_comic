import Hero from "@/components/hero/Hero";
import MainSection from "@/components/mainSection/MainSection";

export default function Home() {
    return (
        <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
            <Hero />
            <MainSection />
        </div>
    );
}