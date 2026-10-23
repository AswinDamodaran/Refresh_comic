import Image from 'next/image'
import React from 'react'

export default function logo() {
    return (
        <div>
            <Image src={"/logo.svg"} width={40} height={40} alt='logo' />
        </div>
    )
}
