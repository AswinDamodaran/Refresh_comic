"use client"
import { Children, ComponentType, ReactNode, useState, useRef } from 'react';
import { Search, X, LogIn, User, LogOut, ChevronRight, LucideProps, CircleUser, Settings, BookBookmark, RotateCcwClock } from 'lucide-react'
import Link from 'next/link';
import useClickOutside from '@/hooks/useClickOutside';
import { useAuth } from '@/context/AuthContext';
import logoutUser from '@/api/logoutUser';
import Image from 'next/image';
import ThemeToggle from '../ThemeToggle';

type LinkProps = {
    href: string,
    children: ReactNode,
    icon: ComponentType<LucideProps>,
}

const NavLink = ({ href, children, icon: Icon }: LinkProps) => {
    return (
        <Link href={href} className={`px-4 py-1 flex justify-between items-center  hover:text-primary hover:bg-primary/5 transition-all duration-300 rounded-sm text-sm font-semibold`} >
            <div className='flex items-center gap-4'>
                <Icon size={21} className='text-foreground' />
                {children}
            </div>
            <ChevronRight size={16} />
        </Link>
    )
}





export default function NavbarRightSide() {

    const [searchIsopen, setSearchIsopen] = useState(false)
    const [profileIsopen, setProfileIsopen] = useState(false)

    const { user, isLoading, logout } = useAuth()

    const profileRef = useRef<HTMLDivElement>(null)
    const searchRef = useRef<HTMLDivElement>(null)

    useClickOutside(
        profileRef,
        () => setProfileIsopen(false),
        profileIsopen
    );
    useClickOutside(
        searchRef,
        () => setSearchIsopen(false),
        searchIsopen
    )

    const handleLogout = async () => {
        setProfileIsopen(false)
        await logout()
    }

    return (
        <div className='flex items-center gap-5 '>
            <div ref={searchRef} className="flex gap-2 transition-all duration-300">
                <div className={`overflow-hidden transition-all duration-500 bg-white/50 rounded-sm px-2 ${searchIsopen ? "w-48 opacity-90" : "w-0 opacity-0"} `}>
                    <input type="text" placeholder='search comics here' aria-label='search comics' tabIndex={searchIsopen ? 0 : -1} className='focus:outline-none py-1' />
                </div>
                <button
                    type="button"
                    aria-label={searchIsopen ? "Close search" : "Open search"}
                    onClick={() => setSearchIsopen((open) => !open)}
                    className="flex shrink-0 items-center justify-center hover:text-primary hover:scale-105 transition-all duration-300"
                >
                    {searchIsopen ? (
                        <X size={20} />
                    ) : (
                        <Search size={20} />
                    )}
                </button>
            </div>
            <ThemeToggle />
            {/* profile section  */}
            {!user ?
                (
                    <div ref={profileRef} className='flex items-center '>
                        <Link href={"/login"} className=' hover:scale-105 hover:text-primary transition-all duration-300 flex items-center gap-2 border-primary border-2 rounded-lg px-2 py-1 text-sm font-semibold'>
                            <LogIn size={14} /><p>Sign in</p>
                        </Link>

                    </div>
                ) : (
                    <div>
                        <div ref={profileRef} className='flex items-center '>
                            <button onClick={() => setProfileIsopen((open) => !open)} className=' hover:scale-105 transition-all duration-300'>
                                <Image alt='default user image' width={35} height={35} src={'/defaultUsersvg.svg'} />
                            </button>
                            {profileIsopen && (
                                <div className=' p-2  absolute opacity-95 rounded-sm right-3 top-17 z-50 min-w-70 bg-popover text-popover-foreground shadow-2xl'>
                                    <div className="absolute -top-1.5 right-4 size-3 rotate-45 bg-popover" />
                                    <div className='flex px-5 py-4 gap-3'>
                                        <Image alt='default user image' width={40} height={40} src={'/defaultUsersvg.svg'} />
                                        <div>
                                            <p className='font-semibold'>RefreshReader108</p>
                                            <p className='text-sm opacity-70'>{user ? user.email : "Refresh user"}</p>
                                        </div>
                                    </div>
                                    <div className="mx-4 my-1 h-px  bg-primary text-foreground" />
                                    <div className=' flex flex-col gap-3 '>
                                        <NavLink href="" icon={CircleUser} >Edit profile </NavLink>
                                        <NavLink href="" icon={Settings}>Settings </NavLink>
                                        <NavLink href="" icon={BookBookmark}>Bookmarks </NavLink>
                                        <NavLink href="" icon={RotateCcwClock}>History </NavLink>
                                    </div>
                                    <div className="mx-4 my-1 h-px mt-5 bg-primary text-foreground" />
                                    <button onClick={handleLogout} className=' mb-1 flex gap-3 text-sm items-center w-full px-5 py-2 mt-2 rounded-sm hover:border-destructive hover:text-destructive hover:bg-destructive/5'>
                                        <LogOut size={21} /> Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )
            }
        </div >
    )
}
