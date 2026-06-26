// src/components/flights/FlightFilter.jsx
import { useState } from "react";

export default function FlightFilter({ filters, setFilters, onReset }) {

  const airlines = ["IndiGo", "Air India", "SpiceJet", "Vistara", "GoFirst"];
  const times = [
    { label: "Early Morning", sub: "12am - 6am", value: "early" },
    { label: "Morning", sub: "6am - 12pm", value: "morning" },
    { label: "Afternoon", sub: "12pm - 6pm", value: "afternoon" },
    { label: "Evening", sub: "6pm - 12am", value: "evening" },
    { label: "Night", sub: "After 9pm", value: "night" },
  ];

  const toggleAirline = (airline) => {
    const updated = filters.airlines.includes(airline)
      ? filters.airlines.filter((a) => a !== airline)
      : [...filters.airlines, airline];
    setFilters({ ...filters, airlines: updated });
  };

  const toggleTime = (value) => {
    const updated = filters.times.includes(value)
      ? filters.times.filter((t) => t !== value)
      : [...filters.times, value];
    setFilters({ ...filters, times: updated });
  };

  const toggleStop = (stop) => {
    const updated = filters.stops.includes(stop)
      ? filters.stops.filter((s) => s !== stop)
      : [...filters.stops, stop];
    setFilters({ ...filters, stops: updated });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
      p-5 sticky top-24 space-y-6">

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
        <h4 className="font-semibold text-gray-700 mb-4">Price Range</h4>
        <input
          type="range"
          min={2000} max={10000} step={100}
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-sky-500"
        />
        <div className="flex justify-between text-sm text-gray-400 mt-2">
          <span>₹2,000</span>
          <span className="text-sky-500 font-semibold">
            Up to ₹{filters.maxPrice.toLocaleString()}
          </span>
          <span>₹10,000</span>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Stops */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Stops</h4>
        <div className="space-y-2">
          {[
            { label: "Nonstop", value: 0 },
            { label: "1 Stop", value: 1 },
            { label: "2+ Stops", value: 2 },
          ].map((stop) => (
            <label key={stop.value}
              className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.stops.includes(stop.value)}
                onChange={() => toggleStop(stop.value)}
                className="w-4 h-4 accent-sky-500"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-800">
                {stop.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Airlines */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Airlines</h4>
        <div className="space-y-2">
          {airlines.map((airline) => (
            <label key={airline}
              className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.airlines.includes(airline)}
                onChange={() => toggleAirline(airline)}
                className="w-4 h-4 accent-sky-500"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-800">
                {airline}
              </span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Departure Time */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Departure Time</h4>
        <div className="grid grid-cols-2 gap-2">
          {times.map((time) => (
            <button
              key={time.value}
              onClick={() => toggleTime(time.value)}
              className={`text-left p-2.5 rounded-xl border text-xs transition-all
                ${filters.times.includes(time.value)
                  ? "border-sky-500 bg-sky-50 text-sky-600"
                  : "border-gray-200 text-gray-500 hover:border-sky-300"
                }`}
            >
              <p className="font-medium">{time.label}</p>
              <p className="text-gray-400 text-[11px]">{time.sub}</p>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}