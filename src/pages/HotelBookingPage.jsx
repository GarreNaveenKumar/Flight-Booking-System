// src/pages/HotelBookingPage.jsx
import { useState }                 from "react";
import { useForm }                  from "react-hook-form";
import { useNavigate, useParams }   from "react-router-dom";
import HotelStepIndicator   from "../components/hotelbooking/HotelStepIndicator";
import StayDetailsForm      from "../components/hotelbooking/StayDetailsForm";
import GuestForm            from "../components/hotelbooking/GuestForm";
import HotelPaymentForm     from "../components/hotelbooking/HotelPaymentForm";
import HotelBookingSummary  from "../components/hotelbooking/HotelBookingSummary";
import { hotelData }        from "../components/hotels/hotelData";

export default function HotelBookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate      = useNavigate();
  const { id }        = useParams();

  // Find selected hotel
  const selectedHotel = hotelData.find(
    (h) => h.id === Number(id)
  );

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  // Watch stay data for live sidebar update
  const stayData = {
    checkIn:   watch("checkIn"),
    checkOut:  watch("checkOut"),
    rooms:     watch("rooms")    || 1,
    adults:    watch("adults")   || 1,
    children:  watch("children") || 0,
    roomType:  watch("roomType") || "standard",
  };

  // Validate fields per step
  const stepFields = {
    1: ["checkIn", "checkOut", "rooms", "adults"],
    2: ["guestTitle","guestFirstName","guestLastName",
        "guestEmail","guestPhone","idType","idNumber",
        "guestAddress","guestCity","guestState",
        "guestPincode"],
    3: ["hotelCardNumber","hotelCardHolder",
        "hotelExpiry","hotelCvv"],
  };

  const handleNext = async () => {
    const valid = await trigger(stepFields[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, 4));
  };

  const handleBack = () =>
    setCurrentStep((s) => Math.max(s - 1, 1));

  // Calculate total for confirm button
  const nights = stayData.checkIn && stayData.checkOut
    ? Math.max(0, Math.ceil(
        (new Date(stayData.checkOut)
          - new Date(stayData.checkIn))
        / (1000 * 60 * 60 * 24)
      ))
    : 1;

  const rooms      = Number(stayData.rooms) || 1;
  const baseTotal  = selectedHotel
    ? selectedHotel.price * nights * rooms : 0;
  const taxes      = Math.round(baseTotal * 0.12);
  const fees       = 199;
  const discount   = selectedHotel?.originalPrice
    > selectedHotel?.price
    ? Math.round(baseTotal * 0.05) : 0;
  const grandTotal = baseTotal + taxes + fees - discount;

  // On final submit
  const onSubmit = (data) => {
    navigate("/hotel-confirmation", {
      state: {
        hotel: selectedHotel,
        guest: {
          title:     data.guestTitle,
          firstName: data.guestFirstName,
          lastName:  data.guestLastName,
          email:     data.guestEmail,
          phone:     data.guestPhone,
          idType:    data.idType,
          idNumber:  data.idNumber,
          address:   data.guestAddress,
          city:      data.guestCity,
          state:     data.guestState,
          pincode:   data.guestPincode,
        },
        stay: {
          checkIn:   data.checkIn,
          checkOut:  data.checkOut,
          rooms:     data.rooms,
          adults:    data.adults,
          children:  data.children  || 0,
          roomType:  data.roomType  || "standard",
          requests:  data.specialRequests || "",
          nights,
        },
        payment: {
          method:     "Credit Card",
          cardLast4:  data.hotelCardNumber
            ? data.hotelCardNumber.slice(-4) : "0000",
          cardHolder: data.hotelCardHolder,
        },
        pricing: {
          baseTotal,
          taxes,
          fees,
          discount,
          grandTotal,
          nights,
          rooms,
        },
      },
    });
  };

  if (!selectedHotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex
        items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🏨</p>
          <h2 className="text-2xl font-bold
            text-gray-700 mb-2">
            Hotel Not Found
          </h2>
          <button
            onClick={() => navigate("/hotels")}
            className="bg-sky-500 text-white px-6 py-3
              rounded-xl font-semibold hover:bg-sky-600">
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-600
        to-blue-700 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sky-200 text-sm mb-1">
            Complete Your Hotel Booking
          </p>
          <h1 className="text-3xl font-bold">
            {selectedHotel.name}
          </h1>
          <p className="text-sky-100 mt-1 text-sm">
            📍 {selectedHotel.location} ·{" "}
            {"★".repeat(selectedHotel.rating)}{" "}
            · ₹{selectedHotel.price.toLocaleString()}
            /night
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Step Indicator */}
        <HotelStepIndicator currentStep={currentStep} />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-6 items-start">

            {/* Left — Forms */}
            <div className="flex-1 min-w-0">

              {currentStep === 1 && (
                <StayDetailsForm
                  register={register}
                  errors={errors}
                  watch={watch}
                />
              )}
              {currentStep === 2 && (
                <GuestForm
                  register={register}
                  errors={errors}
                />
              )}
              {currentStep === 3 && (
                <HotelPaymentForm
                  register={register}
                  errors={errors}
                  watch={watch}
                />
              )}

              {/* Navigation */}
              <div className="bg-white rounded-2xl border
                border-gray-100 shadow-sm p-5 flex
                justify-between items-center">

                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2
                    px-6 py-3 rounded-xl border
                    border-gray-200 text-gray-600
                    font-medium hover:bg-gray-50
                    transition-all disabled:opacity-30
                    disabled:cursor-not-allowed text-sm">
                  ← Back
                </button>

                {/* Step dots */}
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((dot) => (
                    <div key={dot}
                      className={`rounded-full
                        transition-all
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
                    className="flex items-center gap-2
                      px-6 py-3 rounded-xl bg-sky-500
                      hover:bg-sky-600 text-white
                      font-semibold transition-all
                      active:scale-95 text-sm">
                    Continue →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-2
                      px-8 py-3 rounded-xl bg-green-500
                      hover:bg-green-600 text-white
                      font-bold transition-all
                      active:scale-95 text-sm">
                    ✅ Confirm & Pay{" "}
                    ₹{grandTotal.toLocaleString()}
                  </button>
                )}
              </div>
            </div>

            {/* Right — Summary */}
            <div className="hidden lg:block w-80 shrink-0">
              <HotelBookingSummary
                hotel={selectedHotel}
                stayData={stayData}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}