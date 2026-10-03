import Image from 'next/image'
import React from 'react'

export default function logo() {
    return (
        <div>
            <Image src={"/logo.svg"} width={50} height={50} alt='logo' />
        </div>
    )
}
