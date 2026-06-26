// src/components/hotels/HotelFilter.jsx

const AMENITIES = [
  { key: "wifi",       label: "Free WiFi",    icon: "📶" },
  { key: "pool",       label: "Swimming Pool", icon: "🏊" },
  { key: "gym",        label: "Gym",           icon: "💪" },
  { key: "spa",        label: "Spa",           icon: "💆" },
  { key: "restaurant", label: "Restaurant",    icon: "🍽" },
  { key: "parking",    label: "Free Parking",  icon: "🅿" },
];

const HOTEL_TYPES = [
  { key: "luxury",   label: "Luxury" },
  { key: "business", label: "Business" },
  { key: "budget",   label: "Budget" },
];

export default function HotelFilter({ filters, setFilters, onReset }) {

  const toggleAmenity = (key) => {
    const updated = filters.amenities.includes(key)
      ? filters.amenities.filter((a) => a !== key)
      : [...filters.amenities, key];
    setFilters({ ...filters, amenities: updated });
  };

  const toggleType = (key) => {
    const updated = filters.types.includes(key)
      ? filters.types.filter((t) => t !== key)
      : [...filters.types, key];
    setFilters({ ...filters, types: updated });
  };

  const toggleRating = (star) => {
    const updated = filters.ratings.includes(star)
      ? filters.ratings.filter((r) => r !== star)
      : [...filters.ratings, star];
    setFilters({ ...filters, ratings: updated });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm p-5 sticky top-24 space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-800 text-lg">Filters</h3>
        <button
          onClick={onReset}
          className="text-sky-500 text-sm font-medium hover:underline">
          Reset All
        </button>
      </div>

      <hr className="border-gray-100" />

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-4">Price Per Night</h4>
        <input
          type="range"
          min={1000} max={20000} step={500}
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-sky-500"
        />
        <div className="flex justify-between text-sm mt-2">
          <span className="text-gray-400">₹1,000</span>
          <span className="text-sky-500 font-semibold">
            Up to ₹{filters.maxPrice.toLocaleString()}
          </span>
          <span className="text-gray-400">₹20,000</span>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Star Rating */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Star Rating</h4>
        <div className="flex gap-2 flex-wrap">
          {[5, 4, 3, 2].map((star) => (
            <button
              key={star}
              onClick={() => toggleRating(star)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full
                border text-sm font-medium transition-all
                ${filters.ratings.includes(star)
                  ? "bg-yellow-400 border-yellow-400 text-white"
                  : "border-gray-200 text-gray-500 hover:border-yellow-300"
                }`}
            >
              {"★".repeat(star)}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Hotel Type */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Hotel Type</h4>
        <div className="space-y-2">
          {HOTEL_TYPES.map((type) => (
            <label key={type.key}
              className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.types.includes(type.key)}
                onChange={() => toggleType(type.key)}
                className="w-4 h-4 accent-sky-500"
              />
              <span className="text-sm text-gray-600
                group-hover:text-gray-800 capitalize">
                {type.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Amenities */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Amenities</h4>
        <div className="space-y-2">
          {AMENITIES.map((a) => (
            <label key={a.key}
              className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.amenities.includes(a.key)}
                onChange={() => toggleAmenity(a.key)}
                className="w-4 h-4 accent-sky-500"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-800">
                {a.icon} {a.label}
              </span>
            </label>
          ))}
        </div>
      </div>

    </div>
  );
}