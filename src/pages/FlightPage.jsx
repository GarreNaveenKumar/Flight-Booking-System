// src/pages/FlightsPage.jsx
import { useState, useMemo } from "react";
import FlightFilter from "../components/flights/FlightFilter";
import FlightList from "../components/flights/FlightList";
import { flightData } from "../components/flights/flightData";


const defaultFilters = {
  maxPrice: 10000,
  stops: [],
  airlines: [],
  times: [],
};

export default function FlightsPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const [showFilter, setShowFilter] = useState(false);

  const filtered = useMemo(() => {
    return flightData.filter((f) => {
      if (f.price > filters.maxPrice) return false;
      if (filters.stops.length > 0 && !filters.stops.includes(f.stops))
        return false;
      if (filters.airlines.length > 0 && !filters.airlines.includes(f.airline))
        return false;
      if (filters.times.length > 0 && !filters.times.includes(f.type))
        return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-700 text-white
        py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sky-200 text-sm mb-1">Search Results</p>
          <h1 className="text-3xl font-bold">
            Hyderabad → Delhi
          </h1>
          <p className="text-sky-100 mt-1 text-sm">
            Wed, 25 Jun 2026 · 1 Passenger · Economy
          </p>

          {/* Quick Info Chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              `${flightData.length} Flights Available`,
              "Lowest: ₹3,200",
              "Fastest: 2h 10m",
            ].map((chip) => (
              <span key={chip}
                className="bg-white/10 text-white text-xs px-3 py-1
                  rounded-full border border-white/20">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setShowFilter(!showFilter)}
          className="md:hidden w-full bg-white border border-gray-200
            text-gray-700 font-medium py-3 rounded-xl mb-4 flex items-center
            justify-center gap-2">
          ⚙ {showFilter ? "Hide Filters" : "Show Filters"}
        </button>

        <div className="flex gap-6">

          {/* Sidebar Filter */}
          <div className={`w-72 shrink-0
            ${showFilter ? "block" : "hidden"} md:block`}>
            <FlightFilter
              filters={filters}
              setFilters={setFilters}
              onReset={() => setFilters(defaultFilters)}
            />
          </div>

          {/* Flight Results */}
          <div className="flex-1 min-w-0">
            <FlightList flights={filtered} />
          </div>

        </div>
      </div>
    </div>
  );
}