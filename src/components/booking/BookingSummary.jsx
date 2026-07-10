// src/components/booking/BookingSummary.jsx

export default function BookingSummary({ flight }) {

  // ✅ Use real flight data passed as prop
  if (!flight) return null;

  // ✅ Calculate total from real flight data
  const total = flight.price
    + flight.taxes
    + flight.fees
    - flight.discount;

  return (
    <div className="space-y-4 sticky top-24">

      {/* Booking Summary Card */}
      <div className="bg-white rounded-2xl border border-gray-100
        shadow-sm overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500 to-blue-600
          px-5 py-4 text-white">
          <p className="text-sky-100 text-xs mb-1 uppercase
            tracking-widest">
            Your Booking
          </p>
          <h3 className="font-bold text-lg">Trip Summary</h3>
        </div>

        <div className="p-5 space-y-5">

          {/* ✅ Real Flight Info */}
          <div className="bg-gray-50 rounded-xl p-4 border
            border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gray-400 font-medium
                uppercase tracking-wide">
                {flight.date}
              </span>
              <span className="text-xs bg-sky-50 text-sky-500
                px-2 py-0.5 rounded-lg border border-sky-100">
                {flight.class}
              </span>
            </div>

            <div className="flex items-center justify-between mb-2">

              {/* Departure */}
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">
                  {flight.departure}
                </p>
                <p className="text-sm font-medium text-gray-500">
                  {flight.from}
                </p>
                <p className="text-xs text-gray-400">
                  {flight.fromCity}
                </p>
              </div>

              {/* Route line */}
              <div className="flex flex-col items-center
                flex-1 mx-3">
                <p className="text-xs text-gray-400 mb-1">
                  {flight.duration}
                </p>
                <div className="w-full flex items-center gap-1">
                  <div className="h-px bg-gray-200 flex-1" />
                  <span className="text-sky-400 text-xs">✈</span>
                  <div className="h-px bg-gray-200 flex-1" />
                </div>
                <p className={`text-xs mt-1 font-medium
                  ${flight.stops === 0
                    ? "text-green-500"
                    : "text-orange-400"
                  }`}>
                  {flight.stops === 0
                    ? "Nonstop"
                    : `${flight.stops} Stop`}
                </p>
              </div>

              {/* Arrival */}
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">
                  {flight.arrival}
                </p>
                <p className="text-sm font-medium text-gray-500">
                  {flight.to}
                </p>
                <p className="text-xs text-gray-400">
                  {flight.toCity}
                </p>
              </div>
            </div>

            {/* ✅ Real airline name and flight number */}
            <div className="flex items-center gap-2 pt-3
              border-t border-gray-200 mt-2">
              <span className="text-gray-400 text-xs">✈</span>
              <span className="text-xs text-gray-500">
                {flight.airline} · {flight.flightNumber}
              </span>
              <span className="ml-auto text-xs text-gray-400">
                {flight.passengers} Passenger
              </span>
            </div>
          </div>

          {/* ✅ Real Fare Breakdown */}
          <div>
            <h4 className="font-semibold text-gray-700
              text-sm mb-3">
              Fare Breakdown
            </h4>

            <div className="space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Base Fare</span>
                <span className="text-gray-700">
                  ₹{flight.price.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Taxes & Fees</span>
                <span className="text-gray-700">
                  ₹{flight.taxes.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Convenience Fee
                </span>
                <span className="text-gray-700">
                  ₹{flight.fees.toLocaleString()}
                </span>
              </div>

              {/* Only show discount if > 0 */}
              {flight.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-500">Discount</span>
                  <span className="text-green-500">
                    - ₹{flight.discount.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 mt-3 pt-3
              flex justify-between items-center">
              <span className="font-bold text-gray-800">
                Total Amount
              </span>
              <span className="text-2xl font-extrabold
                text-sky-500">
                ₹{total.toLocaleString()}
              </span>
            </div>

            <p className="text-xs text-gray-400 mt-1 text-right">
              Inclusive of all taxes
            </p>
          </div>

          {/* Coupon Section */}
          <div>
            <h4 className="font-semibold text-gray-700
              text-sm mb-2">
              Apply Coupon
            </h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter code"
                className="flex-1 border border-gray-200
                  rounded-xl px-3 py-2 text-sm
                  focus:outline-none focus:ring-2
                  focus:ring-sky-400"
              />
              <button
                type="button"
                className="bg-sky-500 hover:bg-sky-600
                  text-white px-4 py-2 rounded-xl text-sm
                  font-medium transition-all active:scale-95">
                Apply
              </button>
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              {["TRAVEL200", "FIRST100", "SAVE10"].map((code) => (
                <span key={code}
                  className="text-xs border border-dashed
                    border-sky-300 text-sky-500 px-2 py-1
                    rounded-lg cursor-pointer hover:bg-sky-50">
                  {code}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Why Book With Us */}
      <div className="bg-white rounded-2xl border border-gray-100
        shadow-sm p-5">
        <h4 className="font-semibold text-gray-700 text-sm mb-3">
          Why Book With Us
        </h4>
        <div className="space-y-2.5">
          {[
            { icon: "✅", text: "Free cancellation upto 24hrs" },
            { icon: "🔒", text: "100% secure payment"          },
            { icon: "📞", text: "24/7 customer support"        },
            { icon: "⚡", text: "Instant confirmation"         },
          ].map((item, i) => (
            <div key={i}
              className="flex items-center gap-2 text-sm
                text-gray-500">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}