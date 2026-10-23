"use client"
import { useState } from 'react';
import Profile from './Profile';
import { Search,X } from 'lucide-react'


export default function NavbarRightSide() {

    const [searchIsopen, setSearchIsopen] = useState(false)

    return (
        <div className='flex items-center gap-5 p-0 '>
            <div className="flex">
                {searchIsopen && (<>
                    <input type="text" className="focus:outline-none text-black/90 px-2 bg-white" />
                    <Search color='black' size={20} />
                </>)}
                <button
                    type="button"
                    aria-label={searchIsopen ? "Close search" : "Open search"}
                    onClick={() => setSearchIsopen((open) => !open)}
                    className="flex items-center justify-center"
                >
                    {searchIsopen ? (
                        <X size={20} />
                    ) : (
                        <Search size={20} />
                    )}
                </button>
            </div>
            <Profile />
        </div>
    )
}
