"use client"
import { useState, useRef } from 'react';
import { Search, X, LogIn, LogOut } from 'lucide-react'
import Link from 'next/link';
import useClickOutside from '@/hooks/useClickOutside';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import ThemeToggle from '../ThemeToggle';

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
        <div className='flex items-center gap-3 sm:gap-5'>
            <div ref={searchRef} className="flex items-center gap-2">
                <form action="/all" className={`flex overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 ${searchIsopen ? "w-40 px-3 opacity-100 sm:w-56" : "w-0 border-transparent px-0 opacity-0"}`}>
                    <input name="q" type="search" placeholder='Search comics' aria-label='Search comics' tabIndex={searchIsopen ? 0 : -1} className='w-full bg-transparent py-2 text-sm outline-none focus-visible:outline-none' />
                    {searchIsopen && <button type="submit" aria-label="Submit search" className="text-muted-foreground hover:text-primary"><Search size={16} /></button>}
                </form>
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
            {!isLoading && !user ?
                (
                    <div ref={profileRef} className='flex items-center '>
                        <Link href={"/login"} className=' hover:scale-105 hover:text-primary transition-all duration-300 flex items-center gap-2 border-primary border-2 rounded-lg px-2 py-1 text-sm font-semibold'>
                            <LogIn size={14} /><p>Sign in</p>
                        </Link>

                    </div>
                ) : user ? (
                    <div>
                        <div ref={profileRef} className='flex items-center '>
                            <button type="button" aria-label="Open account menu" aria-expanded={profileIsopen} onClick={() => setProfileIsopen((open) => !open)} className='rounded-full transition hover:scale-105'>
                                <Image alt='default user image' width={35} height={35} src={'/defaultUsersvg.svg'} />
                            </button>
                            {profileIsopen && (
                                <div className=' p-2  absolute opacity-95 rounded-sm right-3 top-17 z-50 min-w-70 bg-popover text-popover-foreground shadow-2xl'>
                                    <div className="absolute -top-1.5 right-4 size-3 rotate-45 bg-popover" />
                                    <div className='flex px-5 py-4 gap-3'>
                                        <Image alt='default user image' width={40} height={40} src={'/defaultUsersvg.svg'} />
                                        <div>
                                            <p className='font-semibold'>Your account</p>
                                            <p className='text-sm opacity-70'>{user ? user.email : "Refresh user"}</p>
                                        </div>
                                    </div>
                                    <div className="mx-4 my-1 h-px  bg-primary text-foreground" />
                                    <div className="mx-4 my-1 h-px bg-border" />
                                    <button type="button" onClick={handleLogout} className='mb-1 flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm transition hover:bg-destructive/10 hover:text-destructive'>
                                        <LogOut size={21} /> Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : <div aria-label="Loading account" className="size-9 animate-pulse rounded-full bg-muted" />}
        </div >
    )
}
