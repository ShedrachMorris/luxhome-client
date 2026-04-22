"use client";

import { useEffect, useState, useMemo } from "react";
import PropertyCard from "@/components/PropertyCard";
import { usePropertyStore } from "@/store/propertyStore";
import { Spinner } from "@/components/ui/spinner";
import MapWrapper from "@/components/MapWrapper";
import PropertySearchControls from "@/components/PropertySearchControls";
import PropertyFiltersSidebar, {
  PropertyFilters,
} from "@/components/PropertyFiltersSidebar";

export default function Properties() {
  const { properties, loading, error, fetchProperties } = usePropertyStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const defaultMaxPrice = 5000000;

  const [filters, setFilters] = useState<PropertyFilters>({
    state: "All",
    city: "All",
    category: "All",
    minBedrooms: "Any",
    maxPrice: defaultMaxPrice,
  });

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  useEffect(() => {
    if (properties.length > 0) {
      const highestPrice = Math.max(...properties.map((p) => p.price));
      setFilters((prev) => ({
        ...prev,
        maxPrice: highestPrice > prev.maxPrice ? highestPrice : prev.maxPrice,
      }));
    }
  }, [properties]);

  const filteredProperties = useMemo(() => {
    const safeProperties = properties || [];
    return safeProperties.filter((p) => {
      const pTitle = p.title || "";
      const pLocation = p.location || "";
      const searchMatch =
        searchTerm === "" ||
        pTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pLocation.toLowerCase().includes(searchTerm.toLowerCase());

      const parts = p.location
        ? p.location.split(",").map((s) => s.trim())
        : [];
      const city = parts[0] || "";
      const state = parts.length > 1 ? parts[1] : "Unknown";

      const stateMatch = filters.state === "All" || state === filters.state;
      const cityMatch = filters.city === "All" || city === filters.city;

      const categoryMatch =
        filters.category === "All" ||
        pTitle.toLowerCase().includes(filters.category.toLowerCase());

      let bedroomMatch = true;
      if (filters.minBedrooms !== "Any") {
        const minVal = parseInt(filters.minBedrooms.replace("+", ""));
        bedroomMatch = (p.bedrooms || 0) >= minVal;
      }

      const priceMatch = p.price <= filters.maxPrice;

      return (
        searchMatch &&
        stateMatch &&
        cityMatch &&
        categoryMatch &&
        bedroomMatch &&
        priceMatch
      );
    });
  }, [properties, searchTerm, filters]);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Spinner />
      </div>
    );

  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  console.log("BASE URL:", process.env.NEXT_PUBLIC_API_URL);
  return (
    <div className="bg-[#f0f3f8] min-h-screen w-full pb-20">
      {/* Map Section */}
      <MapWrapper properties={filteredProperties} />

      {/* Main Container */}
      <div className="relative px-4 sm:px-6">
        {/* Search Controls */}
        <PropertySearchControls
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          totalResults={properties.length}
          filteredCount={filteredProperties.length}
          viewMode={viewMode}
          setViewMode={setViewMode}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Content Area flex flex-col md:flex-row */}
        <div className="max-w-7xl mx-auto mt-8 flex flex-col md:flex-row gap-8 items-start">
          {/* Sidebar */}
          <PropertyFiltersSidebar
            properties={properties}
            filters={filters}
            setFilters={setFilters}
            isOpen={isSidebarOpen}
          />

          {/* Properties Grid */}
          <div className="flex-1 w-full">
            {filteredProperties.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-500">
                  No properties found matching your criteria.
                </p>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-2" : "grid-cols-1"}`}
              >
                {filteredProperties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
