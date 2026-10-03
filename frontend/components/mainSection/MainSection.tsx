import React from 'react'
import Container from '../Container'
import getComics from '@/api/getComics'
import Card from '../cards/Card'

export default async function MainSection() {

    const comics = await getComics()

    return (
        <div className='px-2  md:px-5 md:py-2'>
            <Container className='bg-card rounded-2xl pt-3'>
                <div className='font-bold  opacity-90 text-xl tracking-wider'>
                    Latest
                </div>
                <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6   mx-auto '>
                    {comics.map((comic) => (
                        <Card key={comic.id} comic={comic} />
                    ))
                    }
                </div>
            </Container>
        </div>
    )
}
