"use client"

import Image from "next/image"
import Button from "./button"
import { Check, CheckSquare } from "lucide-react"
import { useRouter } from "next/navigation";

export default function About() {
    const router = useRouter()

     const allProperty = () => {
    router.push("/property");
  };
    return(
        <main id="about" className="min-h-screen w-full mt-20 ">
            <section className="bg-[#E5E7EB] py-10">
 <div className="text-center">
<p className="text-[#808080] text-xs">Our Properties</p>
            <h1 className="font-bold text-3xl my-6">Hot Listings Around You</h1>
            </div>
            
            <div className="flex flex-col gap-8 justify-center items-center md:flex-row max-w-7xl mx-auto px-4 md:px-8">
                <div className="w-full max-w-[330px]"> <Image src="/peace.png" alt="peace-homes" width={330} height={400} className="w-full h-auto object-cover rounded-xl" />
                <h1 className="font-semibold mt-3">Peace Homes</h1>
                <div className="flex items-center">
                    <img src="/location.png" alt="location" className="w-5"/>
<span className="text-xs text-[#808080]">Ikeja GRA, Lagos</span></div>
                </div>
                
               
<div className="w-full max-w-[330px]">
 <Image src="/eminent.png" alt="eminent-homes" width={330} height={400} className="w-full h-auto object-cover rounded-xl" />
 <h1 className="font-semibold mt-3">Eminent Homes</h1>
                <div className="flex items-center">
                    <img src="/location.png" alt="location" className="w-5"/>
<span className="text-xs text-[#808080]">Ikeja GRA, Lagos</span></div>
</div>
                 <div className="w-full max-w-[330px]">
 <Image src="/trinity.png" alt="trinity-homes" width={330} height={400} className="w-full h-auto object-cover rounded-xl" />
 <h1 className="font-semibold mt-3">Trinity Homes</h1>
                <div className="flex items-center">
                    <img src="/location.png" alt="location" className="w-5"/>
<span className="text-xs text-[#808080]">Ikeja GRA, Lagos</span></div>
                 </div>
                 

            </div>
            <div className=" flex items-center justify-center mt-6">
 <Button variant="primary" onClick={allProperty} >
                See all our properties
            </Button>
            </div>
           
            </section>
            <section className="my-20">
<div className="text-center">
<p className="text-[#808080] text-xs">Why Choose Us</p>
            <h1 className="font-bold text-3xl my-8">Find More Than a Property, Find a Home</h1>
            </div>
             <div className="flex flex-col md:flex-row gap-8 lg:gap-12 px-4 sm:px-6 md:px-10 max-w-7xl mx-auto items-center">
                <div className="flex flex-col justify-between gap-6 w-full md:w-1/3">
 <div>
                    <CheckSquare className="text-[#1E3A8A] mb-2" />
                    <h1 className="font-bold mb-1">Verified Listings</h1>
                    <p className="text-sm text-gray-600"> Every listing is carefully verified to ensure authenticity, transparency, and peace of mind.</p>
                </div>
                <div>
                    <CheckSquare className="text-[#1E3A8A] mb-2" />
                    <h1 className="font-bold mb-1">Verified Listings</h1>
                    <p className="text-sm text-gray-600"> Every listing is carefully verified to ensure authenticity, transparency, and peace of mind.</p>
                </div>
                </div>

               <div className="w-full md:w-1/3 flex justify-center">
                <Image src="/house.png" alt="house" width={613} height={565} className="w-full max-w-sm lg:max-w-md h-auto"/>
               </div>

             
             <div className="flex flex-col justify-between gap-6 w-full md:w-1/3">
 <div>
                    <CheckSquare className="text-[#1E3A8A] mb-2" />
                    <h1 className="font-bold mb-1">Smart Location Matching</h1>
                    <p className="text-sm text-gray-600"> Discover homes in neighborhoods that match your lifestyle, commute, and daily needs.</p>
                </div>
                <div>
                   <CheckSquare className="text-[#1E3A8A] mb-2" />
                    <h1 className="font-bold mb-1">Flexible Financing Options</h1>
                    <p className="text-sm text-gray-600"> Access trusted financial partners to help make your home purchase easier and more flexible.</p>
                </div>
                </div>
                </div>
            
            </section>
           

        </main>
    )
}