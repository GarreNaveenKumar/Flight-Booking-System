// src/components/hotelbooking/HotelBookingSummary.jsx

export default function HotelBookingSummary({
  hotel,
  stayData, // from watch()
}) {
  if (!hotel) return null;

  const nights = stayData?.checkIn && stayData?.checkOut
    ? Math.max(
        0,
        Math.ceil(
          (new Date(stayData.checkOut)
            - new Date(stayData.checkIn))
          / (1000 * 60 * 60 * 24)
        )
      )
    : 1;

  const rooms      = Number(stayData?.rooms)   || 1;
  const baseTotal  = hotel.price * nights * rooms;
  const taxes      = Math.round(baseTotal * 0.12);
  const fees       = 199;
  const discount   = hotel.originalPrice > hotel.price
    ? Math.round(baseTotal * 0.05) : 0;
  const grandTotal = baseTotal + taxes + fees - discount;

  return (
    <div className="space-y-4 sticky top-24">

      {/* Hotel Summary */}
      <div className="bg-white rounded-2xl border
        border-gray-100 shadow-sm overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500
          to-blue-600 px-5 py-4 text-white">
          <p className="text-sky-100 text-xs mb-1
            uppercase tracking-widest">
            Your Booking
          </p>
          <h3 className="font-bold text-lg">
            Hotel Summary
          </h3>
        </div>

        <div className="p-5 space-y-5">

          {/* Hotel Info */}
          <div className="bg-gray-50 rounded-xl p-4
            border border-gray-100">

            {/* Hotel image */}
            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-28 object-cover
                rounded-xl mb-3"
            />

            <h4 className="font-bold text-gray-800
              text-base mb-1">
              {hotel.name}
            </h4>
            <p className="text-gray-400 text-xs
              flex items-center gap-1 mb-2">
              📍 {hotel.location}
            </p>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-3">
              {"★".repeat(hotel.rating)
                .split("").map((s, i) => (
                <span key={i}
                  className="text-yellow-400 text-sm">
                  {s}
                </span>
              ))}
              <span className="text-xs text-gray-400 ml-1">
                {hotel.rating}.0
              </span>
            </div>

            {/* Stay details */}
            <div className="grid grid-cols-2 gap-2
              border-t border-gray-200 pt-3">
              <div>
                <p className="text-xs text-gray-400">
                  Check-in
                </p>
                <p className="text-sm font-semibold
                  text-gray-700">
                  {stayData?.checkIn || "—"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">
                  Check-out
                </p>
                <p className="text-sm font-semibold
                  text-gray-700">
                  {stayData?.checkOut || "—"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">
                  Duration
                </p>
                <p className="text-sm font-semibold
                  text-sky-500">
                  {nights} Night{nights > 1 ? "s" : ""}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">
                  Rooms
                </p>
                <p className="text-sm font-semibold
                  text-gray-700">
                  {rooms} Room{rooms > 1 ? "s" : ""}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-400">
                  Room Type
                </p>
                <p className="text-sm font-semibold
                  text-gray-700 capitalize">
                  {stayData?.roomType || "Standard"} Room
                </p>
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div>
            <h4 className="font-semibold text-gray-700
              text-sm mb-3">
              Price Breakdown
            </h4>
            <div className="space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  ₹{hotel.price.toLocaleString()} ×{" "}
                  {nights} night{nights > 1 ? "s" : ""}{" "}
                  × {rooms} room{rooms > 1 ? "s" : ""}
                </span>
                <span className="text-gray-700">
                  ₹{baseTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Taxes (12%)
                </span>
                <span className="text-gray-700">
                  ₹{taxes.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Convenience Fee
                </span>
                <span className="text-gray-700">
                  ₹{fees.toLocaleString()}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-500">
                    Discount
                  </span>
                  <span className="text-green-500">
                    - ₹{discount.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100
              mt-3 pt-3 flex justify-between items-center">
              <span className="font-bold text-gray-800">
                Total Amount
              </span>
              <span className="text-2xl font-extrabold
                text-sky-500">
                ₹{grandTotal.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1
              text-right">
              Inclusive of all taxes
            </p>
          </div>

          {/* Coupon */}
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
              <button type="button"
                className="bg-sky-500 hover:bg-sky-600
                  text-white px-4 py-2 rounded-xl text-sm
                  font-medium transition-all active:scale-95">
                Apply
              </button>
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              {["HOTEL200", "STAY10", "FIRST150"].map(
                (code) => (
                  <span key={code}
                    className="text-xs border border-dashed
                      border-sky-300 text-sky-500 px-2 py-1
                      rounded-lg cursor-pointer
                      hover:bg-sky-50">
                    {code}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Why Book With Us */}
      <div className="bg-white rounded-2xl border
        border-gray-100 shadow-sm p-5">
        <h4 className="font-semibold text-gray-700
          text-sm mb-3">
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