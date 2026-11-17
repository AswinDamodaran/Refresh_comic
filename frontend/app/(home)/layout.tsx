import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/main";
import { ReactNode } from "react";

export default function HomeLayout({ children }: { children: ReactNode }) {
    return <section className="bg-background">
        <Navbar />
        {children}
        <div className="mx-4 my-1 h-px mt-5 bg-primary text-foreground" />
        <Footer />
    </section>
}