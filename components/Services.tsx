"use client";

import { useEffect } from "react";
import PropertyCard from "@/components/PropertyCard";
import { usePropertyStore } from "@/store/propertyStore";
import Button from "./button";
import { useRouter } from "next/navigation";
import { Spinner } from "./ui/spinner";

export default function Services() {
  const { properties, loading, error, fetchProperties } = usePropertyStore();

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const router = useRouter();
  const goToProperties = () => {
    router.push("/property");
  };

  return (
    <div id="services" className="px-4 md:px-8 max-w-7xl mx-auto my-16">
      <main className="text-center w-full">
        <p className="text-[#808080] text-xs uppercase tracking-wider font-semibold">
          What we offer
        </p>
        <h1 className="text-3xl my-5 font-bold">
          Featured Listings Just For You
        </h1>

        <div className="w-full mb-8 mt-10">
          {loading ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-500 flex items-center justify-center">
                <Spinner />
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-500">{error}</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-500">No properties found.</p>
            </div>
          ) : (
            <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          )}
        </div>

        <Button variant="primary" onClick={goToProperties}>
          View All
        </Button>
      </main>
    </div>
  );
}
