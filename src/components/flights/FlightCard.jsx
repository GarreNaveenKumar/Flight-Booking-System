// src/components/flights/FlightCard.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FlightCard({ flight }) {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
      hover:shadow-md transition-shadow duration-300 overflow-hidden">

      {/* Main Card Row */}
      <div className="p-5 flex flex-col md:flex-row items-center gap-4">

        {/* Airline Info */}
        <div className="flex items-center gap-3 w-full md:w-40 shrink-0">
          <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100
            flex items-center justify-center overflow-hidden p-1 shrink-0">
            <img
              src={flight.logo}
              alt={flight.airline}
              className="w-full h-full object-contain"
              onError={(e) => { e.target.style.display = "none" }}
            />
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm">{flight.airline}</p>
            <p className="text-xs text-gray-400">{flight.flightNumber}</p>
          </div>
        </div>

        {/* Route Info */}
        <div className="flex-1 flex items-center justify-center gap-4">

          {/* Departure */}
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">{flight.departure}</p>
            <p className="text-sm font-medium text-gray-500">{flight.from}</p>
            <p className="text-xs text-gray-400">{flight.fromCity}</p>
          </div>

          {/* Duration */}
          <div className="flex flex-col items-center flex-1 max-w-[160px]">
            <p className="text-xs text-gray-400 mb-1">{flight.duration}</p>
            <div className="w-full flex items-center gap-1">
              <div className="h-px bg-gray-200 flex-1" />
              <div className="text-sky-500 text-base">✈</div>
              <div className="h-px bg-gray-200 flex-1" />
            </div>
            <p className={`text-xs mt-1 font-medium
              ${flight.stops === 0 ? "text-green-500" : "text-orange-400"}`}>
              {flight.stops === 0 ? "Nonstop" : `${flight.stops} Stop`}
            </p>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">{flight.arrival}</p>
            <p className="text-sm font-medium text-gray-500">{flight.to}</p>
            <p className="text-xs text-gray-400">{flight.toCity}</p>
          </div>
        </div>

        {/* Price & Book */}
        <div className="flex flex-col items-center md:items-end gap-2
          w-full md:w-40 shrink-0">
          <div className="text-center md:text-right">
            <p className="text-3xl font-extrabold text-sky-500">
              ₹{flight.price.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400">per person</p>
          </div>
          <button
            onClick={() => navigate(`/booking/flight/${flight.id}`)}
            className="w-full bg-sky-500 hover:bg-sky-600 active:scale-95
              text-white font-semibold py-2.5 px-6 rounded-xl
              transition-all duration-200 text-sm">
            Book Now
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-sky-500 hover:underline">
            {expanded ? "▲ Hide details" : "▼ Flight details"}
          </button>
        </div>
      </div>

      {/* Expandable Details Panel */}
      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50 px-5 py-4
          grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-xs text-gray-400 mb-1">Cabin Baggage</p>
            <p className="font-medium text-gray-700">7 kg</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Check-in Baggage</p>
            <p className="font-medium text-gray-700">15 kg included</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Meal</p>
            <p className="font-medium text-gray-700">Complimentary</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Refund Policy</p>
            <p className="font-medium text-orange-500">Partial Refund</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Aircraft</p>
            <p className="font-medium text-gray-700">Airbus A320</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Class</p>
            <p className="font-medium text-gray-700">Economy</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Seats Left</p>
            <p className="font-medium text-red-500">Only 4 left!</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Flight Type</p>
            <p className="font-medium text-gray-700">Domestic</p>
          </div>
        </div>
      )}
    </div>
  );
}