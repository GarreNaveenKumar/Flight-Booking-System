// src/pages/HotelConfirmationPage.jsx
import { useEffect, useState }      from "react";
import { useNavigate, useLocation } from "react-router-dom";

const generateBookingId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return "HTL" + Array.from({ length: 7 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
};

export default function HotelConfirmationPage() {
  const navigate          = useNavigate();
  const location          = useLocation();
  const [show, setShow]   = useState(false);
  const [bookingId]       = useState(generateBookingId);
  const bookingData       = location.state;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const t = setTimeout(() => setShow(true), 100);
    if (!bookingData) navigate("/hotels");
    return () => clearTimeout(t);
  }, []);

  if (!bookingData) return null;

  const { hotel, guest, stay, payment, pricing } =
    bookingData;

  const handleDownload = () => {
    const content = `
==============================
   TRAVELEASE HOTEL BOOKING
==============================
Booking ID   : ${bookingId}
Hotel        : ${hotel.name}
Location     : ${hotel.location}
Room Type    : ${stay.roomType} Room
Check-in     : ${stay.checkIn}
Check-out    : ${stay.checkOut}
Duration     : ${stay.nights} Night(s)
Rooms        : ${stay.rooms}
Guests       : ${stay.adults} Adult(s), ${stay.children} Child(ren)
------------------------------
Guest Name   : ${guest.title}. ${guest.firstName} ${guest.lastName}
Email        : ${guest.email}
Phone        : ${guest.phone}
------------------------------
Total Paid   : Rs.${pricing.grandTotal.toLocaleString()}
Payment      : ${payment.method} ****${payment.cardLast4}
==============================
Thank you for booking with TravelEase!
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `HotelBooking_${bookingId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Banner */}
      <div className="bg-gradient-to-r from-green-500
        to-emerald-600 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto flex items-center
          justify-between">
          <div>
            <p className="text-green-100 text-sm mb-1">
              🎉 Hotel Booking Confirmed
            </p>
            <h1 className="text-3xl font-bold">
              Enjoy Your Stay!
            </h1>
            <p className="text-green-100 mt-1 text-sm">
              {hotel.name} · {stay.checkIn} →{" "}
              {stay.checkOut}
            </p>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-green-200 text-xs mb-1">
              Booking ID
            </p>
            <p className="text-xl font-mono font-bold">
              {bookingId}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8
        space-y-5">

        {/* Success Card */}
        <div className="bg-white rounded-2xl border
          border-gray-100 shadow-sm overflow-hidden">
          <div className="h-2 bg-gradient-to-r
            from-green-400 to-emerald-500" />

          <div className="px-6 py-10 text-center">

            {/* Checkmark */}
            <div className={`mx-auto w-24 h-24 rounded-full
              flex items-center justify-center mb-6
              bg-gradient-to-br from-green-400
              to-emerald-500 shadow-lg shadow-green-200
              transition-all duration-700
              ${show
                ? "scale-100 opacity-100"
                : "scale-50 opacity-0"
              }`}>
              <span className="text-white text-5xl">✓</span>
            </div>

            <h1 className="text-3xl font-extrabold
              text-gray-800 mb-2">
              Booking Confirmed! 🏨
            </h1>
            <p className="text-gray-400 mb-8">
              Your hotel is booked. Get ready for an
              amazing stay!
            </p>

            {/* Booking ID + email */}
            <div className="inline-flex flex-col sm:flex-row
              items-center gap-4 bg-gray-50 border
              border-gray-100 rounded-2xl px-8 py-5 mb-6">
              <div className="text-center sm:text-left">
                <p className="text-xs text-gray-400
                  uppercase tracking-widest mb-1">
                  Booking Reference
                </p>
                <p className="text-3xl font-extrabold
                  text-sky-500 tracking-widest font-mono">
                  {bookingId}
                </p>
              </div>
              <div className="h-px sm:h-12 w-12 sm:w-px
                bg-gray-200" />
              <div className="text-left">
                <p className="text-xs text-gray-400 mb-1">
                  Confirmation sent to
                </p>
                <p className="text-sm font-semibold
                  text-gray-700">
                  {guest.email}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {guest.phone}
                </p>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(bookingId);
                  alert("Booking ID copied!");
                }}
                className="bg-sky-50 hover:bg-sky-100
                  border border-sky-200 text-sky-500
                  text-xs font-semibold px-4 py-2
                  rounded-xl transition-all active:scale-95">
                📋 Copy ID
              </button>
            </div>

            {/* Status Chips */}
            <div className="flex flex-wrap justify-center
              gap-3">
              {[
                { icon: "✅", label: "Payment Successful",
                  color: "green" },
                { icon: "📧", label: "Email Sent",
                  color: "blue"  },
                { icon: "📱", label: "SMS Sent",
                  color: "purple"},
              ].map((chip) => (
                <span key={chip.label}
                  className={`flex items-center gap-1.5
                    text-xs font-medium px-4 py-2
                    rounded-full border
                    ${chip.color === "green"
                      ? "bg-green-50 border-green-200 text-green-600"
                      : chip.color === "blue"
                      ? "bg-sky-50 border-sky-200 text-sky-600"
                      : "bg-purple-50 border-purple-200 text-purple-600"
                    }`}>
                  {chip.icon} {chip.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Hotel Details Card */}
        <div className="bg-white rounded-2xl border
          border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between
            px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-50
                rounded-xl flex items-center
                justify-center text-xl">
                🏨
              </div>
              <div>
                <h2 className="font-bold text-gray-800">
                  Hotel Details
                </h2>
                <p className="text-gray-400 text-sm">
                  Your stay information
                </p>
              </div>
            </div>
            <span className="bg-green-50 text-green-600
              border border-green-200 text-xs font-bold
              px-3 py-1.5 rounded-full">
              ✓ Confirmed
            </span>
          </div>

          <div className="p-6">

            {/* Hotel image + name */}
            <div className="flex gap-4 mb-6 bg-gray-50
              rounded-xl p-4 border border-gray-100">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-24 h-24 rounded-xl
                  object-cover shrink-0"
              />
              <div>
                <h3 className="font-bold text-gray-800
                  text-lg">
                  {hotel.name}
                </h3>
                <p className="text-gray-400 text-sm
                  mt-1">
                  📍 {hotel.location}
                </p>
                <div className="flex items-center
                  gap-1 mt-1">
                  {"★".repeat(hotel.rating)
                    .split("").map((s, i) => (
                    <span key={i}
                      className="text-yellow-400 text-sm">
                      {s}
                    </span>
                  ))}
                  <span className="text-xs text-gray-400
                    ml-1">
                    {hotel.rating}.0
                  </span>
                </div>
              </div>
            </div>

            {/* Stay Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4
              gap-4 mb-6">
              {[
                { label: "Check-in",  value: stay.checkIn  },
                { label: "Check-out", value: stay.checkOut },
                { label: "Duration",
                  value: `${stay.nights} Night(s)`          },
                { label: "Rooms",
                  value: `${stay.rooms} Room(s)`            },
                { label: "Room Type",
                  value: `${stay.roomType} Room`            },
                { label: "Adults",    value: stay.adults   },
                { label: "Children",  value: stay.children },
                { label: "Meal",      value: "Complimentary"},
              ].map((item) => (
                <div key={item.label}
                  className="bg-gray-50 rounded-xl p-3
                    border border-gray-100">
                  <p className="text-xs text-gray-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold
                    text-gray-700 capitalize">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Special Requests */}
            {stay.requests && (
              <div className="bg-yellow-50 border
                border-yellow-100 rounded-xl p-4 mb-4">
                <p className="text-xs font-semibold
                  text-yellow-700 mb-1">
                  Special Requests
                </p>
                <p className="text-sm text-yellow-600">
                  {stay.requests}
                </p>
              </div>
            )}

            {/* Check-in info */}
            <div className="grid grid-cols-1 sm:grid-cols-3
              gap-4">
              {[
                {
                  icon:  "🕐",
                  title: "Check-in Time",
                  value: "After 2:00 PM",
                  sub:   "Early check-in on request",
                  color: "bg-sky-50 border-sky-200",
                },
                {
                  icon:  "🕐",
                  title: "Check-out Time",
                  value: "Before 12:00 PM",
                  sub:   "Late check-out on request",
                  color: "bg-orange-50 border-orange-200",
                },
                {
                  icon:  "📋",
                  title: "ID Required",
                  value: "Original ID at check-in",
                  sub:   "Aadhaar / Passport / Driving License",
                  color: "bg-green-50 border-green-200",
                },
              ].map((item) => (
                <div key={item.title}
                  className={`${item.color} border
                    rounded-xl p-4`}>
                  <span className="text-2xl">
                    {item.icon}
                  </span>
                  <p className="text-xs font-semibold
                    text-gray-600 mt-2">
                    {item.title}
                  </p>
                  <p className="text-sm font-bold
                    text-gray-800 mt-1">
                    {item.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Guest & Payment */}
        <div className="bg-white rounded-2xl border
          border-gray-100 shadow-sm p-6">

          <div className="flex items-center gap-3 mb-5
            pb-4 border-b border-gray-100">
            <div className="w-10 h-10 bg-purple-50
              rounded-xl flex items-center justify-center
              text-xl">
              👤
            </div>
            <h2 className="font-bold text-gray-800">
              Guest & Payment Details
            </h2>
          </div>

          {/* Guest */}
          <div className="flex items-center gap-4
            bg-gray-50 rounded-xl p-4 border
            border-gray-100 mb-4">
            <div className="w-12 h-12 rounded-full
              bg-sky-500 text-white flex items-center
              justify-center font-bold shrink-0">
              {guest.firstName?.[0]?.toUpperCase()}
              {guest.lastName?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">
                {guest.title}. {guest.firstName}{" "}
                {guest.lastName}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {guest.email} · {guest.phone}
              </p>
              <p className="text-xs text-gray-400">
                {guest.idType?.toUpperCase()}: {guest.idNumber}
              </p>
            </div>
            <span className="bg-green-50 border
              border-green-200 text-green-600 text-xs
              font-bold px-3 py-1 rounded-lg">
              Primary Guest
            </span>
          </div>

          {/* Payment */}
          <div className="bg-gray-50 rounded-xl p-5
            border border-gray-100">
            <div className="space-y-2.5 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Room × {pricing.nights} nights × {pricing.rooms}
                </span>
                <span className="text-gray-700">
                  ₹{pricing.baseTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Taxes (12%)</span>
                <span className="text-gray-700">
                  ₹{pricing.taxes.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Convenience Fee
                </span>
                <span className="text-gray-700">
                  ₹{pricing.fees.toLocaleString()}
                </span>
              </div>
              {pricing.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-500">
                    Discount
                  </span>
                  <span className="text-green-500">
                    - ₹{pricing.discount.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center
              border-t border-gray-200 pt-4">
              <span className="font-bold text-gray-800">
                Amount Paid
              </span>
              <span className="text-2xl font-extrabold
                text-green-500">
                ₹{pricing.grandTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-4
              bg-white rounded-xl px-4 py-3 border
              border-gray-100">
              <span className="text-xl">💳</span>
              <div>
                <p className="text-sm font-semibold
                  text-gray-700">
                  {payment.method}
                </p>
                <p className="text-xs text-gray-400">
                  Ending in ****{payment.cardLast4}
                </p>
              </div>
              <span className="ml-auto bg-green-50
                border border-green-200 text-green-600
                text-xs font-bold px-2 py-1 rounded-lg">
                Paid
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-2xl border
          border-gray-100 shadow-sm p-6">

          <h2 className="font-bold text-gray-800 mb-5">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3
            gap-4 mb-6">
            <button onClick={handleDownload}
              className="flex flex-col items-center gap-3
                bg-sky-50 hover:bg-sky-100 border
                border-sky-200 text-sky-600 py-5 px-4
                rounded-2xl transition-all active:scale-95">
              <div className="w-12 h-12 bg-sky-500
                rounded-xl flex items-center justify-center
                text-white text-xl">
                ⬇
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm">
                  Download Voucher
                </p>
                <p className="text-xs text-sky-400 mt-0.5">
                  Save hotel voucher
                </p>
              </div>
            </button>

            <button onClick={() => window.print()}
              className="flex flex-col items-center gap-3
                bg-purple-50 hover:bg-purple-100 border
                border-purple-200 text-purple-600 py-5
                px-4 rounded-2xl transition-all
                active:scale-95">
              <div className="w-12 h-12 bg-purple-500
                rounded-xl flex items-center justify-center
                text-white text-xl">
                🖨
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm">
                  Print Voucher
                </p>
                <p className="text-xs text-purple-400 mt-0.5">
                  Print for check-in
                </p>
              </div>
            </button>

            <button
              onClick={() => {
                const text = `Hotel: ${hotel.name} | `
                  + `Check-in: ${stay.checkIn} | `
                  + `Booking ID: ${bookingId}`;
                navigator.share
                  ? navigator.share({
                      title: "Hotel Booking", text
                    })
                  : navigator.clipboard.writeText(text);
              }}
              className="flex flex-col items-center gap-3
                bg-green-50 hover:bg-green-100 border
                border-green-200 text-green-600 py-5
                px-4 rounded-2xl transition-all
                active:scale-95">
              <div className="w-12 h-12 bg-green-500
                rounded-xl flex items-center justify-center
                text-white text-xl">
                📤
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm">
                  Share Booking
                </p>
                <p className="text-xs text-green-400 mt-0.5">
                  Share details
                </p>
              </div>
            </button>
          </div>

          <div className="border-t border-gray-100 pt-5
            text-center">
            <p className="text-gray-400 text-sm mb-4">
              Want to book more?
            </p>
            <div className="flex flex-col sm:flex-row gap-3
              justify-center">
              <button
                onClick={() => navigate("/hotels")}
                className="bg-sky-500 hover:bg-sky-600
                  text-white font-bold py-3.5 px-8
                  rounded-xl transition-all active:scale-95
                  flex items-center justify-center gap-2">
                🏨 Book Another Hotel
              </button>
              <button
                onClick={() => navigate("/flights")}
                className="bg-white hover:bg-gray-50
                  text-gray-700 font-bold py-3.5 px-8
                  rounded-xl border-2 border-gray-200
                  transition-all active:scale-95
                  flex items-center justify-center gap-2">
                ✈ Search Flights
              </button>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400
          text-sm py-4">
          <p>
            Confirmation sent to{" "}
            <span className="text-sky-500 font-medium">
              {guest.email}
            </span>
          </p>
          <p className="mt-1">
            Need help? Call{" "}
            <span className="text-sky-500 font-medium">
              1800-123-4567
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}