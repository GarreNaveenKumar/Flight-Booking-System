// src/pages/BookingPage.jsx
import { useState }                   from "react";
import { useForm }                    from "react-hook-form";
import { useNavigate, useParams }     from "react-router-dom";
import StepIndicator  from "../components/booking/StepIndicator";
import PassengerForm  from "../components/booking/PassengerForm";
import ContactForm    from "../components/booking/ContactForm";
import PaymentForm    from "../components/booking/PaymentForm";
import BookingSummary from "../components/booking/BookingSummary";
import { flightData } from "../components/flights/flightData";

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate        = useNavigate();
  const { type, id }    = useParams();

  // Find selected flight from URL id
  const selectedFlight = flightData.find(
    (f) => f.id === Number(id)
  );

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const stepFields = {
    1: ["title","firstName","lastName","dob",
        "gender","nationality"],
    2: ["email","phone","address","city",
        "state","pincode"],
    3: ["cardNumber","cardHolder","expiry","cvv"],
  };

  const handleNext = async () => {
    const valid = await trigger(stepFields[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, 4));
  };

  const handleBack = () =>
    setCurrentStep((s) => Math.max(s - 1, 1));

  // ✅ Pass ALL form data + flight to confirmation
  const onSubmit = (data) => {
    const total = selectedFlight.price
      + selectedFlight.taxes
      + selectedFlight.fees
      - selectedFlight.discount;

    navigate("/confirmation", {
      state: {
        // Passenger details from form
        passenger: {
          title:       data.title,
          firstName:   data.firstName,
          lastName:    data.lastName,
          dob:         data.dob,
          gender:      data.gender,
          nationality: data.nationality,
          passport:    data.passport || "N/A",
          seat:        data.seatPreference || "Window",
          meal:        data.meal || "Regular Meal",
          type:        data.passengerType || "Adult",
        },
        // Contact details from form
        contact: {
          email:   data.email,
          phone:   data.phone,
          address: data.address,
          city:    data.city,
          state:   data.state,
          pincode: data.pincode,
        },
        // Payment details from form
        payment: {
          method:     "Credit Card",
          cardLast4:  data.cardNumber
            ? data.cardNumber.slice(-4)
            : "0000",
          cardHolder: data.cardHolder,
        },
        // Selected flight data
        flight: selectedFlight,
        // Pricing
        pricing: {
          baseFare:   selectedFlight.price,
          taxes:      selectedFlight.taxes,
          fees:       selectedFlight.fees,
          discount:   selectedFlight.discount,
          total:      total,
          passengers: 1,
        },
      },
    });
  };

  if (!selectedFlight) {
    return (
      <div className="min-h-screen bg-gray-50 flex
        items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">✈️</p>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            Flight Not Found
          </h2>
          <button
            onClick={() => navigate("/flights")}
            className="bg-sky-500 text-white px-6 py-3
              rounded-xl font-semibold hover:bg-sky-600">
            Back to Flights
          </button>
        </div>
      </div>
    );
  }

  const total = selectedFlight.price
    + selectedFlight.taxes
    + selectedFlight.fees
    - selectedFlight.discount;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-600
        to-blue-700 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sky-200 text-sm mb-1">
            Complete Your Booking
          </p>
          <h1 className="text-3xl font-bold">
            {selectedFlight.fromCity} → {selectedFlight.toCity}
          </h1>
          <p className="text-sky-100 mt-1 text-sm">
            {selectedFlight.airline}{" "}
            {selectedFlight.flightNumber} ·{" "}
            {selectedFlight.date} ·{" "}
            {selectedFlight.class}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        <StepIndicator currentStep={currentStep} />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-6 items-start">

            {/* Left — Forms */}
            <div className="flex-1 min-w-0">

              {currentStep === 1 && (
                <PassengerForm
                  register={register}
                  errors={errors}
                />
              )}
              {currentStep === 2 && (
                <ContactForm
                  register={register}
                  errors={errors}
                />
              )}
              {currentStep === 3 && (
                <PaymentForm
                  register={register}
                  errors={errors}
                  watch={watch}
                />
              )}

              {/* Navigation Buttons */}
              <div className="bg-white rounded-2xl border
                border-gray-100 shadow-sm p-5 flex
                justify-between items-center">

                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2 px-6
                    py-3 rounded-xl border border-gray-200
                    text-gray-600 font-medium hover:bg-gray-50
                    transition-all disabled:opacity-30
                    disabled:cursor-not-allowed text-sm">
                  ← Back
                </button>

                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((dot) => (
                    <div key={dot}
                      className={`rounded-full transition-all
                        ${currentStep === dot
                          ? "w-6 h-2.5 bg-sky-500"
                          : currentStep > dot
                          ? "w-2.5 h-2.5 bg-green-400"
                          : "w-2.5 h-2.5 bg-gray-200"
                        }`}
                    />
                  ))}
                </div>

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6
                      py-3 rounded-xl bg-sky-500
                      hover:bg-sky-600 text-white font-semibold
                      transition-all active:scale-95 text-sm">
                    Continue →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8
                      py-3 rounded-xl bg-green-500
                      hover:bg-green-600 text-white font-bold
                      transition-all active:scale-95 text-sm">
                    ✅ Confirm & Pay ₹{total.toLocaleString()}
                  </button>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="hidden lg:block w-80 shrink-0">
              <BookingSummary flight={selectedFlight} />
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}