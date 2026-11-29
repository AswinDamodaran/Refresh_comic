import Link from 'next/link'
import React from 'react'
import Logo from "../Logo"
import NavbarRightSide from './NavbarRightSide';


const NavLink = ({
    href,
    children,
    className = "",
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <Link
            href={href}
            className={`pt-3 text-sm font-medium hover:opacity-110 transition-all duration-300 hover:scale-110 hover:text-primary ${className}`}
        >
            {children}
        </Link>
    );
};

export default function Navbar() {



    return (
        <nav className='sticky top-0 z-40 flex items-center justify-between border-b border-border/70 bg-background/90 px-4 py-3 backdrop-blur-xl sm:px-7'>
            <div className='flex items-center gap-4 sm:gap-8'>
                <Link href='/' aria-label="Panel home" className='flex items-center gap-2 text-xl font-black tracking-tight text-foreground'>
                    <Logo />
                    <span className="hidden sm:inline">panel<span className="text-primary">.</span></span>
                </Link>
                <section className='flex items-center gap-5'>
                    <NavLink href="/all">Discover</NavLink>
                </section>
            </div>
            {/* right section */}
            <NavbarRightSide />

        </nav>
    )
}
