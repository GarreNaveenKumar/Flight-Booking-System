// src/components/hotels/HotelList.jsx
import { useState, useMemo } from "react";
import HotelCard from "./HotelCard";

const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated",          value: "rating_desc" },
  { label: "Most Reviewed",      value: "reviews_desc" },
  { label: "Discount",           value: "discount_desc" },
];

export default function HotelList({ hotels }) {
  const [sortBy, setSortBy] = useState("price_asc");
  const [view, setView] = useState("grid"); // grid | list

  const sorted = useMemo(() => {
    return [...hotels].sort((a, b) => {
      if (sortBy === "price_asc")    return a.price - b.price;
      if (sortBy === "price_desc")   return b.price - a.price;
      if (sortBy === "rating_desc")  return b.rating - a.rating;
      if (sortBy === "reviews_desc") return b.reviews - a.reviews;
      if (sortBy === "discount_desc")
        return (b.originalPrice - b.price) - (a.originalPrice - a.price);
      return 0;
    });
  }, [hotels, sortBy]);

  if (hotels.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-16
        text-center shadow-sm">
        <p className="text-5xl mb-4">🏨</p>
        <p className="text-xl font-semibold text-gray-700 mb-2">
          No Hotels Found
        </p>
        <p className="text-gray-400">
          Try adjusting your filters to see more results
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Sort & View Bar */}
      <div className="bg-white rounded-2xl border border-gray-100
        shadow-sm px-5 py-4 mb-5 flex flex-col sm:flex-row
        justify-between items-start sm:items-center gap-3">

        <p className="text-gray-600 text-sm">
          Showing{" "}
          <span className="font-bold text-gray-800">{hotels.length}</span>
          {" "}hotels
        </p>

        <div className="flex items-center gap-3 flex-wrap">

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2
              text-gray-600 focus:outline-none focus:ring-2
              focus:ring-sky-400 bg-white">
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* View Toggle */}
          <div className="flex border border-gray-200 rounded-xl
            overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`px-3 py-2 text-sm transition-all
                ${view === "grid"
                  ? "bg-sky-500 text-white"
                  : "text-gray-400 hover:bg-gray-50"
                }`}>
              ⊞ Grid
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-3 py-2 text-sm transition-all
                ${view === "list"
                  ? "bg-sky-500 text-white"
                  : "text-gray-400 hover:bg-gray-50"
                }`}>
              ☰ List
            </button>
          </div>
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className={
        view === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
          : "flex flex-col gap-4"
      }>
        {sorted.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}