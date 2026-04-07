import { Search, LayoutGrid, List, Filter } from "lucide-react";
import Button from "./button";

interface PropertySearchControlsProps {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  totalResults: number;
  filteredCount: number;
  viewMode: "grid" | "list";
  setViewMode: (v: "grid" | "list") => void;
  toggleSidebar: () => void;
}

export default function PropertySearchControls({
  searchTerm,
  setSearchTerm,
  totalResults,
  filteredCount,
  viewMode,
  setViewMode,
  toggleSidebar,
}: PropertySearchControlsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 md:p-3 flex flex-col md:flex-row items-center justify-between gap-4 -mt-8 relative z-10 mx-auto max-w-7xl">
      {/* Search Input */}
      <div className="flex-1 w-full bg-slate-100 rounded-lg flex items-center pr-1 overflow-hidden">
        <input
          type="text"
          placeholder="Search location, property name..."
          className="bg-transparent border-none outline-none px-4 py-3 w-full text-sm text-gray-700 placeholder-gray-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button className="py-2 px-6 rounded-md whitespace-nowrap text-sm">
          Search Now
        </Button>
      </div>

      {/* Results and Controls */}
      <div className="flex items-center justify-between w-full md:w-auto gap-6 md:gap-8 px-2 md:px-0">
        <span className="text-sm text-gray-500 whitespace-nowrap">
          Showing <span className="font-semibold text-gray-900">{filteredCount}</span> of {totalResults} results
        </span>

        <div className="flex items-center gap-2">
          {/* View Toggles */}
          <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-md">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-colors ${
                viewMode === "grid" ? "bg-[#1E3A8A] text-white" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              }`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition-colors ${
                viewMode === "list" ? "bg-[#1E3A8A] text-white" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              }`}
            >
              <List size={18} />
            </button>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={toggleSidebar}
            className="md:hidden p-2 text-gray-600 border border-gray-200 rounded-md bg-white hover:bg-gray-50 flex items-center justify-center"
          >
            <Filter size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
