import { Property } from "@/types/property";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMemo } from "react";

export interface PropertyFilters {
  state: string;
  city: string;
  category: string;
  minBedrooms: string;
  maxPrice: number;
}

interface PropertyFiltersSidebarProps {
  properties: Property[];
  filters: PropertyFilters;
  setFilters: (filters: PropertyFilters) => void;
  isOpen: boolean;
}

export default function PropertyFiltersSidebar({
  properties,
  filters,
  setFilters,
  isOpen,
}: PropertyFiltersSidebarProps) {
  const locationsMap = useMemo(() => {
    const map = new Map<string, Set<string>>();
    const safeProps = properties || [];
    safeProps.forEach((p) => {
      if (!p.location) return;
      const parts = p.location.split(",").map((s) => s.trim());
      const city = parts[0];
      const state = parts.length > 1 ? parts[1] : "Unknown";

      if (!map.has(state)) {
        map.set(state, new Set());
      }
      if (city) {
        map.get(state)!.add(city);
      }
    });
    return map;
  }, [properties]);

  const availableStates = Array.from(locationsMap.keys()).sort();
  const availableCities = useMemo(() => {
    if (
      filters.state &&
      filters.state !== "All" &&
      locationsMap.has(filters.state)
    ) {
      return Array.from(locationsMap.get(filters.state)!).sort();
    }
    const allCities = new Set<string>();
    locationsMap.forEach((cities) => {
      cities.forEach((c) => allCities.add(c));
    });
    return Array.from(allCities).sort();
  }, [filters.state, locationsMap]);

  return (
    <div
      className={`${
        isOpen ? "block" : "hidden"
      } md:block w-full md:w-64 shrink-0 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex-col gap-6`}
    >
      {/* State Filter */}
      <div className="mb-6">
        <label className="text-sm font-semibold text-gray-900 mb-2 block">
          State
        </label>
        <Select
          value={filters.state}
          onValueChange={(val) =>
            setFilters({ ...filters, state: val, city: "All" })
          }
        >
          <SelectTrigger className="w-full bg-slate-50 border-gray-200">
            <SelectValue placeholder="All States" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All States</SelectItem>
            {availableStates.map((st) => (
              <SelectItem key={st} value={st}>
                {st}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* City Filter */}
      <div className="mb-6">
        <label className="text-sm font-semibold text-gray-900 mb-2 block">
          City
        </label>
        <Select
          value={filters.city}
          onValueChange={(val) => setFilters({ ...filters, city: val })}
        >
          <SelectTrigger className="w-full bg-slate-50 border-gray-200">
            <SelectValue placeholder="All Cities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Cities</SelectItem>
            {availableCities.map((ct) => (
              <SelectItem key={ct} value={ct}>
                {ct}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Property Category */}
      <div className="mb-6">
        <label className="text-sm font-semibold text-gray-900 mb-2 block">
          Property Category
        </label>
        <Select
          value={filters.category}
          onValueChange={(val) => setFilters({ ...filters, category: val })}
        >
          <SelectTrigger className="w-full bg-slate-50 border-gray-200">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Categories</SelectItem>
            <SelectItem value="Apartment">Apartment</SelectItem>
            <SelectItem value="House">House</SelectItem>
            <SelectItem value="Villa">Villa</SelectItem>
            <SelectItem value="Studio">Studio</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Minimum Bedrooms */}
      <div className="mb-6 text-xs xl:text-sm">
        <label className="text-sm font-semibold text-gray-900 mb-3 block uppercase tracking-wider text-[11px] text-gray-500">
          Minimum Bedrooms
        </label>
        <div className="flex flex-wrap gap-2">
          {["Any", "1+", "2+", "3+", "4+", "5+"].map((bed) => (
            <button
              key={bed}
              onClick={() => setFilters({ ...filters, minBedrooms: bed })}
              className={`px-3 py-1.5 rounded-full border text-xs xl:text-sm transition-colors ${
                filters.minBedrooms === bed
                  ? "bg-[#1E3A8A] text-white border-[#1E3A8A]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              {bed}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="mb-2">
        <label className="text-sm font-semibold text-gray-900 mb-4 block">
          Price
        </label>
        <input
          type="range"
          min="0"
          max="1000000"
          step="10000"
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters({ ...filters, maxPrice: Number(e.target.value) })
          }
          className="w-full h-1 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-3 font-semibold">
          <span>₦0</span>
          <span className="text-orange-500">
            ₦{filters.maxPrice.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
