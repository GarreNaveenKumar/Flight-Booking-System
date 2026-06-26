// src/components/confirmation/TripSummaryCard.jsx

export default function TripSummaryCard({ booking }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm overflow-hidden mb-5">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4
        border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-50 rounded-xl flex
            items-center justify-center text-xl">
            ✈
          </div>
          <div>
            <h2 className="font-bold text-gray-800">Flight Details</h2>
            <p className="text-gray-400 text-sm">
              {booking.date}
            </p>
          </div>
        </div>
        <span className="bg-green-50 text-green-600 border
          border-green-200 text-xs font-bold px-3 py-1.5 rounded-full">
          ✓ Confirmed
        </span>
      </div>

      <div className="p-6">

        {/* Flight Route Visual */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50
          rounded-2xl p-6 mb-6 border border-sky-100">
          <div className="flex items-center justify-between">

            {/* Departure */}
            <div className="text-center">
              <p className="text-4xl font-extrabold text-gray-800 mb-1">
                {booking.departure}
              </p>
              <p className="text-xl font-bold text-sky-500 mb-1">
                {booking.from}
              </p>
              <p className="text-sm text-gray-400">{booking.fromCity}</p>
              <p className="text-xs text-gray-300 mt-1">
                {booking.fromTerminal}
              </p>
            </div>

            {/* Middle */}
            <div className="flex-1 mx-6 flex flex-col items-center">
              <p className="text-sm text-gray-400 mb-2">
                {booking.duration}
              </p>
              <div className="w-full flex items-center gap-2">
                <div className="h-px bg-gray-200 flex-1" />
                <div className="w-10 h-10 bg-sky-500 rounded-full
                  flex items-center justify-center text-white text-lg
                  shadow-md shadow-sky-200">
                  ✈
                </div>
                <div className="h-px bg-gray-200 flex-1" />
              </div>
              <p className="text-xs text-green-500 font-medium mt-2">
                Nonstop
              </p>
            </div>

            {/* Arrival */}
            <div className="text-center">
              <p className="text-4xl font-extrabold text-gray-800 mb-1">
                {booking.arrival}
              </p>
              <p className="text-xl font-bold text-sky-500 mb-1">
                {booking.to}
              </p>
              <p className="text-sm text-gray-400">{booking.toCity}</p>
              <p className="text-xs text-gray-300 mt-1">
                {booking.toTerminal}
              </p>
            </div>
          </div>
        </div>

        {/* Flight Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Airline",      value: booking.airline      },
            { label: "Flight No.",   value: booking.flightNumber },
            { label: "Class",        value: booking.class        },
            { label: "Duration",     value: booking.duration     },
            { label: "Date",         value: booking.date         },
            { label: "Seat",         value: booking.seat         },
            { label: "Meal",         value: booking.meal         },
            { label: "Baggage",      value: booking.baggage      },
          ].map((item) => (
            <div key={item.label}
              className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-xs text-gray-400 mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-gray-700">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Boarding Pass Style Divider */}
        <div className="flex items-center gap-0 my-6">
          <div className="w-6 h-6 rounded-full bg-gray-100 -ml-6
            border border-gray-200" />
          <div className="flex-1 border-t-2 border-dashed
            border-gray-200 mx-2" />
          <div className="w-6 h-6 rounded-full bg-gray-100 -mr-6
            border border-gray-200" />
        </div>

        {/* Important Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon:  "⏰",
              title: "Check-in Opens",
              value: "24 hrs before departure",
              sub:   "Online check-in available",
              color: "bg-yellow-50 border-yellow-200",
            },
            {
              icon:  "🎫",
              title: "Boarding Closes",
              value: "30 mins before departure",
              sub:   "Don't miss your gate",
              color: "bg-red-50 border-red-200",
            },
            {
              icon:  "🧳",
              title: "Baggage Allowed",
              value: "7 kg Cabin + 15 kg Check-in",
              sub:   "Per passenger",
              color: "bg-blue-50 border-blue-200",
            },
          ].map((item) => (
            <div key={item.title}
              className={`${item.color} border rounded-xl p-4`}>
              <span className="text-2xl">{item.icon}</span>
              <p className="text-xs font-semibold text-gray-600 mt-2">
                {item.title}
              </p>
              <p className="text-sm font-bold text-gray-800 mt-1">
                {item.value}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}