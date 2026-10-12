import Link from 'next/link'
import React from 'react'
import Logo from "../Logo"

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
            className={`pt-3 text-sm font-medium hover:opacity-110 transition-all duration-300 hover:scale-110 ${className}`}
        >
            {children}
        </Link>
    );
};

export default function Navbar() {



    return (
        <nav className='flex justify-center px-5 py-2'>
            <main className='flex items-center gap-7  px-6 pb-2 rounded-b-4xl shadow-lg shadow-primary/30'>
                <section className='flex items-center gap-5 '>
                    <NavLink className='pt-5' href={""} >BookMarks</NavLink>
                    <NavLink className='pt-3' href={""} >Latest</NavLink>
                </section>
                <a href='/' className=' rounded-full shadow-md transition-all duration-300 hover:scale-110 cursor-pointer'>
                    <Logo />
                </a>
                <section className='flex items-center gap-5 '>
                    <NavLink className='pt-3' href={""} >Popular</NavLink>
                    <NavLink className='pt-5' href={""} >Profile</NavLink>
                </section>
            </main>
        </nav>
    )
}
