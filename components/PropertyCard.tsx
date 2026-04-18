"use client";
import Link from "next/link";
import Button from "@/components/button";
import { Property } from "@/types/property";
import { Bed, Bath, Maximize, Heart } from "lucide-react";

interface Props{
property:Property;
}

export default function PropertyCard({property}:Props){

return(

<div className="bg-white rounded-xl shadow-md overflow-hidden ">

<div className="relative">

<img
src={property.images?.[0]?.url}
alt={property.title}
className="w-full h-56 object-cover"
/>

<span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded">
Rent
</span>

<div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
<Heart size={16}/>
</div>

</div>

<div className="p-4 text-center">

<h3 className="  font-semibold text-lg mb-1">
{property.title}
</h3>

<p className="text-gray-500 text-sm mb-3">
{property.location}
</p>

<div className="flex flex-wrap gap-4 text-gray-500 text-sm mt-3">

<div className="flex items-center gap-1">
<Bed size={16}/>
{property.bedrooms} beds
</div>

<div className="flex items-center gap-1">
<Bath size={16}/>
{property.bathrooms} baths
</div>

<div className="flex items-center gap-1">
<Maximize size={16}/>
{property.squareFeet} SqFt
</div>

</div>

<div className="flex items-center justify-between mt-4">

<p className="font-semibold text-xs">

₦{property.price.toLocaleString()}

</p>
<Link href={`/property/${property._id}`}>

<button className="border-2 border-[#1E3A8A] px-2.5 py-1.5 rounded-md cursor-pointer text-xs hover:text-white hover:bg-[#1E3A8A]">
View Property
</button>




</Link>

</div>

</div>

</div>

);

}