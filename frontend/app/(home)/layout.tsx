import Navbar from "@/components/navbar/main";
import { ReactNode } from "react";

export default function HomeLayout({ children }: { children: ReactNode }) {
    return <section>
        <Navbar />
        {children}
    </section>
}