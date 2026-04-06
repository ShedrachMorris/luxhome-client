

"use client";
import Link from "next/link";
import { useEffect } from "react";

import PropertyCard from "@/components/PropertyCard";
import Button from "@/components/button";
import { usePropertyStore } from "@/store/propertyStore";
import { Spinner } from "@/components/ui/spinner";

export default function Properties() {
  const { properties, loading, error, fetchProperties } = usePropertyStore();

  useEffect(() => {
    fetchProperties();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-20  flex justify-center items-center">
        <Spinner />
      </p>
    );

  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.slice(0, 6).map((property) => (
          <PropertyCard key={property._id} property={property} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <Link
          href="/property
"
        >
          <Button>View all</Button>
        </Link>
      </div>
    </div>
  );
}
