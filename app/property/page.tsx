"use client";

import { useEffect } from "react";
import { usePropertyStore } from "../../store/propertyStore";

export default function Properties(){

const {properties,count,loading,error,fetchProperties} = usePropertyStore();

useEffect(()=>{

fetchProperties();

},[]);

if(loading) return <p>Loading properties...</p>;

if(error) return <p>{error}</p>;

return(

<div>

<p>Total: {count}</p>

{properties.map((property)=>(

<div key={property._id}>

<h2>{property.title}</h2>

<p>{property.location}</p>

<p>${property.price}</p>

<p>{property.bedrooms} bedrooms</p>

<img  alt="" src={property.images[0]?.url} />

</div>

))}

</div>

);

}