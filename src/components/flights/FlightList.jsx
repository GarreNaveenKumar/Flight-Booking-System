// src/components/flights/FlightList.jsx
import { useState, useMemo } from "react";
import FlightCard from "./FlightCard";

const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Duration: Shortest", value: "duration_asc" },
  { label: "Departure: Earliest", value: "depart_asc" },
  { label: "Departure: Latest", value: "depart_desc" },
];

export default function FlightList({ flights }) {
  const [sortBy, setSortBy] = useState("price_asc");

  const sorted = useMemo(() => {
    return [...flights].sort((a, b) => {
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      if (sortBy === "duration_asc")
        return a.duration.localeCompare(b.duration);
      if (sortBy === "depart_asc")
        return a.departure.localeCompare(b.departure);
      if (sortBy === "depart_desc")
        return b.departure.localeCompare(a.departure);
      return 0;
    });
  }, [flights, sortBy]);

  if (flights.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-16
        text-center shadow-sm">
        <p className="text-5xl mb-4">✈️</p>
        <p className="text-xl font-semibold text-gray-700 mb-2">
          No Flights Found
        </p>
        <p className="text-gray-400">
          Try adjusting your filters to see more results
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Sort Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
        px-5 py-4 mb-4 flex flex-col sm:flex-row justify-between
        items-start sm:items-center gap-3">

        <p className="text-gray-600 text-sm">
          Showing{" "}
          <span className="font-bold text-gray-800">{flights.length}</span>
          {" "}flights
        </p>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Sort by:</span>
          <div className="flex flex-wrap gap-2">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`text-xs px-3 py-1.5 rounded-full border
                  font-medium transition-all
                  ${sortBy === opt.value
                    ? "bg-sky-500 text-white border-sky-500"
                    : "border-gray-200 text-gray-500 hover:border-sky-300"
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Flight Cards */}
      <div className="space-y-4">
        {sorted.map((flight) => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    </div>
  );
}