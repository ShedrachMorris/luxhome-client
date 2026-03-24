"use client";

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
className="w-full h-55 object-cover"
/>

<span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded">
Rent
</span>

<div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
<Heart size={16}/>
</div>

</div>

<div className="p-4">

<h3 className=" text-lg">
{property.title}
</h3>

<p className="text-gray-500 text-sm">
{property.location}
</p>

<div className="flex gap-4 text-gray-500 text-sm mt-3">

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

<Button variant="outline">

View Property

</Button>

</div>

</div>

</div>

);

}