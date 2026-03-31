"use client";

import { useState } from "react";
import { usePropertyStore } from "@/store/propertyStore";

export default function PropertySearch(){
const [location,setLocation] = useState("");
const [checkIn,setCheckIn] = useState("");
const [checkOut,setCheckOut] = useState("");
const [guests,setGuests] = useState(1);
const [keyword,setKeyword] = useState("");

const {searchPropertyResults} = usePropertyStore();

const handleSearch = async()=>{

await searchPropertyResults(keyword);
await searchPropertyResults(location);
await searchPropertyResults(checkIn);
await searchPropertyResults(checkOut);
await searchPropertyResults(guests);

};

return(

<div className="flex gap-2">

<input
value={keyword}
onChange={(e)=>setKeyword(e.target.value)}
placeholder="Search property"
className="border p-2"
/>

<button onClick={handleSearch}>

Search

</button>

</div>

);

}