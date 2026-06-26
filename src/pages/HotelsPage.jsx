// src/pages/HotelsPage.jsx
import { useState, useMemo } from "react";
import HotelFilter from "../components/hotels/HotelFilter";
import HotelList from "../components/hotels/HotelList";
import HotelMap from "../components/hotels/HotelMap";
import { hotelData } from "../components/hotels/hotelData";

const defaultFilters = {
  maxPrice: 20000,
  ratings: [],
  amenities: [],
  types: [],
};

export default function HotelsPage() {
  const [filters, setFilters]       = useState(defaultFilters);
  const [showFilter, setShowFilter] = useState(false);
  const [showMap, setShowMap]       = useState(false);

  const filtered = useMemo(() => {
    return hotelData.filter((h) => {
      if (h.price > filters.maxPrice) return false;
      if (filters.ratings.length > 0 &&
        !filters.ratings.includes(h.rating)) return false;
      if (filters.types.length > 0 &&
        !filters.types.includes(h.type)) return false;
      if (filters.amenities.length > 0 &&
        !filters.amenities.every((a) => h.amenities.includes(a)))
        return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-700
        text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sky-200 text-sm mb-1">Search Results</p>
          <h1 className="text-3xl font-bold">
            Hotels in Hyderabad
          </h1>
          <p className="text-sky-100 mt-1 text-sm">
            25 Jun – 27 Jun 2026 · 2 Nights · 2 Guests
          </p>

          {/* Quick Chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              `${hotelData.length} Hotels Found`,
              "Lowest: ₹1,800/night",
              "Free Cancellation Available",
            ].map((chip) => (
              <span key={chip}
                className="bg-white/10 text-white text-xs px-3
                  py-1 rounded-full border border-white/20">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Mobile Controls */}
        <div className="flex gap-3 mb-4 md:hidden">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex-1 bg-white border border-gray-200 text-gray-700
              font-medium py-3 rounded-xl flex items-center
              justify-center gap-2 text-sm">
            ⚙ {showFilter ? "Hide Filters" : "Filters"}
          </button>
          <button
            onClick={() => setShowMap(!showMap)}
            className={`flex-1 border font-medium py-3 rounded-xl
              flex items-center justify-center gap-2 text-sm
              transition-all
              ${showMap
                ? "bg-sky-500 text-white border-sky-500"
                : "bg-white border-gray-200 text-gray-700"
              }`}>
            🗺 {showMap ? "List View" : "Map View"}
          </button>
        </div>

        {/* Desktop Map Toggle */}
        <div className="hidden md:flex justify-end mb-4">
          <button
            onClick={() => setShowMap(!showMap)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl
              border font-medium text-sm transition-all
              ${showMap
                ? "bg-sky-500 text-white border-sky-500"
                : "bg-white border-gray-200 text-gray-600 hover:border-sky-300"
              }`}>
            {showMap ? "☰ List View" : "🗺 Map View"}
          </button>
        </div>

        {/* Map View */}
        {showMap && (
          <div className="mb-6">
            <HotelMap hotels={filtered} />
          </div>
        )}

        {/* Filter + Results Layout */}
        <div className="flex gap-6">

          {/* Sidebar */}
          <div className={`w-72 shrink-0
            ${showFilter ? "block" : "hidden"} md:block`}>
            <HotelFilter
              filters={filters}
              setFilters={setFilters}
              onReset={() => setFilters(defaultFilters)}
            />
          </div>

          {/* Hotel Results */}
          <div className="flex-1 min-w-0">
            <HotelList hotels={filtered} />
          </div>

        </div>
      </div>
    </div>
  );
}