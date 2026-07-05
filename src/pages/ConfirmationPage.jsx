// src/pages/ConfirmationPage.jsx
import { useEffect, useState } from "react";
import { useNavigate }         from "react-router-dom";
import SuccessHeader    from "../components/confirmation/SuccessHeader";
import TripSummaryCard  from "../components/confirmation/TripSummaryCard";
import PassengerSummary from "../components/confirmation/PassengerSummary";
import WhatsNextCard    from "../components/confirmation/WhatsNextCard";
import ActionButtons    from "../components/confirmation/ActionButtons";
import HomeButton from "../components/common/HomeButton";

// Generate random booking ID
const generateBookingId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return "TE" + Array.from({ length: 8 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
};

// Mock booking data
const mockBooking = {
  airline:      "IndiGo",
  flightNumber: "6E-204",
  from:         "HYD",
  fromCity:     "Hyderabad",
  fromTerminal: "Terminal 1",
  to:           "DEL",
  toCity:       "Delhi",
  toTerminal:   "Terminal 2",
  departure:    "06:00",
  arrival:      "08:10",
  duration:     "2h 10m",
  date:         "Wed, 25 Jun 2026",
  class:        "Economy",
  seat:         "14A",
  meal:         "Vegetarian",
  baggage:      "7 kg + 15 kg",
};

const mockPassengers = [
  {
    title:       "Mr",
    firstName:   "John",
    lastName:    "Doe",
    gender:      "Male",
    dob:         "15 Mar 1995",
    nationality: "Indian",
    seat:        "14A",
    type:        "Adult",
  },
];

const mockPayment = {
  passengers: 1,
  baseFare:   4500,
  taxes:      450,
  fees:       199,
  discount:   200,
  total:      4949,
  method:     "Credit Card (Visa)",
  cardLast4:  "3456",
};

export default function ConfirmationPage() {
  const navigate   = useNavigate();
  const [bookingId] = useState(generateBookingId);

  // Prevent going back to booking page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600
        text-white py-8 px-4 print:hidden">
        <div className="max-w-4xl mx-auto flex items-center
          justify-between">
          <div>
            <p className="text-green-100 text-sm mb-1">
              🎉 Booking Successful
            </p>
            <h1 className="text-3xl font-bold">
              You're all set!
            </h1>
            <p className="text-green-100 mt-1 text-sm">
              Hyderabad → Delhi · Wed, 25 Jun 2026
            </p>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-green-200 text-xs mb-1">Booking ID</p>
            <p className="text-2xl font-mono font-bold">{bookingId}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Success Header */}
        <SuccessHeader bookingId={bookingId} />

        {/* Trip Summary */}
        <TripSummaryCard booking={mockBooking} />

        {/* Passenger & Payment */}
        <PassengerSummary
          passengers={mockPassengers}
          payment={mockPayment}
        />

        {/* Whats Next */}
        <WhatsNextCard />

        {/* Action Buttons */}
        <ActionButtons bookingId={bookingId} />

        {/* Footer Note */}
        <div className="text-center text-gray-400 text-sm py-4">
          <p>
            Need help? Call us at{" "}
            <span className="text-sky-500 font-medium">
              1800-123-4567
            </span>
            {" "}or email{" "}
            <span className="text-sky-500 font-medium">
              support@travelease.com
            </span>
          </p>
          <p className="mt-1">
            Available 24/7 for all your travel needs
          </p>
        </div>
      </div>
    </div>
  );
}