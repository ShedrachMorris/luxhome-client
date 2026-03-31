"use client";
import Image from 'next/image';
import Button from './button';
import { Plus, Minus, Search } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from "next/navigation";


export default function Hero() {
    const [location,setLocation] = useState("");
const [checkIn,setCheckIn] = useState("");
const [checkOut,setCheckOut] = useState("");
const [guests,setGuests] = useState(1);

const router = useRouter();
   const handleSearch = ()=>{

router.push(
`/properties?location=${location}&guests=${guests}&checkIn=${checkIn}&checkOut=${checkOut}`
);

};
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
<div className='mt-5 flex gap-4'>
<Button variant="primary">
    View property
</Button>
<Button variant="outline"  >
   Contact Now
</Button>

</div>
       <section className='flex flex-col md:flex-row border border-white rounded-md text-white mt-25 py-4 px-3 '>
<div className='border-r border-white/30 px-4 text-2xl'>
    <h1 className='text-white mb-3'>WHERE</h1>
    <select  
    value={location}
onChange={(e)=>setLocation(e.target.value)}
 className='bg-transparent w-full border border-white/30 p-2 text-white'>


 <option value="" disabled hidden>
    Select a location
  </option>
  <option value="lagos" className="text-black">
    Lagos
  </option>
  <option value="abuja" className="text-black">
    Abuja
  </option>

</select>

</div>
<div className='border-r border-white/30 px-4 text-2xl'>
  <h1 className='text-white mb-3'>CHECK IN</h1>
  <input 
  value={checkIn}
onChange={(e)=>setCheckIn(e.target.value)}
    type="date" 
    placeholder='Select date' 
    className='bg-transparent w-full border border-white/30 p-2 text-white placeholder:text-gray-400'
  />
</div>
<div className='border-r border-white/30 px-4 text-2xl'>
    <h1 className='text-white  mb-3'>CHECK OUT</h1>
    <input
    value={checkOut}
onChange={(e)=>setCheckOut(e.target.value)}
 type="date" 
    placeholder='Select date'  
    className='bg-transparent w-full border border-white/30 p-2 text-white placeholder:text-gray-400'/>
    
</div>
<div className='border-r border-white/30  text-2xl ml-3'>
    <h1 className='text-white mb-3'>GUEST</h1>
    <div className="flex items-center gap-3">
<div className='flex items-center gap-3'>
    <span 
            onClick={()=> guests > 1 && setGuests(guests-1)}
            className="w-7 h-7 rounded-full border flex items-center justify-center">
                <Minus size={14}/>
            </span>

            <span>{guests}</span>

            <span
            onClick={()=> setGuests(guests+1)}
            className="w-7 h-7 rounded-full border flex items-center justify-center">
                <Plus size={14}/>
            </span> 
</div>
           

        
        <div className='flex gap-1 items-center'>
            <Search size={25}/>
<Button variant="primary"onClick={handleSearch} >
             Search
        </Button>
        </div>
        </div>
        
        

</div>
        </section>         

            </div>

        </main>
    )
}