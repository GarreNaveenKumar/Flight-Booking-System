// src/components/confirmation/ActionButtons.jsx
import { useNavigate } from "react-router-dom";

export default function ActionButtons({
  bookingId,
  flight,     // ✅ real flight
  passenger,  // ✅ real passenger
}) {
  const navigate = useNavigate();

  // ✅ Download ticket with real data
  const handleDownload = () => {
    const content = `
==============================
     TRAVELEASE E-TICKET
==============================
Booking ID   : ${bookingId}
Flight       : ${flight.airline} ${flight.flightNumber}
Route        : ${flight.from} → ${flight.to}
Date         : ${flight.date}
Departure    : ${flight.departure}
Arrival      : ${flight.arrival}
Duration     : ${flight.duration}
Passenger    : ${passenger.title}. ${passenger.firstName} ${passenger.lastName}
Seat         : ${passenger.seat || "Window"}
Class        : ${flight.class}
Meal         : ${passenger.meal || "Regular Meal"}
==============================
Thank you for booking with TravelEase!
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `TravelEase_${bookingId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => window.print();

  const handleShare = () => {
    const text = `Booking ID: ${bookingId} | `
      + `${flight.from} → ${flight.to} | `
      + `${flight.airline} ${flight.flightNumber}`;

    if (navigator.share) {
      navigator.share({ title: "My TravelEase Booking", text });
    } else {
      navigator.clipboard.writeText(text);
      alert("Booking details copied!");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm p-6 mb-5">

      <h2 className="font-bold text-gray-800 mb-5">
        Quick Actions
      </h2>

      {/* Primary Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">

        <button onClick={handleDownload}
          className="flex flex-col items-center gap-3
            bg-sky-50 hover:bg-sky-100 border border-sky-200
            text-sky-600 py-5 px-4 rounded-2xl transition-all
            active:scale-95 group">
          <div className="w-12 h-12 bg-sky-500 rounded-xl
            flex items-center justify-center text-white
            text-xl shadow-md shadow-sky-200
            group-hover:scale-110 transition-transform">
            ⬇
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm">
              Download Ticket
            </p>
            <p className="text-xs text-sky-400 mt-0.5">
              Save as PDF / Text
            </p>
          </div>
        </button>

        <button onClick={handlePrint}
          className="flex flex-col items-center gap-3
            bg-purple-50 hover:bg-purple-100 border
            border-purple-200 text-purple-600 py-5 px-4
            rounded-2xl transition-all active:scale-95 group">
          <div className="w-12 h-12 bg-purple-500 rounded-xl
            flex items-center justify-center text-white
            text-xl shadow-md shadow-purple-200
            group-hover:scale-110 transition-transform">
            🖨
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm">Print Ticket</p>
            <p className="text-xs text-purple-400 mt-0.5">
              Print boarding pass
            </p>
          </div>
        </button>

        <button onClick={handleShare}
          className="flex flex-col items-center gap-3
            bg-green-50 hover:bg-green-100 border
            border-green-200 text-green-600 py-5 px-4
            rounded-2xl transition-all active:scale-95 group">
          <div className="w-12 h-12 bg-green-500 rounded-xl
            flex items-center justify-center text-white
            text-xl shadow-md shadow-green-200
            group-hover:scale-110 transition-transform">
            📤
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm">Share Booking</p>
            <p className="text-xs text-green-400 mt-0.5">
              Share via any app
            </p>
          </div>
        </button>
      </div>

      {/* Secondary Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { icon: "✏️", label: "Edit Booking"   },
          { icon: "❌", label: "Cancel Booking" },
          { icon: "🧾", label: "View Invoice"   },
          { icon: "💬", label: "Get Support"    },
        ].map((btn) => (
          <button key={btn.label}
            className="flex items-center justify-center gap-2
              border border-gray-200 rounded-xl py-3 px-3
              text-sm text-gray-500 hover:border-gray-300
              hover:text-gray-700 transition-all active:scale-95">
            <span>{btn.icon}</span>
            <span className="font-medium">{btn.label}</span>
          </button>
        ))}
      </div>

      {/* Book Another Trip */}
      <div className="border-t border-gray-100 pt-5 text-center">
        <p className="text-gray-400 text-sm mb-4">
          Planning another trip?
        </p>
        <div className="flex flex-col sm:flex-row gap-3
          justify-center">
          <button
            onClick={() => navigate("/")}
            className="bg-sky-500 hover:bg-sky-600 text-white
              font-bold py-3.5 px-8 rounded-xl transition-all
              active:scale-95 flex items-center
              justify-center gap-2">
            ✈ Book Another Flight
          </button>
          <button
            onClick={() => navigate("/hotels")}
            className="bg-white hover:bg-gray-50 text-gray-700
              font-bold py-3.5 px-8 rounded-xl border-2
              border-gray-200 hover:border-gray-300 transition-all
              active:scale-95 flex items-center
              justify-center gap-2">
            🏨 Search Hotels
          </button>
        </div>
      </div>
    </div>
  );
}