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
        <nav className='flex justify-between items-center px-5 py-2'>
            <main className='flex items-center gap-7  px-6 pb-2 rounded-b-4xl shadow-lg'>
                <a href='/' className=' rounded-full shadow-md transition-all duration-300 hover:scale-110 cursor-pointer'>
                    <Logo />
                </a>
                <section className='flex items-center gap-5 '>
                    <NavLink href={""} >BookMarks</NavLink>
                    <NavLink href={""} >Latest</NavLink>
                    <NavLink href={""} >Popular</NavLink>
                    <NavLink href={""} >Profile</NavLink>
                </section>
            </main>
            {/* right section */}
            <NavbarRightSide/>
            
        </nav>
    )
}
