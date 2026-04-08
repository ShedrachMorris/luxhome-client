"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, use } from "react";
import { getPropertyById } from "@/api/property";
import { Property } from "@/types/property";
import { Spinner } from "@/components/ui/spinner";
import MapWrapper from "@/components/MapWrapper";
import PropertyCard from "@/components/PropertyCard";
import { usePropertyStore } from "@/store/propertyStore";
import { useAuthStore } from "@/store/authStore";
import { Bed, Bath, Users, Share2, Heart, MapPin, Maximize } from "lucide-react";
import Image from "next/image";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function PropertyDetails({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuthStore();

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { properties, fetchProperties } = usePropertyStore();

  const handleAuthAction = () => {
    if (!user) {
      router.push("/signup");
    }
  };

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await getPropertyById(id);
        setProperty(data);
      } catch {
        setError("Failed to load property");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const similarProperties = useMemo(() => {
    if (!property) return [];
    const city = property.location?.split(",")[0]?.trim();
    const state = property.location?.split(",")[1]?.trim();
    const similar = properties.filter((p) => {
      if (p._id === property._id) return false;
      return (
        (city && p.location?.includes(city)) ||
        (state && p.location?.includes(state))
      );
    });
    const fallback = properties.filter((p) => p._id !== property._id);
    return (similar.length > 0 ? similar : fallback).slice(0, 3);
  }, [properties, property]);

  if (loading)
    return (
      <p className="text-center mt-20 flex justify-center items-center">
        <Spinner />
      </p>
    );

  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!property) return <p className="text-center">Property not found</p>;

  const galleryImages = property.images?.slice(1, 4) || [];
  
  const ownerName = property.owner.businessName || property.owner.displayName || "Host";

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8  ">
        <div className="flex justify-between">
          <div>
             <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
              {property.title}
            </h1>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-4">
              {property.location}
            </p>
            
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-blue-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              <Share2 size={16} /> Share
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-blue-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              <Heart size={16} /> Favourite
            </button>
          </div>
        </div>
        


         </div>
     

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="grid gap-4 grid-cols-1">
            <div className="rounded-[30px] overflow-hidden bg-slate-100 flex justify-center items-center">
              <img
                src={property.images?.[0]?.url}
                alt={property.title}
                className="w-full h-full min-h-105 object-cover"
              />
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {galleryImages.map((image, index) => (
                <div
                  key={image._id}
                  className="overflow-hidden rounded-3xl bg-slate-100 h-51">
                  <img
                    src={image.url}
                    alt={`${property.title} gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <section className="flex justify-between gap-6">
<div className="flex justify-between  w-1/2 rounded-md border border-slate-200 h-30">
              <div className="  p-4 text-center ">
                <div className="mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <Bed size={18} />
                </div>
                <p className="text-sm text-slate-500">Bedrooms</p>
                <p className="mt-1 font-semibold text-slate-900">{property.bedrooms} bedrooms</p>
              </div>
              <div className=" p-4 text-center ">
                <div className="mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <Bath size={18} />
                </div>
                <p className="text-sm text-slate-500">Bathrooms</p>
                <p className="mt-1 font-semibold text-slate-900">{property.bathrooms} bathrooms</p>
              </div>
              <div className=" p-4 text-center">
                <div className="mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <Users size={18} />
                </div>
                <p className="text-sm text-slate-500">Guests</p>
                <p className="mt-1 font-semibold text-slate-900">Up to {property.maxGuests} guests</p>
              </div>
              <div className=" p-4 text-center ">
                <div className="mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <Maximize size={18} />
                </div>
                <p className="text-sm text-slate-500">Square ft</p>
                <p className="mt-1 font-semibold text-slate-900">{property.squareFeet} Sq Ft</p>
              </div>
            </div>
            
            <div className="space-y-5 rounded-md border border-slate-200 w-1/2 p-4">
              
                <p className="text-slate-500">Price</p>
          <div><p className="text-2xl font-semibold text-slate-900 mt-3">
                  ₦{property.price.toLocaleString()}
                </p></div>

                
                <div className="flex gap-3 flex-wrap my-3">
                  <button onClick={handleAuthAction} className="rounded-md bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-900">
                    Book Inspection
                  </button>
                  <button onClick={handleAuthAction} className="rounded-md border border-slate-200 bg-blue-100 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                    Request Details
                  </button>
                  <p className="mt-4 text-xs text-slate-500">Secure this property by scheduling a viewing today.</p>
                </div>
            
              
            </div>
          </section>
          <section className="">
              <h2 className="text-xl font-semibold text-slate-900">About this property</h2>
              <p className="mt- leading-7">{property.description}</p>
            </section>

             <section className=" p-6 flex justify-between items-center w-1/2 ">
              <div className="h-20 w-20 rounded-full bg-[#1E3A8A] text-white grid place-items-center text-sm font-semibold">
                    {ownerName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                  
                  <p className="mt-2 text-lg font-semibold text-bold">Hosted by {ownerName}</p>
                  <p className="text-sm text-slate-500">3 years hosting</p>
                </div>
              
                
               
                  
                  <button onClick={handleAuthAction} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                    Message host
                  </button>
                
              
            </section>
          

          

            <aside className="space-y-6">
              

              <div className="p-6 ">
                <h2 className="text-base font-semibold text-slate-900 mb-4">Property features</h2>
                <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
                  {property.features?.map((feature) => (
                    <li key={feature} className="leading-relaxed">{feature}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>

        
        

          <section className="  ">
            <div className="px-6 py-5 ">
              <p className=" font-bold tracking-[0.24em] ">Map</p>
            </div>
            <div className="h-105">
              <MapWrapper properties={[property]} />
            </div>
          </section>

          <section className="">
            <h2 className="text-xl font-semibold text-slate-900 mb-5">Additional gallery</h2>
            <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
              <div className="relative overflow-hidden rounded-md bg-slate-100 min-h-105">
                <Image src="/house.png" alt="house1" fill className="object-cover" />
              </div>
              <div className="grid gap-4">
                <div className="relative overflow-hidden rounded-md bg-slate-100 min-h-48">
                  <Image src="/house2.jpg" alt="house2" fill className="object-cover" />
                </div>
                <div className="relative overflow-hidden rounded-md bg-slate-100 min-h-48">
                  <Image src="/house3.jpg" alt="house3" fill className="object-cover" />
                </div>
              </div>
            </div>
          </section>

          {properties.length > 0 && (
            <section className="mt-20">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Similar listings</h2>
                  <p className="text-sm text-slate-500">Properties nearby or in the same area.</p>
                </div>
                <Link href="/property" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">
                  View all
                </Link>
              </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                {similarProperties.map((similarProperty) => (
                  <PropertyCard key={similarProperty._id} property={similarProperty} />
                ))}
              </div>
            </section>
          )}
        </div>
      
      
    
  );
}
