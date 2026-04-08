"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import FooterbtnWithBack from "../../components/FooterbtnWithBack";
import PropertyNav from "../../components/PropertyNav";
import Image from "next/image";

export default function Review() {
  const searchParams = useSearchParams();

  // Basic info from URL
  const title = searchParams.get("title");
  const type = searchParams.get("type");
  const address1 = searchParams.get("address1");
  const address2 = searchParams.get("address2");
  const country = searchParams.get("country");
  const description = searchParams.get("description");
  const PPN = searchParams.get("PPN");
  const CURRENCY = searchParams.get("CURRENCY");
  const CLEANING_FEE = searchParams.get("CLEANING_FEE");
  const SECURITY_DEPOSIT = searchParams.get("SECURITY_DEPOSIT");

  // Images from localStorage
  const [images, setImages] = useState<string[]>([]);
  const [amenities, setAmenities] = useState<string[]>([]);

  useEffect(() => {
    const storedImages = localStorage.getItem("propertyImages");
    if (storedImages) setImages(JSON.parse(storedImages));
    const amenity = localStorage.getItem("selectedAmenities");
    if (amenity) setAmenities(JSON.parse(amenity));
  }, []);

  return (
    <div className="h-[300vh] bg-[#f7f7f5]">
      <PropertyNav />

      <div className="p-10 flex items-center justify-center">
        <form className="border-2 border-[#e0e0dc] border-t-4 border-t-black bg-white w-full p-20">
          <div>
            <div className="text-sm font-thin text-black">STEP 06 — REVIEW</div>

            <h2 className="text-2xl font-thin mt-2">
              Almost there —
              <br />
              review your listing
            </h2>

            <div className="text-sm text-[#b0b0aa] mt-3">
              Check your details before publishing.
            </div>

            {/* BASIC INFORMATION */}
            <div className="mt-20">
              <h2 className="text-sm font-semibold text-gray-500 border-b pb-2 mb-4">
                BASIC INFORMATION
              </h2>

              <div className="divide-y divide-gray-200">
                <div className="flex justify-between py-2">
                  <span className="text-gray-600 font-medium">Title</span>
                  <span className="text-gray-800">{title}</span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-600 font-medium">Type</span>
                  <span className="text-gray-800">{type}</span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-600 font-medium">Location</span>
                  <span className="text-gray-800 text-right">
                    {address1}, {address2}, {country}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-600 font-medium">Description</span>
                  <span className="text-gray-800 truncate max-w-xs text-right">
                    {description}
                  </span>
                </div>

                {/* PHOTOS */}
                <h2 className="text-sm font-semibold text-gray-500 border-b border-b-black pb-2 mb-4 mt-10">
                  PHOTOS
                </h2>

                <div className="grid grid-cols-3 gap-4 py-2">
                  {images.length > 0 ? (
                    images.map((img, index) => (
                      <Image
                        key={index}
                        src={img}
                        alt={`property-${index}`}
                        width={100}
                        height={200}
                        className="w-full h-50 object-cover rounded-md"
                      />
                    ))
                  ) : (
                    <span className="text-gray-500">No images uploaded</span>
                  )}
                </div>
              </div>
            </div>
            <h2 className="text-sm font-semibold text-gray-500 border-b border-b-black pb-2 mb-4 mt-10">
              PRICING
            </h2>
            <div className="divide-y divide-gray-200">
              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">
                  Price Per Night
                </span>
                <span className="text-gray-800">{PPN}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">CURRENCY</span>
                <span className="text-gray-800">{CURRENCY}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">CLEANING FEE</span>
                <span className="text-gray-800">{CLEANING_FEE}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">
                  SECURITY DEPOSIT
                </span>
                <span className="text-gray-800">{SECURITY_DEPOSIT}</span>
              </div>
            </div>
            {amenities.length > 0 && (
            <>
              <h2 className="text-sm font-semibold text-gray-500 border-b border-b-black pb-2 mb-4 mt-10">
                AMENITIES
              </h2>
              <div className="divide-y divide-gray-200">
                <div className="flex justify-between py-2">
                  <span className="text-gray-600 font-medium">SELECTED</span>
                  <div className="grid grid-cols-4 gap-4 ">
                   {amenities.map((amenity, index)=> (
                    <span key={index} className="whitespace-nowrap truncate text-gray-800 bg-gray-200 w-40 text-center border border-gray-500 rounded-md">
                      {amenity}
                    </span>
                   ))}
                  </div>
                </div>
              </div>
            </>
          )}
            <div className="grid grid-cols-2 gap-10 mt-20">
              <FooterbtnWithBack />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
