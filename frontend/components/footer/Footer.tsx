import Image from 'next/image'
import React from 'react'

export default function Footer() {
    return (
        <div className='mx-auto flex items-center justify-center gap-5 px-5 py-8 text-center'>
            <p className='hidden text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground sm:block'>
                Turn the page
            </p>
            <div className='shrink-0'>
                <Image src={"/logo.svg"} alt='logo' width={90} height={90} />
            </div>
            <p className='hidden text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground sm:block'>
                Stories never end
            </p>
        </div>
    )
}
