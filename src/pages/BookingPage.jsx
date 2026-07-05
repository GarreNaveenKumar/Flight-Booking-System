// src/pages/BookingPage.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import StepIndicator  from "../components/booking/StepIndicator";
import PassengerForm  from "../components/booking/PassengerForm";
import ContactForm    from "../components/booking/ContactForm";
import PaymentForm    from "../components/booking/PaymentForm";
import BookingSummary from "../components/booking/BookingSummary";
import HomeButton from "../components/common/HomeButton";

const STEPS = ["passenger", "contact", "payment"];

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  // Fields to validate per step
  const stepFields = {
    1: ["title","firstName","lastName","dob","gender","nationality"],
    2: ["email","phone","address","city","state","pincode"],
    3: ["cardNumber","cardHolder","expiry","cvv"],
  };

  const handleNext = async () => {
    const valid = await trigger(stepFields[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, 4));
  };

  const handleBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const onSubmit = (data) => {
    console.log("Booking submitted:", data);
    navigate("/confirmation");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-700
        text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sky-200 text-sm mb-1">Complete Your Booking</p>
          <h1 className="text-3xl font-bold">
            Hyderabad → Delhi
          </h1>
          <p className="text-sky-100 mt-1 text-sm">
            IndiGo 6E-204 · Wed 25 Jun · Economy
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-6 items-start">

            {/* Left — Forms */}
            <div className="flex-1 min-w-0">

              {/* Step 1 — Passenger */}
              {currentStep === 1 && (
                <PassengerForm
                  register={register}
                  errors={errors}
                />
              )}

              {/* Step 2 — Contact */}
              {currentStep === 2 && (
                <ContactForm
                  register={register}
                  errors={errors}
                />
              )}

              {/* Step 3 — Payment */}
              {currentStep === 3 && (
                <PaymentForm
                  register={register}
                  errors={errors}
                  watch={watch}
                />
              )}

              {/* Navigation Buttons */}
              <div className="bg-white rounded-2xl border border-gray-100
                shadow-sm p-5 flex justify-between items-center">

                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl
                    border border-gray-200 text-gray-600 font-medium
                    hover:bg-gray-50 transition-all disabled:opacity-30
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
                    className="flex items-center gap-2 px-6 py-3
                      rounded-xl bg-sky-500 hover:bg-sky-600 text-white
                      font-semibold transition-all active:scale-95 text-sm">
                    Continue →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3
                      rounded-xl bg-green-500 hover:bg-green-600
                      text-white font-bold transition-all
                      active:scale-95 text-sm">
                    ✅ Confirm & Pay ₹4,949
                  </button>
                )}
              </div>
            </div>

            {/* Right — Summary Sidebar */}
            <div className="hidden lg:block w-80 shrink-0">
              <BookingSummary type="flight" />
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}