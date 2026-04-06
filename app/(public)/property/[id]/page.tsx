"use client";

import { useEffect, useState, use } from "react";
import { getPropertyById } from "@/api/property";
import { Property } from "@/types/property";
import { Spinner } from "@/components/ui/spinner";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function PropertyDetails({ params }: Props) {
  const { id } = use(params);

  const [property, setProperty] = useState<Property | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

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

  if (loading)
    return (
      <p className="text-center mt-20 flex justify-center items-center">
        <Spinner />
      </p>
    );

  if (error) return <p className="text-center text-red-500">{error}</p>;

  if (!property) return <p className="text-center">Property not found</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>

      <img
        src={property.images?.[0]?.url}
        alt={property.title}
        className="w-full h-100 object-cover rounded-xl"
      />

      <p className="mt-6 text-gray-600">{property.description}</p>

      <p className="mt-4 text-xl font-semibold">
        ₦{property.price.toLocaleString()}
      </p>

      <p className="text-gray-500 mt-2">{property.location}</p>
    </div>
  );
}
