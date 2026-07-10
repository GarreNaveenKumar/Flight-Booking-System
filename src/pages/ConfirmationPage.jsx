// src/pages/ConfirmationPage.jsx
import { useEffect, useState }        from "react";
import { useNavigate, useLocation }   from "react-router-dom";
import SuccessHeader    from "../components/confirmation/SuccessHeader";
import TripSummaryCard  from "../components/confirmation/TripSummaryCard";
import PassengerSummary from "../components/confirmation/PassengerSummary";
import WhatsNextCard    from "../components/confirmation/WhatsNextCard";
import ActionButtons    from "../components/confirmation/ActionButtons";

// Generate random booking ID
const generateBookingId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return "TE" + Array.from({ length: 8 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
};

export default function ConfirmationPage() {
  const navigate              = useNavigate();
  const location              = useLocation();
  const [bookingId]           = useState(generateBookingId);

  // ✅ Read data passed from BookingPage
  const bookingData = location.state;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // If no booking data (direct URL access), redirect
    if (!bookingData) {
      navigate("/flights");
    }
  }, []);

  // Show nothing while redirecting
  if (!bookingData) return null;

  // ✅ Destructure all passed data
  const { passenger, contact, payment, flight, pricing } =
    bookingData;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-green-500
        to-emerald-600 text-white py-8 px-4 print:hidden">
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
              {/* ✅ Real flight details */}
              {flight.fromCity} → {flight.toCity} ·{" "}
              {flight.date}
            </p>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-green-200 text-xs mb-1">
              Booking ID
            </p>
            <p className="text-2xl font-mono font-bold">
              {bookingId}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Success Header */}
        <SuccessHeader
          bookingId={bookingId}
          // ✅ Pass real email from contact form
          email={contact.email}
          phone={contact.phone}
        />

        {/* Trip Summary — real flight */}
        <TripSummaryCard booking={flight} />

        {/* Passenger & Payment — real form data */}
        <PassengerSummary
          passengers={[passenger]}
          payment={{
            ...pricing,
            method:     payment.method,
            cardLast4:  payment.cardLast4,
            cardHolder: payment.cardHolder,
          }}
        />

        <WhatsNextCard />

        <ActionButtons
          bookingId={bookingId}
          flight={flight}
          passenger={passenger}
        />

        {/* Footer Note */}
        <div className="text-center text-gray-400 text-sm py-4">
          <p>
            Confirmation sent to{" "}
            <span className="text-sky-500 font-medium">
              {/* ✅ Real email */}
              {contact.email}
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