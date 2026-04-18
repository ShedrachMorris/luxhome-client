"use client";
import Image from 'next/image';
import Button from './button';
import { Plus, Minus, Search } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function Hero() {
    const [guests, setGuests] = useState(1);
    const router=useRouter();
    const goToProperties=()=>{
        router.push("/property")
    }
    return(
        <main className="relative h-screen ">

            
            <Image 
                src="/hero.png"
                alt="Hero Image"
                fill
                priority
                className="object-cover"
            />

            
            <div className="absolute inset-0 bg-black/55 z-10"></div>

            
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">

                <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight max-w-4xl">
                    Find your perfect home away from home
                </h1>

                <p className="text-lg md:text-xl text-white mt-6 max-w-2xl">
                    Short and long term rentals from verified hosts across Nigeria’s top cities
                </p>
<div className='mt-8 flex gap-4 flex-wrap justify-center'>
<Button variant="primary" onClick={goToProperties}>
    View property
</Button>
<Button variant="outline"  >
   Contact Now
</Button>
</div>
           

            </div>

        </main>
    )
}