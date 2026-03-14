
import Image from "next/image";
interface PropertyCardProps{ 
  
    id: string;
    badge: "Rent" | "Sale";
    isFavorite?: boolean;
    image: string;
    title: string;
    location: string;
    bed: number;
    bath: number;
    price: number;
    lat:number;
    lng:number;
}

export default function PropertyCard({id, badge, isFavorite, image, title, location, bed, bath, price}: PropertyCardProps) {
  return ( 
    <div>
<div>
    <Image src={image} alt={title} width={400} height={300} className="rounded-md relative"/>
    {badge && (
        <span className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 text-xs rounded">
            {badge}
        </span>
    )}
</div>
    </div>
  )}