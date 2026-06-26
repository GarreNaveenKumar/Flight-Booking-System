// src/components/confirmation/SuccessHeader.jsx
import { useEffect, useState } from "react";

export default function SuccessHeader({ bookingId }) {
  const [show, setShow]       = useState(false);
  const [countDown, setCountDown] = useState(5);

  useEffect(() => {
    // Trigger animation after mount
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Countdown timer for fun
    if (countDown <= 0) return;
    const t = setInterval(() =>
      setCountDown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [countDown]);

  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm overflow-hidden mb-5">

      {/* Green Top Bar */}
      <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500" />

      <div className="px-6 py-10 text-center">

        {/* Animated Checkmark Circle */}
        <div className={`mx-auto w-24 h-24 rounded-full flex items-center
          justify-center mb-6 transition-all duration-700
          ${show
            ? "scale-100 opacity-100"
            : "scale-50 opacity-0"
          }
          bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg
          shadow-green-200`}>
          <span className={`text-white text-5xl transition-all
            duration-500 delay-300
            ${show ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}>
            ✓
          </span>
        </div>

        {/* Success Text */}
        <div className={`transition-all duration-700 delay-200
          ${show
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
          }`}>
          <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
            Booking Confirmed! 🎉
          </h1>
          <p className="text-gray-400 text-lg">
            Your trip is all set. Have a great journey!
          </p>
        </div>

        {/* Booking ID Card */}
        <div className={`mt-8 inline-flex flex-col sm:flex-row items-center
          gap-4 bg-gray-50 border border-gray-100 rounded-2xl
          px-8 py-5 transition-all duration-700 delay-400
          ${show
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
          }`}>

          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-400 font-medium uppercase
              tracking-widest mb-1">
              Booking Reference ID
            </p>
            <p className="text-3xl font-extrabold text-sky-500
              tracking-widest font-mono">
              {bookingId}
            </p>
          </div>

          <div className="h-px sm:h-12 w-12 sm:w-px bg-gray-200" />

          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-400 mb-1">Confirmation sent to</p>
            <p className="text-sm font-semibold text-gray-700">
              john@example.com
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              +91 98765 43210
            </p>
          </div>

          <button
            onClick={() => {
              navigator.clipboard.writeText(bookingId);
              alert("Booking ID copied!");
            }}
            className="bg-sky-50 hover:bg-sky-100 border border-sky-200
              text-sky-500 text-xs font-semibold px-4 py-2 rounded-xl
              transition-all active:scale-95">
            📋 Copy ID
          </button>
        </div>

        {/* Status Chips */}
        <div className={`flex flex-wrap justify-center gap-3 mt-6
          transition-all duration-700 delay-500
          ${show
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
          }`}>
          {[
            { icon: "✅", label: "Payment Successful", color: "green" },
            { icon: "📧", label: "Email Sent",         color: "blue"  },
            { icon: "📱", label: "SMS Sent",           color: "purple"},
          ].map((chip) => (
            <span
              key={chip.label}
              className={`flex items-center gap-1.5 text-xs font-medium
                px-4 py-2 rounded-full border
                ${chip.color === "green"
                  ? "bg-green-50  border-green-200  text-green-600"
                  : chip.color === "blue"
                  ? "bg-sky-50    border-sky-200    text-sky-600"
                  : "bg-purple-50 border-purple-200 text-purple-600"
                }`}>
              {chip.icon} {chip.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}